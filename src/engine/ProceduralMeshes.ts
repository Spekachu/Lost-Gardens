import * as THREE from 'three';
import { Season } from './types';
import { getProceduralTextures } from './ProceduralTextures';

function barkMaterial(): THREE.MeshStandardMaterial {
  const tex = getProceduralTextures();
  return new THREE.MeshStandardMaterial({
    map: tex.barkMap,
    bumpMap: tex.barkBump,
    bumpScale: 0.08,
    roughness: 0.92,
    metalness: 0.02,
  });
}

function foliageMaterial(tintHex: number): THREE.MeshStandardMaterial {
  const tex = getProceduralTextures();
  return new THREE.MeshStandardMaterial({
    color: tintHex,
    map: tex.foliageMap,
    bumpMap: tex.foliageBump,
    bumpScale: 0.06,
    roughness: 0.78,
    metalness: 0.02,
  });
}

function softMat(color: number, roughness = 0.78, metalness = 0.04): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness });
}

// Organic vertex-displaced foliage puff (smooth painterly silhouette, not harsh facets)
function createOrganicPuffGeo(radius: number, seed: number): THREE.BufferGeometry {
  const geo = new THREE.IcosahedronGeometry(radius, 2);
  const pos = geo.attributes['position'];
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const dir = v.clone().normalize();
    const wobble =
      Math.sin(dir.x * 4.3 + seed) * 0.11 +
      Math.cos(dir.y * 5.1 - seed * 1.3) * 0.09 +
      Math.sin(dir.z * 4.7 + seed * 0.7) * 0.1;
    v.multiplyScalar(1 + wobble);
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  return geo;
}

// Tapered organic trunk with root flare via LatheGeometry
function createTrunkGeo(bottomR: number, topR: number, height: number): THREE.LatheGeometry {
  const points: THREE.Vector2[] = [
    new THREE.Vector2(bottomR * 1.45, 0),
    new THREE.Vector2(bottomR * 1.05, height * 0.14),
    new THREE.Vector2(bottomR * 0.85, height * 0.45),
    new THREE.Vector2(topR * 1.05, height * 0.8),
    new THREE.Vector2(topR, height),
  ];
  return new THREE.LatheGeometry(points, 10);
}

export function createVillageHut(): THREE.Group {
  const tex = getProceduralTextures();
  const group = new THREE.Group();

  // Mossy cobblestone foundation skirt
  const foundation = new THREE.Mesh(
    new THREE.CylinderGeometry(1.72, 1.88, 0.48, 12),
    new THREE.MeshStandardMaterial({
      map: tex.stoneMap,
      bumpMap: tex.stoneBump,
      bumpScale: 0.09,
      roughness: 0.92,
    })
  );
  foundation.position.y = 0.24;
  foundation.castShadow = true;
  foundation.receiveShadow = true;
  group.add(foundation);

  // Hand-plastered warm cottage walls
  const wall = new THREE.Mesh(
    new THREE.CylinderGeometry(1.56, 1.66, 1.45, 12),
    new THREE.MeshStandardMaterial({
      map: tex.plasterMap,
      bumpMap: tex.plasterBump,
      bumpScale: 0.04,
      roughness: 0.88,
    })
  );
  wall.position.y = 1.15;
  wall.castShadow = true;
  wall.receiveShadow = true;
  group.add(wall);

  // Exposed dark oak vertical timber beams
  const beamMat = new THREE.MeshStandardMaterial({
    map: tex.woodPlankMap,
    color: 0x8b6745,
    roughness: 0.85,
  });
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 0.35;
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.5, 0.14), beamMat);
    post.position.set(Math.cos(a) * 1.6, 1.16, Math.sin(a) * 1.6);
    post.rotation.y = -a;
    post.castShadow = true;
    group.add(post);
  }

  // Curved Kokiri-style bell thatched roof via LatheGeometry
  const roofProfile = [
    new THREE.Vector2(2.42, 0.0),
    new THREE.Vector2(2.12, 0.36),
    new THREE.Vector2(1.62, 0.88),
    new THREE.Vector2(0.95, 1.42),
    new THREE.Vector2(0.28, 1.82),
    new THREE.Vector2(0.0, 1.98),
  ];
  const roof = new THREE.Mesh(
    new THREE.LatheGeometry(roofProfile, 16),
    new THREE.MeshStandardMaterial({
      map: tex.thatchMap,
      bumpMap: tex.thatchBump,
      bumpScale: 0.11,
      roughness: 0.94,
    })
  );
  roof.position.y = 1.72;
  roof.castShadow = true;
  roof.receiveShadow = true;
  group.add(roof);

  // Roof cap finial
  const finial = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.22, 0.28, 8), beamMat);
  finial.position.y = 3.68;
  group.add(finial);

  // Cozy stone chimney
  const chimney = new THREE.Mesh(
    new THREE.BoxGeometry(0.42, 1.25, 0.42),
    new THREE.MeshStandardMaterial({
      map: tex.stoneMap,
      bumpMap: tex.stoneBump,
      bumpScale: 0.06,
      roughness: 0.92,
    })
  );
  chimney.position.set(-0.95, 2.75, -0.65);
  chimney.castShadow = true;
  group.add(chimney);

  // Arched wooden door + frame + brass handle
  const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(0.76, 1.22, 0.22), beamMat);
  doorFrame.position.set(0, 0.85, 1.56);
  group.add(doorFrame);

  const door = new THREE.Mesh(
    new THREE.BoxGeometry(0.6, 1.1, 0.25),
    new THREE.MeshStandardMaterial({ map: tex.woodPlankMap, color: 0x7c5130, roughness: 0.8 })
  );
  door.position.set(0, 0.82, 1.58);
  group.add(door);

  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), softMat(0xdca944, 0.3, 0.7));
  knob.position.set(0.19, 0.82, 1.73);
  group.add(knob);

  // Warm glowing paned windows with shutters on two sides
  const glowMat = new THREE.MeshStandardMaterial({
    color: 0xffe4a0,
    emissive: 0xf0a63a,
    emissiveIntensity: 0.65,
    roughness: 0.35,
  });
  for (const angle of [Math.PI * 0.34, -Math.PI * 0.34]) {
    const winGroup = new THREE.Group();
    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.56, 0.14), beamMat);
    winGroup.add(frame);
    const pane = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.42, 0.16), glowMat);
    winGroup.add(pane);
    const mullionV = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.44, 0.18), beamMat);
    const mullionH = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.04, 0.18), beamMat);
    winGroup.add(mullionV, mullionH);

    // Little sill flowerbox
    const sill = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.14, 0.22), beamMat);
    sill.position.set(0, -0.32, 0.08);
    winGroup.add(sill);
    const flowers = new THREE.Mesh(createOrganicPuffGeo(0.14, 2.1), foliageMaterial(0x52994c));
    flowers.scale.set(2.1, 0.7, 0.8);
    flowers.position.set(0, -0.22, 0.1);
    winGroup.add(flowers);

    winGroup.position.set(Math.sin(angle) * 1.62, 1.18, Math.cos(angle) * 1.62);
    winGroup.rotation.y = angle;
    group.add(winGroup);
  }

  return group;
}

export function createWoodenBridge(): THREE.Group {
  const tex = getProceduralTextures();
  const group = new THREE.Group();
  const plankMat = new THREE.MeshStandardMaterial({
    map: tex.woodPlankMap,
    color: 0xa67c52,
    roughness: 0.85,
  });
  const postMat = new THREE.MeshStandardMaterial({
    map: tex.woodPlankMap,
    color: 0x6e4f32,
    roughness: 0.88,
  });

  // Arched deck planks spanning Z across creek
  const plankCount = 11;
  for (let i = 0; i < plankCount; i++) {
    const t = i / (plankCount - 1) - 0.5;
    const z = t * 3.4;
    const y = Math.cos(t * Math.PI) * 0.34 + 0.08;
    const plank = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.1, 0.27), plankMat);
    plank.position.set(0, y, z);
    plank.rotation.x = Math.sin(t * Math.PI) * 0.16;
    plank.castShadow = true;
    plank.receiveShadow = true;
    group.add(plank);
  }

  // Side support posts & curved handrails
  for (const side of [-0.96, 0.96]) {
    const railPts: THREE.Vector3[] = [];
    for (let i = 0; i < 5; i++) {
      const t = i / 4 - 0.5;
      const z = t * 3.2;
      const y = Math.cos(t * Math.PI) * 0.34 + 0.08;
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.075, 0.95, 7), postMat);
      post.position.set(side, y + 0.42, z);
      post.castShadow = true;
      group.add(post);
      railPts.push(new THREE.Vector3(side, y + 0.82, z));
    }
    const railCurve = new THREE.CatmullRomCurve3(railPts);
    const rail = new THREE.Mesh(new THREE.TubeGeometry(railCurve, 16, 0.055, 6, false), postMat);
    rail.castShadow = true;
    group.add(rail);
  }

  return group;
}

export function createCampfireHearth(): THREE.Group {
  const tex = getProceduralTextures();
  const group = new THREE.Group();

  const stoneMat = new THREE.MeshStandardMaterial({
    map: tex.stoneMap,
    bumpMap: tex.stoneBump,
    bumpScale: 0.08,
    roughness: 0.92,
  });

  // Ring of smooth river cobbles
  for (let i = 0; i < 11; i++) {
    const angle = (i / 11) * Math.PI * 2;
    const stone = new THREE.Mesh(createOrganicPuffGeo(0.24, i * 1.7), stoneMat);
    stone.position.set(Math.cos(angle) * 0.9, 0.13, Math.sin(angle) * 0.9);
    stone.scale.set(1.15, 0.65, 0.95);
    stone.castShadow = true;
    stone.receiveShadow = true;
    group.add(stone);
  }

  // Charred logs + warm ember bed
  const emberBed = new THREE.Mesh(
    new THREE.CylinderGeometry(0.68, 0.72, 0.08, 12),
    new THREE.MeshStandardMaterial({
      color: 0x3b2419,
      emissive: 0xaa360e,
      emissiveIntensity: 0.5,
      roughness: 0.95,
    })
  );
  emberBed.position.y = 0.05;
  group.add(emberBed);

  const logMat = barkMaterial();
  for (let i = 0; i < 4; i++) {
    const log = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 1.15, 7), logMat);
    log.position.y = 0.16;
    log.rotation.z = Math.PI / 2 - 0.12;
    log.rotation.y = (i * Math.PI) / 4;
    log.castShadow = true;
    group.add(log);
  }

  // Layered glowing flame
  const outerFlame = new THREE.Mesh(
    new THREE.ConeGeometry(0.32, 0.78, 8),
    new THREE.MeshStandardMaterial({
      color: 0xff7b24,
      emissive: 0xff5a12,
      emissiveIntensity: 0.95,
      transparent: true,
      opacity: 0.92,
    })
  );
  outerFlame.position.y = 0.48;
  outerFlame.name = 'hearth_flame';
  group.add(outerFlame);

  const innerFlame = new THREE.Mesh(
    new THREE.ConeGeometry(0.16, 0.46, 8),
    new THREE.MeshStandardMaterial({
      color: 0xffe47a,
      emissive: 0xffc633,
      emissiveIntensity: 1.2,
    })
  );
  innerFlame.position.y = 0.38;
  outerFlame.add(innerFlame);

  const light = new THREE.PointLight(0xffa44d, 3.2, 13, 1.7);
  light.position.y = 1.05;
  light.name = 'hearth_light';
  group.add(light);

  // Two rustic sitting logs around the hearth
  for (const [lx, lz, rot] of [
    [-1.75, 0.95, 0.6],
    [1.65, -1.15, -0.7],
  ]) {
    const bench = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.24, 1.55, 8), logMat);
    bench.position.set(lx, 0.21, lz);
    bench.rotation.z = Math.PI / 2;
    bench.rotation.y = rot;
    bench.castShadow = true;
    bench.receiveShadow = true;
    group.add(bench);
  }

  return group;
}

export function createCharacterMesh(options: {
  scale?: number;
  tunicColor: number;
  hatColor?: number;
  hasStaff?: boolean;
  isChild?: boolean;
}): THREE.Group {
  const { scale = 1, tunicColor, hatColor, hasStaff = false, isChild = false } = options;
  const group = new THREE.Group();

  const skinMat = softMat(0xf4caa6, 0.7);
  const tunicMat = softMat(tunicColor, 0.82);
  const bootMat = softMat(0x523620, 0.85);
  const beltMat = softMat(0x462c18, 0.78);
  const hairMat = softMat(isChild ? 0xc7923c : hatColor !== undefined ? 0xd9d5cc : 0x6b472b, 0.75);

  // Boots & Legs
  for (const sx of [-0.14, 0.14]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.07, 0.34, 8), softMat(0xe7dec8, 0.85));
    leg.position.set(sx, 0.22, 0);
    group.add(leg);
    const boot = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.14, 0.24), bootMat);
    boot.position.set(sx, 0.07, 0.04);
    boot.castShadow = true;
    group.add(boot);
  }

  // Sculpted Tunic Body + Belt + Gold Buckle
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.36, 0.68, 10), tunicMat);
  torso.position.y = 0.64;
  torso.castShadow = true;
  group.add(torso);

  const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.295, 0.305, 0.1, 10), beltMat);
  belt.position.y = 0.56;
  group.add(belt);

  const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.09, 0.05), softMat(0xe2b243, 0.3, 0.7));
  buckle.position.set(0, 0.56, 0.29);
  group.add(buckle);

  // Collar trim
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.045, 6, 12), softMat(0xe8dfc8, 0.85));
  collar.rotation.x = Math.PI / 2;
  collar.position.y = 0.96;
  group.add(collar);

  // Articulated Arms (named so WorldEngine can swing them during walking)
  for (const [name, sx] of [
    ['arm_left', -0.3],
    ['arm_right', 0.3],
  ] as const) {
    const armPivot = new THREE.Group();
    armPivot.name = name;
    armPivot.position.set(sx, 0.88, 0);
    const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.065, 0.38, 8), tunicMat);
    sleeve.position.y = -0.18;
    sleeve.castShadow = true;
    armPivot.add(sleeve);
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.065, 8, 8), skinMat);
    hand.position.y = -0.39;
    armPivot.add(hand);
    group.add(armPivot);
  }

  // Sculpted Head + Expressive Eyes
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.25, 14, 12), skinMat);
  head.position.y = 1.18;
  head.scale.set(1, 1.04, 0.98);
  head.castShadow = true;
  group.add(head);

  const eyeMat = softMat(0x1e2a23, 0.2);
  const glintMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  for (const ex of [-0.09, 0.09]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 8), eyeMat);
    eye.position.set(ex, 1.2, 0.22);
    group.add(eye);
    const glint = new THREE.Mesh(new THREE.SphereGeometry(0.012, 6, 6), glintMat);
    glint.position.set(ex + 0.01, 1.215, 0.25);
    group.add(glint);
  }

  // Hair & Headwear
  if (isChild) {
    // Side hair locks + bangs (Kokiri hero vibe)
    const bangs = new THREE.Mesh(new THREE.SphereGeometry(0.255, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), hairMat);
    bangs.position.set(0, 1.21, 0);
    group.add(bangs);

    // Floppy Kokiri Forest Cap
    const capBase = new THREE.Mesh(new THREE.ConeGeometry(0.27, 0.62, 10), softMat(0x28783e, 0.8));
    capBase.position.set(0, 1.38, -0.15);
    capBase.rotation.x = -0.78;
    capBase.castShadow = true;
    group.add(capBase);

    const capTrim = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.04, 6, 14), softMat(0xe5d9b6, 0.85));
    capTrim.rotation.x = Math.PI / 2 - 0.15;
    capTrim.position.set(0, 1.32, -0.02);
    group.add(capTrim);

    // Woven foraging basket on back
    const pack = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.14, 0.34, 10), softMat(0xb6864c, 0.85));
    pack.position.set(0, 0.72, -0.28);
    pack.castShadow = true;
    group.add(pack);
    const packRim = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.025, 6, 12), softMat(0x8c6232, 0.85));
    packRim.rotation.x = Math.PI / 2;
    packRim.position.set(0, 0.89, -0.28);
    group.add(packRim);
  } else if (hatColor !== undefined) {
    // Elder wide-brim forest hat + silver hair tuft
    const hair = new THREE.Mesh(new THREE.SphereGeometry(0.255, 10, 8), hairMat);
    hair.position.set(0, 1.19, -0.04);
    group.add(hair);

    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.49, 0.055, 14), softMat(hatColor, 0.85));
    brim.position.y = 1.36;
    brim.castShadow = true;
    group.add(brim);

    const crown = new THREE.Mesh(new THREE.ConeGeometry(0.25, 0.42, 12), softMat(hatColor, 0.85));
    crown.position.y = 1.56;
    crown.rotation.x = -0.12;
    crown.castShadow = true;
    group.add(crown);
  } else {
    // Cute toddler hair puff
    const hair = new THREE.Mesh(createOrganicPuffGeo(0.23, 3.1), hairMat);
    hair.position.set(0, 1.28, -0.04);
    group.add(hair);
  }

  if (hasStaff) {
    const staff = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.042, 1.75, 8), barkMaterial());
    staff.position.set(0.42, 0.88, 0.14);
    staff.rotation.z = -0.08;
    staff.castShadow = true;
    group.add(staff);

    // Warm forest lantern gem atop Elder staff
    const gem = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.09, 0),
      new THREE.MeshStandardMaterial({
        color: 0xb7f7c2,
        emissive: 0x57d68d,
        emissiveIntensity: 0.85,
        roughness: 0.2,
      })
    );
    gem.position.set(0.48, 1.78, 0.14);
    group.add(gem);
  }

  group.scale.setScalar(scale);
  return group;
}

export function createPerimeterTree(seed: number, season: Season): THREE.Group {
  const group = new THREE.Group();
  const height = 2.9 + (seed % 3) * 0.65;

  const trunk = new THREE.Mesh(createTrunkGeo(0.28, 0.13, height * 0.58), barkMaterial());
  trunk.castShadow = true;
  trunk.receiveShadow = true;
  group.add(trunk);

  const seasonPalette: Record<Season, number[]> = {
    spring: [0x4c914b, 0x61ab58, 0x3b7c42],
    summer: [0x2e6f3a, 0x3f8547, 0x245a2f],
    autumn: [0xc46a2c, 0xd4922f, 0x4b7440],
    winter: [0x3c5f4c, 0x4f7360, 0x6b8a7a],
  };
  const colors = seasonPalette[season];

  // Layered multi-cluster painterly foliage crown (Kokiri Forest density)
  const offsets: Array<[number, number, number, number]> = [
    [0, height * 0.66, 0, 1.18],
    [0.65, height * 0.6, 0.35, 0.82],
    [-0.62, height * 0.62, -0.3, 0.86],
    [0.15, height * 0.92, -0.25, 0.84],
    [-0.25, height * 0.82, 0.52, 0.72],
  ];
  offsets.forEach(([ox, oy, oz, r], idx) => {
    const mat = foliageMaterial(colors[(seed + idx) % colors.length]);
    const puff = new THREE.Mesh(createOrganicPuffGeo(r, seed + idx * 1.9), mat);
    puff.position.set(ox, oy, oz);
    puff.castShadow = true;
    puff.receiveShadow = true;
    group.add(puff);
  });

  return group;
}

export function createSpeciesMesh(
  speciesId: string,
  season: Season,
  ageSeasons: number,
  isRipe: boolean
): THREE.Group {
  const group = new THREE.Group();
  const growthScale = Math.min(1.18, 0.68 + ageSeasons * 0.08);
  const isWinter = season === 'winter';

  switch (speciesId) {
    case 'apple': {
      const bMat = barkMaterial();
      const trunk = new THREE.Mesh(createTrunkGeo(0.24, 0.12, 1.65), bMat);
      trunk.castShadow = true;
      trunk.receiveShadow = true;
      group.add(trunk);

      // Forked boughs
      for (const [ang, tilt] of [
        [0.4, 0.5],
        [2.5, 0.45],
        [4.6, 0.52],
      ]) {
        const limb = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.09, 0.9, 6), bMat);
        limb.position.set(Math.cos(ang) * 0.25, 1.55, Math.sin(ang) * 0.25);
        limb.rotation.z = -Math.cos(ang) * tilt;
        limb.rotation.x = Math.sin(ang) * tilt;
        limb.castShadow = true;
        group.add(limb);
      }

      const leafColor =
        season === 'spring'
          ? 0x6ebc58
          : season === 'autumn'
          ? 0xd18632
          : isWinter
          ? 0x7e8c7f
          : 0x3e8946;
      const fMat = foliageMaterial(leafColor);
      const puffs: Array<[number, number, number, number]> = [
        [0, 2.35, 0, 0.95],
        [0.65, 2.08, 0.32, 0.72],
        [-0.62, 2.12, 0.28, 0.74],
        [0.12, 2.1, -0.64, 0.7],
        [0.05, 2.68, -0.1, 0.62],
      ];
      puffs.forEach(([px, py, pz, r], idx) => {
        const puff = new THREE.Mesh(createOrganicPuffGeo(r, idx * 2.3), fMat);
        puff.position.set(px, py, pz);
        puff.castShadow = true;
        puff.receiveShadow = true;
        group.add(puff);
      });

      if (season === 'spring' || isRipe) {
        const dotColor = season === 'spring' ? 0xffe4ef : 0xd93636;
        const dotMat = softMat(dotColor, 0.35);
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2;
          const fruit = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), dotMat);
          fruit.position.set(Math.cos(a) * 0.95, 1.9 + (i % 3) * 0.22, Math.sin(a) * 0.95);
          fruit.castShadow = true;
          group.add(fruit);
        }
      }
      break;
    }

    case 'hazelnut': {
      const bMat = barkMaterial();
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2;
        const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.09, 1.35, 6), bMat);
        stem.position.set(Math.cos(a) * 0.2, 0.65, Math.sin(a) * 0.2);
        stem.rotation.z = -Math.cos(a) * 0.22;
        stem.rotation.x = Math.sin(a) * 0.22;
        stem.castShadow = true;
        group.add(stem);
      }
      const leafColor = season === 'autumn' ? 0xcfa136 : isWinter ? 0x6f7867 : 0x4c8542;
      const fMat = foliageMaterial(leafColor);
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + 0.3;
        const puff = new THREE.Mesh(createOrganicPuffGeo(0.62, i * 1.4), fMat);
        puff.position.set(Math.cos(a) * 0.42, 1.48 + (i % 2) * 0.22, Math.sin(a) * 0.42);
        puff.castShadow = true;
        group.add(puff);
      }
      break;
    }

    case 'elderberry': {
      const leafColor = season === 'autumn' ? 0xb47838 : isWinter ? 0x6a6e64 : 0x3b7d42;
      const fMat = foliageMaterial(leafColor);
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2;
        const puff = new THREE.Mesh(createOrganicPuffGeo(0.42, i * 2.1), fMat);
        puff.position.set(Math.cos(a) * 0.34, 0.5 + (i % 2) * 0.24, Math.sin(a) * 0.34);
        puff.castShadow = true;
        group.add(puff);
      }
      if (season === 'spring' || isRipe) {
        const berryColor = season === 'spring' ? 0xfaf5d2 : 0x522270;
        const bMat = softMat(berryColor, 0.35);
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2;
          const cluster = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), bMat);
          cluster.position.set(Math.cos(a) * 0.54, 0.72, Math.sin(a) * 0.54);
          group.add(cluster);
        }
      }
      break;
    }

    case 'comfrey': {
      const leafMat = foliageMaterial(isWinter ? 0x6f755a : 0x488a42);
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.72, 6), leafMat);
        leaf.position.set(Math.cos(a) * 0.24, 0.22, Math.sin(a) * 0.24);
        leaf.rotation.z = -Math.cos(a) * 0.92;
        leaf.rotation.x = Math.sin(a) * 0.92;
        leaf.castShadow = true;
        group.add(leaf);
      }
      if (!isWinter) {
        for (let i = 0; i < 3; i++) {
          const bell = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), softMat(0x906bc2, 0.5));
          bell.position.set(Math.cos(i * 2.1) * 0.14, 0.5 + i * 0.05, Math.sin(i * 2.1) * 0.14);
          group.add(bell);
        }
      }
      break;
    }

    case 'lavender': {
      const base = new THREE.Mesh(createOrganicPuffGeo(0.32, 4.2), foliageMaterial(0x5f856b));
      base.position.y = 0.22;
      base.scale.y = 0.72;
      base.castShadow = true;
      group.add(base);

      if (!isWinter) {
        const spikeMat = softMat(0x906de0, 0.55);
        for (let i = 0; i < 9; i++) {
          const a = (i / 9) * Math.PI * 2;
          const r = 0.14 + (i % 2) * 0.1;
          const spike = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.48, 6), spikeMat);
          spike.position.set(Math.cos(a) * r, 0.48, Math.sin(a) * r);
          spike.rotation.z = -Math.cos(a) * 0.22;
          spike.rotation.x = Math.sin(a) * 0.22;
          group.add(spike);
        }
      }
      break;
    }

    case 'clover': {
      const mat = foliageMaterial(isWinter ? 0x657d5e : 0x5cad50);
      for (let i = 0; i < 9; i++) {
        const a = (i / 9) * Math.PI * 2;
        const r = 0.42 + (i % 3) * 0.24;
        const tuft = new THREE.Mesh(createOrganicPuffGeo(0.24, i * 1.1), mat);
        tuft.position.set(Math.cos(a) * r, 0.08, Math.sin(a) * r);
        tuft.scale.y = 0.36;
        group.add(tuft);
        if (!isWinter && i % 2 === 0) {
          const bloom = new THREE.Mesh(new THREE.SphereGeometry(0.055, 7, 7), softMat(0xf8f8f0, 0.6));
          bloom.position.set(Math.cos(a) * r, 0.19, Math.sin(a) * r);
          group.add(bloom);
        }
      }
      break;
    }

    case 'wild_garlic': {
      const mat = foliageMaterial(isWinter ? 0x6e7b62 : 0x449b4a);
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const blade = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.5, 5), mat);
        blade.position.set(Math.cos(a) * 0.26, 0.2, Math.sin(a) * 0.26);
        blade.rotation.z = -Math.cos(a) * 0.48;
        blade.rotation.x = Math.sin(a) * 0.48;
        group.add(blade);
      }
      if (season === 'spring') {
        for (let i = 0; i < 3; i++) {
          const star = new THREE.Mesh(new THREE.SphereGeometry(0.075, 8, 8), softMat(0xffffff, 0.4));
          star.position.set(Math.cos(i * 2.1) * 0.16, 0.46, Math.sin(i * 2.1) * 0.16);
          group.add(star);
        }
      }
      break;
    }

    case 'runner_bean': {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.055, 2.0, 7), barkMaterial());
      pole.position.y = 1.0;
      pole.castShadow = true;
      group.add(pole);
      const vineMat = foliageMaterial(isWinter ? 0x7b785c : 0x4a9443);
      for (let i = 0; i < 8; i++) {
        const y = 0.28 + i * 0.22;
        const a = i * 1.15;
        const leaf = new THREE.Mesh(createOrganicPuffGeo(0.14, i), vineMat);
        leaf.position.set(Math.cos(a) * 0.16, y, Math.sin(a) * 0.16);
        group.add(leaf);
        if (!isWinter && i % 2 === 1) {
          const flower = new THREE.Mesh(new THREE.SphereGeometry(0.065, 7, 7), softMat(0xe54545, 0.45));
          flower.position.set(Math.cos(a + 0.5) * 0.22, y + 0.05, Math.sin(a + 0.5) * 0.22);
          group.add(flower);
        }
      }
      break;
    }
  }

  group.scale.setScalar(growthScale);
  return group;
}

export function createCreekBoulder(seed: number): THREE.Mesh {
  const tex = getProceduralTextures();
  const mesh = new THREE.Mesh(
    createOrganicPuffGeo(0.55 + (seed % 3) * 0.18, seed * 2.7),
    new THREE.MeshStandardMaterial({
      map: tex.stoneMap,
      bumpMap: tex.stoneBump,
      bumpScale: 0.1,
      roughness: 0.9,
    })
  );
  mesh.scale.set(1.2, 0.65, 1.0);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

// High-density instanced meadow grass & wildflowers (1 draw call!)
export function createMeadowGrass(
  plots: Array<{ x: number; z: number; radius: number }>,
  season: Season
): THREE.Group {
  const group = new THREE.Group();
  const bladeCount = 650;
  const bladeGeo = new THREE.ConeGeometry(0.055, 0.36, 3);
  bladeGeo.translate(0, 0.18, 0);

  const grassColor =
    season === 'autumn' ? 0x999044 : season === 'winter' ? 0x8da398 : 0x569648;
  const bladeMat = new THREE.MeshStandardMaterial({
    color: grassColor,
    roughness: 0.85,
  });

  const grassInst = new THREE.InstancedMesh(bladeGeo, bladeMat, bladeCount);
  const dummy = new THREE.Object3D();
  const color = new THREE.Color();

  let placed = 0;
  let attempts = 0;
  while (placed < bladeCount && attempts < bladeCount * 5) {
    attempts++;
    const angle = (attempts * 2.399963) % (Math.PI * 2);
    const r = 3.2 + Math.sqrt((attempts % 400) / 400) * 14.5;
    const x = Math.cos(angle) * r;
    const z = Math.sin(angle) * r;

    // Skip creek channel & garden mounds
    if (z > 7.4 && z < 11.4) continue;
    if (plots.some((p) => Math.hypot(x - p.x, z - p.z) < p.radius + 0.5)) continue;

    dummy.position.set(x, 0, z);
    dummy.rotation.set(
      (Math.sin(attempts) * 0.18),
      (attempts * 1.7) % (Math.PI * 2),
      (Math.cos(attempts) * 0.18)
    );
    const s = 0.75 + ((attempts * 17) % 10) * 0.08;
    dummy.scale.set(s, s, s);
    dummy.updateMatrix();
    grassInst.setMatrixAt(placed, dummy.matrix);

    color.setHex(grassColor).offsetHSL(0, 0, (((attempts * 13) % 10) - 5) * 0.015);
    grassInst.setColorAt(placed, color);
    placed++;
  }
  grassInst.count = placed;
  grassInst.instanceMatrix.needsUpdate = true;
  if (grassInst.instanceColor) grassInst.instanceColor.needsUpdate = true;
  group.add(grassInst);

  // Add cheerful little wildflowers in spring/summer
  if (season === 'spring' || season === 'summer') {
    const flowerCount = 90;
    const flowerGeo = new THREE.SphereGeometry(0.065, 6, 6);
    const flowerMat = new THREE.MeshStandardMaterial({ roughness: 0.5 });
    const flowerInst = new THREE.InstancedMesh(flowerGeo, flowerMat, flowerCount);
    const palette = [0xfff6b8, 0xffffff, 0xffc4d6, 0xb8d4ff];

    let fPlaced = 0;
    for (let i = 0; i < flowerCount * 3 && fPlaced < flowerCount; i++) {
      const a = (i * 2.399963 + 1.1) % (Math.PI * 2);
      const r = 4.2 + ((i * 37) % 100) * 0.12;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      if (z > 7.4 && z < 11.4) continue;
      if (plots.some((p) => Math.hypot(x - p.x, z - p.z) < p.radius + 0.5)) continue;

      dummy.position.set(x, 0.24, z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      flowerInst.setMatrixAt(fPlaced, dummy.matrix);
      flowerInst.setColorAt(fPlaced, color.setHex(palette[fPlaced % palette.length]));
      fPlaced++;
    }
    flowerInst.count = fPlaced;
    flowerInst.instanceMatrix.needsUpdate = true;
    if (flowerInst.instanceColor) flowerInst.instanceColor.needsUpdate = true;
    group.add(flowerInst);
  }

  return group;
}
