import * as THREE from 'three';
import { EcosystemSim } from './EcosystemSim';
import { ELDERS, TODDLER_QUIPS } from './data/elders';
import { SPECIES_MAP } from './data/species';
import { ForestSenseOverlay } from './ForestSenseOverlay';
import {
  createCampfireHearth,
  createCharacterMesh,
  createPerimeterTree,
  createSpeciesMesh,
  createVillageHut,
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
  private hemiLight!: THREE.HemisphereLight;
  private groundMesh!: THREE.Mesh;
  private playerMesh!: THREE.Group;
  private toddlerMeshes: THREE.Group[] = [];
  private elderMeshes = new Map<string, THREE.Group>();
  private plotPlantsGroup = new THREE.Group();
  private perimeterGroup = new THREE.Group();
  private particlePoints!: THREE.Points;
  private forestSense = new ForestSenseOverlay();
  private plantPositions = new Map<string, THREE.Vector3>();

  private activeLens: ForestSenseLens = 'off';
  private keys = new Set<string>();
  private moveTarget: THREE.Vector3 | null = null;
  private clickMarker!: THREE.Mesh;
  private raycaster = new THREE.Raycaster();
  private pointer = new THREE.Vector2();
  private cameraDistance = 17;

  private lastNearbyKey = '';
  private chatterTimer = 0;
  private disposed = false;

  constructor(container: HTMLElement, callbacks: EngineCallbacks) {
    this.container = container;
    this.callbacks = callbacks;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    this.camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 160);
    this.camera.position.set(0, 14, 15);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    container.appendChild(this.renderer.domElement);

    this.buildLights();
    this.buildEnvironment();
    this.buildVillageAndCharacters();
    this.rebuildPlantsAndPerimeter();
    this.scene.add(this.plotPlantsGroup);
    this.scene.add(this.perimeterGroup);
    this.scene.add(this.forestSense.group);
    this.buildParticles();

    this.applySeasonAtmosphere(this.sim.season);
    this.bindEvents();
    this.emitSnapshot();
    this.loop();
  }

  private buildLights(): void {
    this.hemiLight = new THREE.HemisphereLight(0xfef9e7, 0x3b593f, 0.9);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight(0xfff1d0, 1.55);
    this.sunLight.position.set(16, 24, 12);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.width = 2048;
    this.sunLight.shadow.mapSize.height = 2048;
    this.sunLight.shadow.camera.near = 2;
    this.sunLight.shadow.camera.far = 65;
    const d = 22;
    this.sunLight.shadow.camera.left = -d;
    this.sunLight.shadow.camera.right = d;
    this.sunLight.shadow.camera.top = d;
    this.sunLight.shadow.camera.bottom = -d;
    this.sunLight.shadow.bias = -0.0005;
    this.scene.add(this.sunLight);
  }

  private buildEnvironment(): void {
    // Main meadow island
    const groundGeo = new THREE.CylinderGeometry(24, 22, 1.4, 48);
    const groundMat = new THREE.MeshStandardMaterial({
      color: 0x6f9e59,
      roughness: 0.95,
      flatShading: true,
    });
    this.groundMesh = new THREE.Mesh(groundGeo, groundMat);
    this.groundMesh.position.y = -0.7;
    this.groundMesh.receiveShadow = true;
    this.scene.add(this.groundMesh);

    // Winding creek along southern edge
    const streamPoints = [
      new THREE.Vector3(-18, 0.03, 9.5),
      new THREE.Vector3(-10, 0.03, 8.8),
      new THREE.Vector3(-3.5, 0.03, 9.6),
      new THREE.Vector3(3.5, 0.03, 8.9),
      new THREE.Vector3(12, 0.03, 10.2),
      new THREE.Vector3(19, 0.03, 9.2),
    ];
    const streamCurve = new THREE.CatmullRomCurve3(streamPoints);
    const streamGeo = new THREE.TubeGeometry(streamCurve, 44, 1.25, 6, false);
    streamGeo.scale(1, 0.08, 1);
    const streamMat = new THREE.MeshStandardMaterial({
      color: 0x4ca6c8,
      roughness: 0.25,
      metalness: 0.15,
      flatShading: true,
    });
    const stream = new THREE.Mesh(streamGeo, streamMat);
    stream.receiveShadow = true;
    this.scene.add(stream);

    // Soft dirt paths connecting hearth to garden plots
    const pathMat = new THREE.MeshStandardMaterial({
      color: 0xbba47e,
      roughness: 0.95,
    });
    const centerPad = new THREE.Mesh(new THREE.CircleGeometry(3.8, 24), pathMat);
    centerPad.rotation.x = -Math.PI / 2;
    centerPad.position.set(0, 0.02, 0);
    centerPad.receiveShadow = true;
    this.scene.add(centerPad);

    // Soil mounds for each GardenPlot
    for (const plot of this.sim.plots) {
      const mound = new THREE.Mesh(
        new THREE.CylinderGeometry(plot.radius, plot.radius + 0.25, 0.14, 18),
        new THREE.MeshStandardMaterial({
          color: 0x6b533b,
          roughness: 0.98,
          flatShading: true,
        })
      );
      mound.position.set(plot.x, 0.04, plot.z);
      mound.receiveShadow = true;
      mound.userData = { plotId: plot.id };
      this.scene.add(mound);

      // Subtle stone border ring
      const border = new THREE.Mesh(
        new THREE.RingGeometry(plot.radius + 0.12, plot.radius + 0.26, 24),
        new THREE.MeshBasicMaterial({
          color: 0xd9cfb8,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.45,
        })
      );
      border.rotation.x = -Math.PI / 2;
      border.position.set(plot.x, 0.03, plot.z);
      this.scene.add(border);
    }

    // Click-to-move destination ring
    this.clickMarker = new THREE.Mesh(
      new THREE.RingGeometry(0.25, 0.38, 18),
      new THREE.MeshBasicMaterial({
        color: 0xffe484,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.85,
      })
    );
    this.clickMarker.rotation.x = -Math.PI / 2;
    this.clickMarker.position.y = 0.06;
    this.clickMarker.visible = false;
    this.scene.add(this.clickMarker);
  }

  private buildVillageAndCharacters(): void {
    // Cozy village huts around the clearing
    const hutPositions: Array<[number, number, number]> = [
      [-2.2, -5.8, 0.4],
      [3.8, -6.2, -0.5],
      [9.4, 0.8, -1.6],
    ];
    for (const [x, z, rot] of hutPositions) {
      const hut = createVillageHut();
      hut.position.set(x, 0, z);
      hut.rotation.y = rot;
      this.scene.add(hut);
    }

    // Central village campfire hearth
    const hearth = createCampfireHearth();
    hearth.position.set(0.5, 0, -0.5);
    this.scene.add(hearth);

    // Playable child character (Link-inspired young wanderer)
    this.playerMesh = createCharacterMesh({
      scale: 0.85,
      tunicColor: 0x3a8d54,
      isChild: true,
    });
    this.playerMesh.position.set(0, 0, 2.2);
    this.scene.add(this.playerMesh);

    // Three Mentor Elders
    for (const elder of ELDERS) {
      const mesh = createCharacterMesh({
        scale: 1.05,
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
      { x: 2.1, z: 1.2, color: 0xd98a3c },
      { x: 2.8, z: 0.5, color: 0xc25b6e },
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
    const count = 90;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 30;
      positions[i * 3 + 1] = 0.6 + Math.random() * 4.5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 30;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
      color: 0xfff3b0,
      size: 0.16,
      transparent: true,
      opacity: 0.72,
    });
    this.particlePoints = new THREE.Points(geo, mat);
    this.scene.add(this.particlePoints);
  }

  public rebuildPlantsAndPerimeter(): void {
    this.disposeGroup(this.plotPlantsGroup);
    this.disposeGroup(this.perimeterGroup);
    this.plantPositions.clear();

    // Surrounding natural forest rim
    for (let i = 0; i < 28; i++) {
      const angle = (i / 28) * Math.PI * 2;
      const dist = 16.5 + (i % 3) * 1.9;
      const tree = createPerimeterTree(i, this.sim.season);
      tree.position.set(Math.cos(angle) * dist, 0, Math.sin(angle) * dist);
      tree.rotation.y = i * 0.7;
      this.perimeterGroup.add(tree);
    }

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
          const r = spec.layer === 'groundcover' ? 1.0 : 1.45;
          px = plot.x + Math.cos(angle) * r;
          pz = plot.z + Math.sin(angle) * r;
          ringIndex++;
        }

        mesh.position.set(px, 0.08, pz);
        mesh.userData = { swaySeed: px * 0.7 + pz * 0.4 };
        this.plotPlantsGroup.add(mesh);
        this.plantPositions.set(`${plot.id}:${plant.speciesId}`, new THREE.Vector3(px, 0.1, pz));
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
      { sky: number; ground: number; sun: number; sunIntensity: number; particle: number }
    > = {
      spring: { sky: 0xbfe3d0, ground: 0x6fa159, sun: 0xfff5d6, sunIntensity: 1.55, particle: 0xfff3b0 },
      summer: { sky: 0xaad8e6, ground: 0x5c8f49, sun: 0xfff0c2, sunIntensity: 1.75, particle: 0xffe066 },
      autumn: { sky: 0xe6c79c, ground: 0x8b8848, sun: 0xffc98b, sunIntensity: 1.4, particle: 0xf4a261 },
      winter: { sky: 0xcbd9e6, ground: 0xb7c9c2, sun: 0xe3f0ff, sunIntensity: 1.15, particle: 0xffffff },
    };

    const cfg = configs[season];
    this.scene.background = new THREE.Color(cfg.sky);
    this.scene.fog = new THREE.FogExp2(cfg.sky, 0.017);
    (this.groundMesh.material as THREE.MeshStandardMaterial).color.setHex(cfg.ground);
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

    // Check if user clicked an Elder directly
    const elderHits = this.raycaster.intersectObjects(Array.from(this.elderMeshes.values()), true);
    if (elderHits.length > 0) {
      let obj: THREE.Object3D | null = elderHits[0].object;
      while (obj && !obj.userData['elderId']) obj = obj.parent;
      if (obj?.userData['elderId']) {
        this.callbacks.onInteractElder(obj.userData['elderId']);
        return;
      }
    }

    // Check if user clicked Toddlers directly
    const toddlerHits = this.raycaster.intersectObjects(this.toddlerMeshes, true);
    if (toddlerHits.length > 0) {
      this.callbacks.onInteractToddlers();
      return;
    }

    // Otherwise raycast against the ground plane to walk there
    const groundHits = this.raycaster.intersectObject(this.groundMesh);
    if (groundHits.length > 0) {
      const pt = groundHits[0].point;
      const distFromCenter = Math.hypot(pt.x, pt.z);
      if (distFromCenter < 15.5) {
        this.moveTarget = new THREE.Vector3(pt.x, 0, pt.z);
        this.clickMarker.position.set(pt.x, 0.06, pt.z);
        this.clickMarker.visible = true;

        // If they clicked right inside a garden plot, open it once close enough or immediately if already close
        for (const plot of this.sim.plots) {
          if (Math.hypot(pt.x - plot.x, pt.z - plot.z) < plot.radius + 0.4) {
            if (Math.hypot(this.playerMesh.position.x - plot.x, this.playerMesh.position.z - plot.z) < plot.radius + 2.2) {
              this.callbacks.onInteractPlot(plot.id);
            }
          }
        }
      }
    }
  };

  private onWheel = (e: WheelEvent): void => {
    this.cameraDistance = Math.max(10, Math.min(26, this.cameraDistance + e.deltaY * 0.01));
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
    this.animateWorld(elapsed);

    // Smooth camera follow
    const targetCamPos = new THREE.Vector3(
      this.playerMesh.position.x,
      this.cameraDistance * 0.78,
      this.playerMesh.position.z + this.cameraDistance * 0.85
    );
    this.camera.position.lerp(targetCamPos, 1 - Math.exp(-5 * dt));
    this.camera.lookAt(
      this.playerMesh.position.x,
      0.5,
      this.playerMesh.position.z - 0.5
    );

    this.renderer.render(this.scene, this.camera);
  };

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

    if (dx !== 0 || dz !== 0) {
      const nextX = this.playerMesh.position.x + dx * speed * dt;
      const nextZ = this.playerMesh.position.z + dz * speed * dt;
      if (Math.hypot(nextX, nextZ) < 15.2) {
        this.playerMesh.position.x = nextX;
        this.playerMesh.position.z = nextZ;
      }
      this.playerMesh.rotation.y = Math.atan2(dx, dz);
      // Cheerful walking bounce
      this.playerMesh.position.y = Math.abs(Math.sin(elapsed * 12)) * 0.14;
    } else {
      this.playerMesh.position.y = THREE.MathUtils.lerp(this.playerMesh.position.y, 0, 0.2);
    }

    const nearby = this.findNearbyTarget();
    const key = nearby ? `${nearby.type}:${nearby.id}:${nearby.label}` : '';
    if (key !== this.lastNearbyKey) {
      this.lastNearbyKey = key;
      this.emitSnapshot();
    }
  }

  private updateToddlers(dt: number, elapsed: number): void {
    const homeSpots = [
      new THREE.Vector3(2.1, 0, 1.2),
      new THREE.Vector3(2.8, 0, 0.5),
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

      if (dist > stopDist) {
        const speed = 4.6;
        toddler.position.x += (toX / dist) * speed * dt;
        toddler.position.z += (toZ / dist) * speed * dt;
        toddler.rotation.y = Math.atan2(toX, toZ);
        toddler.position.y = Math.abs(Math.sin(elapsed * 14 + idx)) * 0.12;
      } else {
        toddler.position.y = 0;
      }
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

  private animateWorld(elapsed: number): void {
    // Gentle breeze sway on plants
    for (const child of this.plotPlantsGroup.children) {
      const seed = (child.userData['swaySeed'] as number) || 0;
      child.rotation.z = Math.sin(elapsed * 1.4 + seed) * 0.03;
    }

    // Floating pollen / fireflies
    if (this.particlePoints) {
      this.particlePoints.rotation.y = elapsed * 0.025;
      this.particlePoints.position.y = Math.sin(elapsed * 0.7) * 0.25;
    }

    // Forest Sense pulse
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
