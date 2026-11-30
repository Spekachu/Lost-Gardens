import * as THREE from 'three';
import { EcosystemSim } from './EcosystemSim';
import { ELDERS, TODDLER_QUIPS } from './data/elders';
import { SPECIES_MAP } from './data/species';
import { ForestSenseOverlay } from './ForestSenseOverlay';
import { getProceduralTextures } from './ProceduralTextures';
import {
  createCampfireHearth,
  createCharacterMesh,
  createCreekBoulder,
  createMeadowGrass,
  createPerimeterTree,
  createSpeciesMesh,
  createVillageHut,
  createWoodenBridge,
} from './ProceduralMeshes';
import { EcosystemSnapshot, ForestSenseLens, Season } from './types';

export interface EngineCallbacks {
  onSnapshot: (snapshot: EcosystemSnapshot) => void;
  onInteractElder: (elderId: 'rowan' | 'maren' | 'taro') => void;
  onInteractPlot: (plotId: string) => void;
  onInteractToddlers: () => void;
}

export class WorldEngine {
  public readonly sim = new EcosystemSim();

  private container: HTMLElement;
  private callbacks: EngineCallbacks;
  private scene = new THREE.Scene();
  private camera: THREE.PerspectiveCamera;
  private renderer: THREE.WebGLRenderer;
  private clock = new THREE.Clock();
  private rafId = 0;

  private sunLight!: THREE.DirectionalLight;
  private fillLight!: THREE.DirectionalLight;
  private hemiLight!: THREE.HemisphereLight;
  private groundMesh!: THREE.Mesh;
  private hearthGroup!: THREE.Group;
  private playerMesh!: THREE.Group;
  private toddlerMeshes: THREE.Group[] = [];
  private elderMeshes = new Map<string, THREE.Group>();
  private plotPlantsGroup = new THREE.Group();
  private perimeterGroup = new THREE.Group();
  private meadowGroup = new THREE.Group();
  private particlePoints!: THREE.Points;
  private forestSense = new ForestSenseOverlay();
  private plantPositions = new Map<string, THREE.Vector3>();

  private activeLens: ForestSenseLens = 'off';
  private keys = new Set<string>();
  private moveTarget: THREE.Vector3 | null = null;
  private clickMarker!: THREE.Mesh;
  private raycaster = new THREE.Raycaster();
  private pointer = new THREE.Vector2();
  private cameraDistance = 16.5;

  private lastNearbyKey = '';
  private chatterTimer = 0;
  private disposed = false;

  constructor(container: HTMLElement, callbacks: EngineCallbacks) {
    this.container = container;
    this.callbacks = callbacks;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    this.camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 180);
    this.camera.position.set(0, 13.5, 14.5);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;
    container.appendChild(this.renderer.domElement);

    this.buildLights();
    this.buildEnvironment();
    this.buildVillageAndCharacters();
    this.rebuildPlantsAndPerimeter();
    this.scene.add(this.plotPlantsGroup);
    this.scene.add(this.perimeterGroup);
    this.scene.add(this.meadowGroup);
    this.scene.add(this.forestSense.group);
    this.buildParticles();

    this.applySeasonAtmosphere(this.sim.season);
    this.bindEvents();
    this.emitSnapshot();
    this.loop();
  }

  private buildLights(): void {
    // Rich Kokiri-style sunlit canopy ambience
    this.hemiLight = new THREE.HemisphereLight(0xfff6dc, 0x2f5437, 0.95);
    this.scene.add(this.hemiLight);

    // Primary warm directional sun with crisp soft shadows
    this.sunLight = new THREE.DirectionalLight(0xfff0c8, 1.85);
    this.sunLight.position.set(15, 24, 13);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.width = 2048;
    this.sunLight.shadow.mapSize.height = 2048;
    this.sunLight.shadow.camera.near = 2;
    this.sunLight.shadow.camera.far = 68;
    const d = 22;
    this.sunLight.shadow.camera.left = -d;
    this.sunLight.shadow.camera.right = d;
    this.sunLight.shadow.camera.top = d;
    this.sunLight.shadow.camera.bottom = -d;
    this.sunLight.shadow.bias = -0.0004;
    this.scene.add(this.sunLight);

    // Subtle cool sky rim-light from opposite angle for Nintendo-like depth
    this.fillLight = new THREE.DirectionalLight(0x9dd4f0, 0.45);
    this.fillLight.position.set(-16, 10, -14);
    this.scene.add(this.fillLight);
  }

  private buildEnvironment(): void {
    const tex = getProceduralTextures();

    // Richly textured meadow island with subtle edge skirt
    const groundGeo = new THREE.CylinderGeometry(24.5, 22.5, 1.6, 56);
    const groundMat = new THREE.MeshStandardMaterial({
      map: tex.grassMap,
      bumpMap: tex.grassBump,
      bumpScale: 0.06,
      roughness: 0.92,
      metalness: 0.02,
    });
    this.groundMesh = new THREE.Mesh(groundGeo, groundMat);
    this.groundMesh.position.y = -0.8;
    this.groundMesh.receiveShadow = true;
    this.scene.add(this.groundMesh);

    // Winding shimmering creek with scrolling caustics
    const streamPoints = [
      new THREE.Vector3(-18, 0.025, 9.6),
      new THREE.Vector3(-10, 0.025, 8.9),
      new THREE.Vector3(-3.5, 0.025, 9.5),
      new THREE.Vector3(3.5, 0.025, 9.0),
      new THREE.Vector3(12, 0.025, 10.1),
      new THREE.Vector3(19, 0.025, 9.2),
    ];
    const streamCurve = new THREE.CatmullRomCurve3(streamPoints);
    const streamGeo = new THREE.TubeGeometry(streamCurve, 56, 1.38, 8, false);
    streamGeo.scale(1, 0.07, 1);
    const streamMat = new THREE.MeshStandardMaterial({
      map: tex.waterMap,
      roughness: 0.16,
      metalness: 0.22,
      transparent: true,
      opacity: 0.92,
    });
    const stream = new THREE.Mesh(streamGeo, streamMat);
    stream.receiveShadow = true;
    this.scene.add(stream);

    // Wooden footbridge crossing the creek
    const bridge = createWoodenBridge();
    bridge.position.set(1.2, 0, 9.25);
    bridge.rotation.y = 0.08;
    this.scene.add(bridge);

    // Mossy boulders lining the creek banks
    const boulderCoords: Array<[number, number]> = [
      [-12.2, 7.8],
      [-7.8, 10.4],
      [-3.4, 8.1],
      [4.5, 10.3],
      [8.6, 8.2],
      [12.5, 11.2],
    ];
    boulderCoords.forEach(([bx, bz], i) => {
      const boulder = createCreekBoulder(i + 1);
      boulder.position.set(bx, 0.16, bz);
      this.scene.add(boulder);
    });

    // Sun-warmed dirt clearing around the central hearth + stepping paths
    const pathMat = new THREE.MeshStandardMaterial({
      map: tex.pathMap,
      roughness: 0.95,
    });
    const centerPad = new THREE.Mesh(new THREE.CircleGeometry(4.1, 28), pathMat);
    centerPad.rotation.x = -Math.PI / 2;
    centerPad.position.set(0.3, 0.018, -0.2);
    centerPad.receiveShadow = true;
    this.scene.add(centerPad);

    // Rich textured compost mounds for each GardenPlot
    const soilMat = new THREE.MeshStandardMaterial({
      map: tex.soilMap,
      bumpMap: tex.soilBump,
      bumpScale: 0.08,
      roughness: 0.96,
    });
    const cobbleMat = new THREE.MeshStandardMaterial({
      map: tex.stoneMap,
      bumpMap: tex.stoneBump,
      bumpScale: 0.06,
      roughness: 0.9,
    });

    for (const plot of this.sim.plots) {
      const mound = new THREE.Mesh(
        new THREE.CylinderGeometry(plot.radius, plot.radius + 0.3, 0.15, 24),
        soilMat
      );
      mound.position.set(plot.x, 0.04, plot.z);
      mound.receiveShadow = true;
      mound.userData = { plotId: plot.id };
      this.scene.add(mound);

      // Ring of small mossy border stones around each garden bed
      const stoneCount = 16;
      for (let i = 0; i < stoneCount; i++) {
        const a = (i / stoneCount) * Math.PI * 2;
        const st = new THREE.Mesh(new THREE.DodecahedronGeometry(0.18, 1), cobbleMat);
        st.position.set(
          plot.x + Math.cos(a) * (plot.radius + 0.16),
          0.07,
          plot.z + Math.sin(a) * (plot.radius + 0.16)
        );
        st.scale.set(1.2, 0.55, 0.9);
        st.rotation.y = a;
        st.receiveShadow = true;
        this.scene.add(st);
      }
    }

    // Click-to-move destination ring
    this.clickMarker = new THREE.Mesh(
      new THREE.RingGeometry(0.24, 0.38, 24),
      new THREE.MeshBasicMaterial({
        color: 0xffe484,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.9,
      })
    );
    this.clickMarker.rotation.x = -Math.PI / 2;
    this.clickMarker.position.y = 0.07;
    this.clickMarker.visible = false;
    this.scene.add(this.clickMarker);
  }

  private buildVillageAndCharacters(): void {
    // Cozy Kokiri-style cottages around the clearing
    const hutPositions: Array<[number, number, number]> = [
      [-2.4, -6.0, 0.42],
      [4.2, -6.4, -0.52],
      [9.6, 0.8, -1.55],
    ];
    for (const [x, z, rot] of hutPositions) {
      const hut = createVillageHut();
      hut.position.set(x, 0, z);
      hut.rotation.y = rot;
      this.scene.add(hut);
    }

    // Central village campfire hearth
    this.hearthGroup = createCampfireHearth();
    this.hearthGroup.position.set(0.5, 0, -0.5);
    this.scene.add(this.hearthGroup);

    // Playable child character (Kokiri-inspired young wanderer)
    this.playerMesh = createCharacterMesh({
      scale: 0.86,
      tunicColor: 0x2e8544,
      isChild: true,
    });
    this.playerMesh.position.set(0, 0, 2.3);
    this.scene.add(this.playerMesh);

    // Three Mentor Elders
    for (const elder of ELDERS) {
      const mesh = createCharacterMesh({
        scale: 1.04,
        tunicColor: elder.cloakColor,
        hatColor: elder.hatColor,
        hasStaff: true,
      });
      mesh.position.set(elder.x, 0, elder.z);
      mesh.lookAt(0, 0, 0);
      mesh.userData = { elderId: elder.id };
      this.elderMeshes.set(elder.id, mesh);
      this.scene.add(mesh);
    }

    // Two curious toddlers (Pip & Milo) by the hearth
    const toddlerSpecs = [
      { x: 2.1, z: 1.3, color: 0xd98a3c },
      { x: 2.85, z: 0.6, color: 0xc25b6e },
    ];
    for (const t of toddlerSpecs) {
      const mesh = createCharacterMesh({
        scale: 0.58,
        tunicColor: t.color,
      });
      mesh.position.set(t.x, 0, t.z);
      mesh.userData = { isToddler: true };
      this.toddlerMeshes.push(mesh);
      this.scene.add(mesh);
    }
  }

  private buildParticles(): void {
    const count = 120;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 32;
      positions[i * 3 + 1] = 0.5 + Math.random() * 4.8;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 32;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
      color: 0xfff3b0,
      size: 0.16,
      transparent: true,
      opacity: 0.78,
    });
    this.particlePoints = new THREE.Points(geo, mat);
    this.scene.add(this.particlePoints);
  }

  public rebuildPlantsAndPerimeter(): void {
    this.disposeGroup(this.plotPlantsGroup);
    this.disposeGroup(this.perimeterGroup);
    this.disposeGroup(this.meadowGroup);
    this.plantPositions.clear();

    // Lush Kokiri-style forest perimeter
    for (let i = 0; i < 32; i++) {
      const angle = (i / 32) * Math.PI * 2;
      const dist = 16.4 + (i % 3) * 1.85;
      const tree = createPerimeterTree(i, this.sim.season);
      tree.position.set(Math.cos(angle) * dist, 0, Math.sin(angle) * dist);
      tree.rotation.y = i * 0.7;
      this.perimeterGroup.add(tree);
    }

    // Instanced swaying meadow grass & wildflowers
    const meadow = createMeadowGrass(this.sim.plots, this.sim.season);
    this.meadowGroup.add(meadow);

    // Plant instances inside each GardenPlot arranged neatly by layer
    for (const plot of this.sim.plots) {
      const ripeIds = new Set(this.sim.getRipePlants(plot.id).map((p) => p.uid));
      const nonCanopy = plot.plants.filter((p) => {
        const l = SPECIES_MAP[p.speciesId].layer;
        return l !== 'canopy' && l !== 'subcanopy';
      });

      let ringIndex = 0;
      for (const plant of plot.plants) {
        const spec = SPECIES_MAP[plant.speciesId];
        const mesh = createSpeciesMesh(
          plant.speciesId,
          this.sim.season,
          plant.ageSeasons,
          ripeIds.has(plant.uid)
        );

        let px = plot.x;
        let pz = plot.z;
        if (spec.layer === 'canopy') {
          px = plot.x;
          pz = plot.z;
        } else if (spec.layer === 'subcanopy') {
          px = plot.x + 0.55;
          pz = plot.z - 0.45;
        } else {
          const angle = (ringIndex / Math.max(1, nonCanopy.length)) * Math.PI * 2 + 0.5;
          const r = spec.layer === 'groundcover' ? 1.0 : 1.48;
          px = plot.x + Math.cos(angle) * r;
          pz = plot.z + Math.sin(angle) * r;
          ringIndex++;
        }

        mesh.position.set(px, 0.09, pz);
        mesh.userData = { swaySeed: px * 0.7 + pz * 0.4 };
        this.plotPlantsGroup.add(mesh);
        this.plantPositions.set(`${plot.id}:${plant.speciesId}`, new THREE.Vector3(px, 0.12, pz));
      }
    }

    this.forestSense.rebuild(
      this.activeLens,
      this.sim.plots,
      this.sim.synergies,
      this.plantPositions
    );
  }

  private applySeasonAtmosphere(season: Season): void {
    const configs: Record<
      Season,
      { sky: number; groundTint: number; sun: number; sunIntensity: number; particle: number }
    > = {
      spring: { sky: 0xbfe3cf, groundTint: 0xffffff, sun: 0xfff3cf, sunIntensity: 1.8, particle: 0xfff3b0 },
      summer: { sky: 0xa6d8ea, groundTint: 0xf0fae8, sun: 0xffefc0, sunIntensity: 1.95, particle: 0xffe066 },
      autumn: { sky: 0xe6c396, groundTint: 0xdec88a, sun: 0xffc682, sunIntensity: 1.6, particle: 0xf4a261 },
      winter: { sky: 0xcbdbe8, groundTint: 0xd9e8e3, sun: 0xe3f0ff, sunIntensity: 1.3, particle: 0xffffff },
    };

    const cfg = configs[season];
    this.scene.background = new THREE.Color(cfg.sky);
    this.scene.fog = new THREE.FogExp2(cfg.sky, 0.0155);
    (this.groundMesh.material as THREE.MeshStandardMaterial).color.setHex(cfg.groundTint);
    this.sunLight.color.setHex(cfg.sun);
    this.sunLight.intensity = cfg.sunIntensity;
    if (this.particlePoints) {
      (this.particlePoints.material as THREE.PointsMaterial).color.setHex(cfg.particle);
    }
  }

  public setForestSense(lens: ForestSenseLens): void {
    this.activeLens = lens;
    this.forestSense.rebuild(
      this.activeLens,
      this.sim.plots,
      this.sim.synergies,
      this.plantPositions
    );
  }

  public plantInPlot(plotId: string, speciesId: string): { ok: boolean; message: string } {
    const result = this.sim.plantSpecies(plotId, speciesId);
    if (result.ok) {
      this.rebuildPlantsAndPerimeter();
      this.emitSnapshot();
    }
    return result;
  }

  public foragePlot(plotId: string): { ok: boolean; gathered: number; message: string } {
    const result = this.sim.foragePlot(plotId);
    if (result.ok) {
      this.rebuildPlantsAndPerimeter();
      this.emitSnapshot();
    }
    return result;
  }

  public advanceSeason(): void {
    this.sim.advanceSeason();
    this.applySeasonAtmosphere(this.sim.season);
    this.rebuildPlantsAndPerimeter();
    this.emitSnapshot();
  }

  public setToddlerWalk(active: boolean): void {
    this.sim.toddlerWalkActive = active;
    if (active) {
      this.sim.quests.toddlerWalkCount += 1;
      this.sim.toddlerChatter = 'Pip & Milo: "Yay! Lead the way into the forest!"';
      this.sim.toastMessage = 'Pip & Milo are following you! Walk near plants to teach them.';
    } else {
      this.sim.toddlerChatter = null;
      this.sim.toastMessage = 'Pip & Milo headed back to play by the village hearth.';
    }
    this.emitSnapshot();
  }

  public triggerNearbyInteraction(): void {
    const nearby = this.findNearbyTarget();
    if (!nearby) return;
    if (nearby.type === 'elder') {
      this.callbacks.onInteractElder(nearby.id as 'rowan' | 'maren' | 'taro');
    } else if (nearby.type === 'plot') {
      this.callbacks.onInteractPlot(nearby.id);
    } else if (nearby.type === 'toddler') {
      this.callbacks.onInteractToddlers();
    }
  }

  private findNearbyTarget(): EcosystemSnapshot['nearbyTarget'] {
    const pos = this.playerMesh.position;

    for (const elder of ELDERS) {
      if (Math.hypot(pos.x - elder.x, pos.z - elder.z) < 2.6) {
        return { type: 'elder', id: elder.id, label: `Talk to ${elder.name}` };
      }
    }

    for (const t of this.toddlerMeshes) {
      if (Math.hypot(pos.x - t.position.x, pos.z - t.position.z) < 2.3) {
        return {
          type: 'toddler',
          id: 'toddlers',
          label: this.sim.toddlerWalkActive ? 'Chat with Pip & Milo' : 'Invite Pip & Milo on a Walk',
        };
      }
    }

    for (const plot of this.sim.plots) {
      if (Math.hypot(pos.x - plot.x, pos.z - plot.z) < plot.radius + 1.4) {
        return { type: 'plot', id: plot.id, label: `Tend ${plot.label}` };
      }
    }

    return null;
  }

  private emitSnapshot(): void {
    this.callbacks.onSnapshot(this.sim.getSnapshot(this.findNearbyTarget()));
  }

  private onKeyDown = (e: KeyboardEvent): void => {
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
    const key = e.key.toLowerCase();
    if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(key)) {
      this.keys.add(key);
      this.moveTarget = null;
      this.clickMarker.visible = false;
    } else if (key === 'e' || key === ' ') {
      e.preventDefault();
      this.triggerNearbyInteraction();
    }
  };

  private onKeyUp = (e: KeyboardEvent): void => {
    this.keys.delete(e.key.toLowerCase());
  };

  private onPointerDown = (e: PointerEvent): void => {
    if (e.button !== 0) return;
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

    this.raycaster.setFromCamera(this.pointer, this.camera);

    const elderHits = this.raycaster.intersectObjects(Array.from(this.elderMeshes.values()), true);
    if (elderHits.length > 0) {
      let obj: THREE.Object3D | null = elderHits[0].object;
      while (obj && !obj.userData['elderId']) obj = obj.parent;
      if (obj?.userData['elderId']) {
        this.callbacks.onInteractElder(obj.userData['elderId']);
        return;
      }
    }

    const toddlerHits = this.raycaster.intersectObjects(this.toddlerMeshes, true);
    if (toddlerHits.length > 0) {
      this.callbacks.onInteractToddlers();
      return;
    }

    const groundHits = this.raycaster.intersectObject(this.groundMesh);
    if (groundHits.length > 0) {
      const pt = groundHits[0].point;
      if (Math.hypot(pt.x, pt.z) < 15.5) {
        this.moveTarget = new THREE.Vector3(pt.x, 0, pt.z);
        this.clickMarker.position.set(pt.x, 0.07, pt.z);
        this.clickMarker.visible = true;

        for (const plot of this.sim.plots) {
          if (Math.hypot(pt.x - plot.x, pt.z - plot.z) < plot.radius + 0.4) {
            if (
              Math.hypot(this.playerMesh.position.x - plot.x, this.playerMesh.position.z - plot.z) <
              plot.radius + 2.2
            ) {
              this.callbacks.onInteractPlot(plot.id);
            }
          }
        }
      }
    }
  };

  private onWheel = (e: WheelEvent): void => {
    this.cameraDistance = Math.max(9.5, Math.min(25, this.cameraDistance + e.deltaY * 0.01));
  };

  private onResize = (): void => {
    if (!this.container) return;
    const width = this.container.clientWidth || window.innerWidth;
    const height = this.container.clientHeight || window.innerHeight;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  };

  private bindEvents(): void {
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);
    window.addEventListener('resize', this.onResize);
    this.renderer.domElement.addEventListener('pointerdown', this.onPointerDown);
    this.renderer.domElement.addEventListener('wheel', this.onWheel, { passive: true });
  }

  private loop = (): void => {
    if (this.disposed) return;
    this.rafId = requestAnimationFrame(this.loop);

    const dt = Math.min(0.05, this.clock.getDelta());
    const elapsed = this.clock.elapsedTime;

    this.updatePlayer(dt, elapsed);
    this.updateToddlers(dt, elapsed);
    this.animateWorld(dt, elapsed);

    const targetCamPos = new THREE.Vector3(
      this.playerMesh.position.x,
      this.cameraDistance * 0.76,
      this.playerMesh.position.z + this.cameraDistance * 0.85
    );
    this.camera.position.lerp(targetCamPos, 1 - Math.exp(-5 * dt));
    this.camera.lookAt(this.playerMesh.position.x, 0.55, this.playerMesh.position.z - 0.5);

    this.renderer.render(this.scene, this.camera);
  };

  private animateCharacterWalk(char: THREE.Group, isMoving: boolean, elapsed: number, phase = 0): void {
    const leftArm = char.getObjectByName('arm_left');
    const rightArm = char.getObjectByName('arm_right');
    if (isMoving) {
      const swing = Math.sin(elapsed * 12 + phase) * 0.55;
      if (leftArm) leftArm.rotation.x = swing;
      if (rightArm) rightArm.rotation.x = -swing;
      char.position.y = Math.abs(Math.sin(elapsed * 12 + phase)) * 0.13;
    } else {
      if (leftArm) leftArm.rotation.x = THREE.MathUtils.lerp(leftArm.rotation.x, 0, 0.2);
      if (rightArm) rightArm.rotation.x = THREE.MathUtils.lerp(rightArm.rotation.x, 0, 0.2);
      char.position.y = THREE.MathUtils.lerp(char.position.y, 0, 0.2);
    }
  }

  private updatePlayer(dt: number, elapsed: number): void {
    const speed = 6.2;
    let dx = 0;
    let dz = 0;

    if (this.keys.has('w') || this.keys.has('arrowup')) dz -= 1;
    if (this.keys.has('s') || this.keys.has('arrowdown')) dz += 1;
    if (this.keys.has('a') || this.keys.has('arrowleft')) dx -= 1;
    if (this.keys.has('d') || this.keys.has('arrowright')) dx += 1;

    if (dx !== 0 || dz !== 0) {
      const len = Math.hypot(dx, dz);
      dx /= len;
      dz /= len;
    } else if (this.moveTarget) {
      const toX = this.moveTarget.x - this.playerMesh.position.x;
      const toZ = this.moveTarget.z - this.playerMesh.position.z;
      const dist = Math.hypot(toX, toZ);
      if (dist < 0.25) {
        this.moveTarget = null;
        this.clickMarker.visible = false;
      } else {
        dx = toX / dist;
        dz = toZ / dist;
      }
    }

    const isMoving = dx !== 0 || dz !== 0;
    if (isMoving) {
      const nextX = this.playerMesh.position.x + dx * speed * dt;
      const nextZ = this.playerMesh.position.z + dz * speed * dt;
      if (Math.hypot(nextX, nextZ) < 15.2) {
        this.playerMesh.position.x = nextX;
        this.playerMesh.position.z = nextZ;
      }
      this.playerMesh.rotation.y = Math.atan2(dx, dz);
    }
    this.animateCharacterWalk(this.playerMesh, isMoving, elapsed);

    const nearby = this.findNearbyTarget();
    const key = nearby ? `${nearby.type}:${nearby.id}:${nearby.label}` : '';
    if (key !== this.lastNearbyKey) {
      this.lastNearbyKey = key;
      this.emitSnapshot();
    }
  }

  private updateToddlers(dt: number, elapsed: number): void {
    const homeSpots = [
      new THREE.Vector3(2.1, 0, 1.3),
      new THREE.Vector3(2.85, 0, 0.6),
    ];

    this.toddlerMeshes.forEach((toddler, idx) => {
      const target = this.sim.toddlerWalkActive
        ? idx === 0
          ? this.playerMesh.position
          : this.toddlerMeshes[0].position
        : homeSpots[idx];

      const stopDist = this.sim.toddlerWalkActive ? 1.35 : 0.2;
      const toX = target.x - toddler.position.x;
      const toZ = target.z - toddler.position.z;
      const dist = Math.hypot(toX, toZ);

      const isMoving = dist > stopDist;
      if (isMoving) {
        const speed = 4.6;
        toddler.position.x += (toX / dist) * speed * dt;
        toddler.position.z += (toZ / dist) * speed * dt;
        toddler.rotation.y = Math.atan2(toX, toZ);
      }
      this.animateCharacterWalk(toddler, isMoving, elapsed, idx * 1.4);
    });

    if (this.sim.toddlerWalkActive) {
      this.chatterTimer += dt;
      if (this.chatterTimer > 6.5) {
        this.chatterTimer = 0;
        const nearby = this.findNearbyTarget();
        if (nearby?.type === 'plot') {
          const plot = this.sim.plots.find((p) => p.id === nearby.id);
          if (plot && plot.plants.length > 0) {
            const sample = SPECIES_MAP[plot.plants[plot.plants.length - 1].speciesId];
            this.sim.toddlerChatter = `Pip: "${sample.toddlerQuestion}" — You: "${sample.toddlerAnswer}"`;
            this.emitSnapshot();
            return;
          }
        }
        const quip = TODDLER_QUIPS[Math.floor(Math.random() * TODDLER_QUIPS.length)];
        this.sim.toddlerChatter = quip;
        this.emitSnapshot();
      }
    }
  }

  private animateWorld(dt: number, elapsed: number): void {
    // Scroll water caustics gently downstream
    const tex = getProceduralTextures();
    tex.waterMap.offset.x -= dt * 0.22;

    // Gentle campfire flame flicker
    const flame = this.hearthGroup?.getObjectByName('hearth_flame');
    if (flame) {
      flame.scale.y = 0.92 + Math.sin(elapsed * 11) * 0.14;
      flame.scale.x = 0.95 + Math.cos(elapsed * 9) * 0.08;
    }
    const hearthLight = this.hearthGroup?.getObjectByName('hearth_light') as THREE.PointLight | undefined;
    if (hearthLight) {
      hearthLight.intensity = 3.0 + Math.sin(elapsed * 10) * 0.4;
    }

    // Gentle breeze sway on garden plants
    for (const child of this.plotPlantsGroup.children) {
      const seed = (child.userData['swaySeed'] as number) || 0;
      child.rotation.z = Math.sin(elapsed * 1.4 + seed) * 0.025;
    }

    // Floating sunlit pollen / fireflies
    if (this.particlePoints) {
      this.particlePoints.rotation.y = elapsed * 0.022;
      this.particlePoints.position.y = Math.sin(elapsed * 0.7) * 0.25;
    }

    this.forestSense.animate(elapsed);
  }

  private disposeGroup(group: THREE.Group): void {
    while (group.children.length > 0) {
      const child = group.children[0];
      group.remove(child);
      child.traverse((obj) => {
        if ((obj as THREE.Mesh).geometry) (obj as THREE.Mesh).geometry.dispose();
        const mat = (obj as THREE.Mesh).material;
        if (mat) {
          if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
          else mat.dispose();
        }
      });
    }
  }

  public dispose(): void {
    this.disposed = true;
    cancelAnimationFrame(this.rafId);
    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('keyup', this.onKeyUp);
    window.removeEventListener('resize', this.onResize);
    this.renderer.domElement.removeEventListener('pointerdown', this.onPointerDown);
    this.renderer.domElement.removeEventListener('wheel', this.onWheel);
    this.renderer.dispose();
    if (this.renderer.domElement.parentElement === this.container) {
      this.container.removeChild(this.renderer.domElement);
    }
  }
}
