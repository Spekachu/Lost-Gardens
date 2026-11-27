import * as THREE from 'three';
import { Season } from './types';

function flatMat(color: number, roughness = 0.85): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color,
    roughness,
    metalness: 0.05,
    flatShading: true,
  });
}

export function createVillageHut(): THREE.Group {
  const group = new THREE.Group();

  // Warm clay/timber base cylinder
  const wall = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.6, 1.5, 8), flatMat(0xdccbb1));
  wall.position.y = 0.75;
  wall.castShadow = true;
  wall.receiveShadow = true;
  group.add(wall);

  // Thatched conical roof
  const roof = new THREE.Mesh(new THREE.ConeGeometry(2.15, 1.65, 8), flatMat(0x8e6b43));
  roof.position.y = 2.15;
  roof.castShadow = true;
  group.add(roof);

  // Cozy wooden door
  const door = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.95, 0.15), flatMat(0x5c3e26));
  door.position.set(0, 0.48, 1.48);
  group.add(door);

  // Warm glowing window
  const windowMat = new THREE.MeshStandardMaterial({
    color: 0xffd584,
    emissive: 0xe69f3a,
    emissiveIntensity: 0.45,
    roughness: 0.4,
  });
  const win = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.38, 0.12), windowMat);
  win.position.set(0.95, 0.88, 1.05);
  win.rotation.y = Math.PI / 4;
  group.add(win);

  return group;
}

export function createCampfireHearth(): THREE.Group {
  const group = new THREE.Group();

  // Ring of stones
  const stoneMat = flatMat(0x7c827d, 0.95);
  for (let i = 0; i < 9; i++) {
    const angle = (i / 9) * Math.PI * 2;
    const stone = new THREE.Mesh(new THREE.DodecahedronGeometry(0.24, 0), stoneMat);
    stone.position.set(Math.cos(angle) * 0.85, 0.14, Math.sin(angle) * 0.85);
    stone.scale.y = 0.7;
    stone.castShadow = true;
    group.add(stone);
  }

  // Logs
  const logMat = flatMat(0x543823);
  for (let i = 0; i < 3; i++) {
    const log = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.1, 1.1, 6), logMat);
    log.position.y = 0.14;
    log.rotation.z = Math.PI / 2;
    log.rotation.y = (i * Math.PI) / 3;
    group.add(log);
  }

  // Stylized flame
  const flame = new THREE.Mesh(
    new THREE.ConeGeometry(0.28, 0.65, 6),
    new THREE.MeshStandardMaterial({
      color: 0xff8c32,
      emissive: 0xff6219,
      emissiveIntensity: 0.85,
      flatShading: true,
    })
  );
  flame.position.y = 0.42;
  flame.name = 'hearth_flame';
  group.add(flame);

  const light = new THREE.PointLight(0xffa44d, 2.2, 10, 1.8);
  light.position.y = 0.9;
  group.add(light);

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

  // Tunic / cloak body
  const body = new THREE.Mesh(new THREE.ConeGeometry(0.36, 0.85, 7), flatMat(tunicColor));
  body.position.y = 0.46;
  body.castShadow = true;
  group.add(body);

  // Head
  const head = new THREE.Mesh(new THREE.IcosahedronGeometry(0.24, 1), flatMat(0xf1c7a5, 0.75));
  head.position.y = 1.02;
  head.castShadow = true;
  group.add(head);

  // Hair / Hat
  if (isChild) {
    // Link-inspired soft adventurer cap
    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.46, 7), flatMat(0x2f7d46));
    cap.position.set(0, 1.24, -0.08);
    cap.rotation.x = -0.45;
    cap.castShadow = true;
    group.add(cap);

    // Little woven foraging basket on back
    const pack = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.13, 0.28, 7), flatMat(0xb68952));
    pack.position.set(0, 0.62, -0.26);
    pack.castShadow = true;
    group.add(pack);
  } else if (hatColor !== undefined) {
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.44, 0.06, 8), flatMat(hatColor));
    brim.position.y = 1.2;
    group.add(brim);

    const crown = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.34, 8), flatMat(hatColor));
    crown.position.y = 1.38;
    crown.castShadow = true;
    group.add(crown);
  } else {
    // Toddler hair tuft
    const hair = new THREE.Mesh(new THREE.DodecahedronGeometry(0.18, 0), flatMat(0x69472b));
    hair.position.set(0, 1.18, -0.02);
    group.add(hair);
  }

  if (hasStaff) {
    const staff = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 1.55, 6), flatMat(0x5b3f24));
    staff.position.set(0.38, 0.78, 0.12);
    staff.rotation.z = -0.1;
    staff.castShadow = true;
    group.add(staff);
  }

  group.scale.setScalar(scale);
  return group;
}

export function createPerimeterTree(seed: number, season: Season): THREE.Group {
  const group = new THREE.Group();
  const height = 2.4 + (seed % 3) * 0.55;
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.26, height * 0.48, 6),
    flatMat(0x5c422c)
  );
  trunk.position.y = height * 0.24;
  trunk.castShadow = true;
  group.add(trunk);

  const seasonPalette: Record<Season, number[]> = {
    spring: [0x4c8a4b, 0x5da157, 0x3b7240],
    summer: [0x2f6a3b, 0x3f7e47, 0x265831],
    autumn: [0xb9682f, 0xc98a2e, 0x4b7040],
    winter: [0x3b5c49, 0x4c6e5b, 0x628070],
  };
  const colors = seasonPalette[season];
  const crownColor = colors[seed % colors.length];

  const crown1 = new THREE.Mesh(new THREE.DodecahedronGeometry(1.15, 0), flatMat(crownColor));
  crown1.position.y = height * 0.62;
  crown1.castShadow = true;
  group.add(crown1);

  const crown2 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.8, 0), flatMat(crownColor));
  crown2.position.set(0.25, height * 0.92, -0.15);
  crown2.castShadow = true;
  group.add(crown2);

  return group;
}

export function createSpeciesMesh(
  speciesId: string,
  season: Season,
  ageSeasons: number,
  isRipe: boolean
): THREE.Group {
  const group = new THREE.Group();
  const growthScale = Math.min(1.15, 0.65 + ageSeasons * 0.08);
  const isWinter = season === 'winter';

  switch (speciesId) {
    case 'apple': {
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.22, 1.5, 6), flatMat(0x61432c));
      trunk.position.y = 0.75;
      trunk.castShadow = true;
      group.add(trunk);

      const leafColor =
        season === 'spring' ? 0x6cb359 : season === 'autumn' ? 0xc78132 : isWinter ? 0x7d8b7d : 0x3f8446;
      const canopy = new THREE.Mesh(new THREE.DodecahedronGeometry(1.15, 1), flatMat(leafColor));
      canopy.position.y = 2.1;
      canopy.scale.set(1.1, 0.85, 1.1);
      canopy.castShadow = true;
      group.add(canopy);

      if (season === 'spring' || isRipe) {
        const dotColor = season === 'spring' ? 0xffe4ec : 0xd63b3b;
        const dotMat = flatMat(dotColor, 0.5);
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2;
          const fruit = new THREE.Mesh(new THREE.IcosahedronGeometry(0.12, 0), dotMat);
          fruit.position.set(Math.cos(a) * 0.85, 1.85 + (i % 2) * 0.35, Math.sin(a) * 0.85);
          group.add(fruit);
        }
      }
      break;
    }

    case 'hazelnut': {
      const trunkMat = flatMat(0x6b5038);
      for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2;
        const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.1, 1.2, 5), trunkMat);
        stem.position.set(Math.cos(a) * 0.18, 0.6, Math.sin(a) * 0.18);
        stem.rotation.z = Math.cos(a) * 0.18;
        stem.castShadow = true;
        group.add(stem);
      }
      const leafColor =
        season === 'autumn' ? 0xc99c38 : isWinter ? 0x6c7564 : 0x4b7d42;
      const bush = new THREE.Mesh(new THREE.DodecahedronGeometry(0.95, 1), flatMat(leafColor));
      bush.position.y = 1.5;
      bush.scale.set(1.1, 0.8, 1.1);
      bush.castShadow = true;
      group.add(bush);
      break;
    }

    case 'elderberry': {
      const leafColor = season === 'autumn' ? 0xa97236 : isWinter ? 0x6a6e64 : 0x3b7641;
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2;
        const puff = new THREE.Mesh(new THREE.DodecahedronGeometry(0.45, 0), flatMat(leafColor));
        puff.position.set(Math.cos(a) * 0.34, 0.55 + (i % 2) * 0.22, Math.sin(a) * 0.34);
        puff.castShadow = true;
        group.add(puff);
      }
      if (season === 'spring' || isRipe) {
        const berryColor = season === 'spring' ? 0xfaf6d9 : 0x4f2369;
        const bMat = flatMat(berryColor, 0.45);
        for (let i = 0; i < 5; i++) {
          const a = (i / 5) * Math.PI * 2;
          const cluster = new THREE.Mesh(new THREE.IcosahedronGeometry(0.11, 0), bMat);
          cluster.position.set(Math.cos(a) * 0.52, 0.72, Math.sin(a) * 0.52);
          group.add(cluster);
        }
      }
      break;
    }

    case 'comfrey': {
      const leafMat = flatMat(isWinter ? 0x6f755a : 0x488240);
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.65, 5), leafMat);
        leaf.position.set(Math.cos(a) * 0.22, 0.22, Math.sin(a) * 0.22);
        leaf.rotation.z = -Math.cos(a) * 0.85;
        leaf.rotation.x = Math.sin(a) * 0.85;
        group.add(leaf);
      }
      if (!isWinter) {
        const bell = new THREE.Mesh(new THREE.IcosahedronGeometry(0.13, 0), flatMat(0x8867b8));
        bell.position.y = 0.52;
        group.add(bell);
      }
      break;
    }

    case 'lavender': {
      const base = new THREE.Mesh(new THREE.DodecahedronGeometry(0.32, 0), flatMat(0x5c7c66));
      base.position.y = 0.22;
      base.scale.y = 0.7;
      group.add(base);

      if (!isWinter) {
        const spikeMat = flatMat(0x8c6ad4, 0.6);
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2;
          const spike = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.42, 5), spikeMat);
          spike.position.set(Math.cos(a) * 0.2, 0.46, Math.sin(a) * 0.2);
          spike.rotation.z = -Math.cos(a) * 0.2;
          group.add(spike);
        }
      }
      break;
    }

    case 'clover': {
      const mat = flatMat(isWinter ? 0x657d5e : 0x5ba34f);
      for (let i = 0; i < 7; i++) {
        const a = (i / 7) * Math.PI * 2;
        const r = 0.45 + (i % 2) * 0.35;
        const tuft = new THREE.Mesh(new THREE.DodecahedronGeometry(0.24, 0), mat);
        tuft.position.set(Math.cos(a) * r, 0.08, Math.sin(a) * r);
        tuft.scale.y = 0.4;
        group.add(tuft);
        if (!isWinter && i % 2 === 0) {
          const bloom = new THREE.Mesh(new THREE.IcosahedronGeometry(0.06, 0), flatMat(0xf5f5ee));
          bloom.position.set(Math.cos(a) * r, 0.18, Math.sin(a) * r);
          group.add(bloom);
        }
      }
      break;
    }

    case 'wild_garlic': {
      const mat = flatMat(isWinter ? 0x6e7b62 : 0x459449);
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const blade = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.45, 4), mat);
        blade.position.set(Math.cos(a) * 0.24, 0.18, Math.sin(a) * 0.24);
        blade.rotation.z = -Math.cos(a) * 0.45;
        group.add(blade);
      }
      if (season === 'spring') {
        const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.1, 0), flatMat(0xffffff));
        star.position.y = 0.44;
        group.add(star);
      }
      break;
    }

    case 'runner_bean': {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 1.9, 5), flatMat(0x7c5a37));
      pole.position.y = 0.95;
      group.add(pole);
      const vineMat = flatMat(isWinter ? 0x7b785c : 0x4a8e43);
      for (let i = 0; i < 6; i++) {
        const y = 0.3 + i * 0.26;
        const a = i * 1.1;
        const leaf = new THREE.Mesh(new THREE.DodecahedronGeometry(0.14, 0), vineMat);
        leaf.position.set(Math.cos(a) * 0.16, y, Math.sin(a) * 0.16);
        group.add(leaf);
        if (!isWinter && i % 2 === 1) {
          const flower = new THREE.Mesh(new THREE.IcosahedronGeometry(0.07, 0), flatMat(0xe04848));
          flower.position.set(Math.cos(a + 0.5) * 0.2, y + 0.05, Math.sin(a + 0.5) * 0.2);
          group.add(flower);
        }
      }
      break;
    }
  }

  group.scale.setScalar(growthScale);
  return group;
}
