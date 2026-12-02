import * as THREE from 'three';
import { EcosystemSim } from './EcosystemSim';
import { ELDERS, TODDLER_QUIPS } from './data/elders';
import { SPECIES_MAP } from './data/species';
import { ForestSenseOverlay } from './ForestSenseOverlay';
import { getProceduralTextures } from './ProceduralTextures';
import { createCreekBoulder, createWoodenBridge } from './ProceduralMeshes';
import { EcosystemSnapshot, ForestSenseLens, Season } from './types';

export interface EngineCallbacks {
  onSnapshot: (snapshot: EcosystemSnapshot) => void;
  onInteractElder: (elderId: 'rowan' | 'maren' | 'taro') => void;
  onInteractPlot: (plotId: string) => void;
  onInteractToddlers: () => void;
}

interface CutoutCard {
  card: THREE.Mesh;
  cardMat: THREE.MeshBasicMaterial;
  worldGroup: THREE.Group;
  height: number;
  facing: number; // +1 or -1 for Paper-Mario horizontal flip
  targetFacing: number;
  baseScaleY: number;
  baseCardY: number;
  lockFacing: boolean;
  canTurnAside: boolean;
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
  private hearthLight!: THREE.PointLight;
  private playerMesh!: THREE.Group;
  private playerCutout!: CutoutCard;
  private toddlerMeshes: THREE.Group[] = [];
  private toddlerCutouts: CutoutCard[] = [];
  private elderMeshes = new Map<string, THREE.Group>();
  private elderBadges = new Map<string, { sprite: THREE.Sprite; isDone: boolean }>();
  private plotMeshes: THREE.Mesh[] = [];
  private plotPlantsGroup = new THREE.Group();
  private perimeterGroup = new THREE.Group();
  private staticCutouts: CutoutCard[] = [];
  private dynamicCutouts: CutoutCard[] = [];
  private particlePoints!: THREE.Points;
  private forestSense = new ForestSenseOverlay();
  private plantPositions = new Map<string, THREE.Vector3>();

  private textureLoader = new THREE.TextureLoader();
  private textureCache = new Map<string, THREE.Texture>();

  private activeLens: ForestSenseLens = 'off';
  private keys = new Set<string>();
  private moveTarget: THREE.Vector3 | null = null;
  private pendingInteraction:
    | { type: 'elder'; id: 'rowan' | 'maren' | 'taro' }
    | { type: 'plot'; id: string }
    | { type: 'toddler' }
    | null = null;
  private clickMarker!: THREE.Mesh;
  private raycaster = new THREE.Raycaster();
  private pointer = new THREE.Vector2();
  private tmpVec = new THREE.Vector3();
  // Intimate miniature-diorama camera distance (zoomable 6.2 .. 18.0)
  private cameraDistance = 9.8;

  private lastNearbyKey = '';
  private chatterTimer = 0;
  private disposed = false;

  constructor(container: HTMLElement, callbacks: EngineCallbacks) {
    this.container = container;
    this.callbacks = callbacks;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    this.camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 140);
    this.camera.position.set(0, this.cameraDistance * 0.44, 2.3 + this.cameraDistance * 0.88);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.NoToneMapping;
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

  private getCutoutTexture(id: string): THREE.Texture {
    const cached = this.textureCache.get(id);
    if (cached) return cached;
    const tex = this.textureLoader.load(`assets/cutouts/${id}.png`);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    this.textureCache.set(id, tex);
    return tex;
  }

  private createLabelSprite(text: string): THREE.Sprite {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d')!;
    ctx.font = '600 24px "Plus Jakarta Sans", Inter, sans-serif';
    const textW = Math.ceil(ctx.measureText(text).width);
    const w = Math.max(96, textW + 30);
    const h = 42;
    canvas.width = w;
    canvas.height = h;

    ctx.font = '600 24px "Plus Jakarta Sans", Inter, sans-serif';
    ctx.fillStyle = 'rgba(250, 245, 232, 0.92)';
    ctx.strokeStyle = '#c4b698';
    ctx.lineWidth = 3;

    const r = 18;
    ctx.beginPath();
    ctx.moveTo(r, 2);
    ctx.lineTo(w - r, 2);
    ctx.quadraticCurveTo(w - 2, 2, w - 2, r);
    ctx.lineTo(w - 2, h - r);
    ctx.quadraticCurveTo(w - 2, h - 2, w - r, h - 2);
    ctx.lineTo(r, h - 2);
    ctx.quadraticCurveTo(2, h - 2, 2, h - r);
    ctx.lineTo(2, r);
    ctx.quadraticCurveTo(2, 2, r, 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#253b2c';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, w / 2, h / 2 + 1);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    const mat = new THREE.SpriteMaterial({
      map: tex,
      transparent: true,
      depthWrite: false,
    });
    const sprite = new THREE.Sprite(mat);
    const scaleY = 0.28;
    sprite.scale.set((w / h) * scaleY, scaleY, 1);
    return sprite;
  }

  private createQuestBadgeSprite(isDone: boolean): THREE.Sprite {
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d')!;

    ctx.beginPath();
    ctx.arc(32, 32, 26, 0, Math.PI * 2);
    ctx.fillStyle = isDone ? '#2f8a54' : '#e6a82e';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#faf5e8';
    ctx.stroke();

    ctx.fillStyle = isDone ? '#ffffff' : '#18281c';
    ctx.font = '800 34px "Plus Jakarta Sans", Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(isDone ? '✓' : '!', 32, 34);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false });
    const sprite = new THREE.Sprite(mat);
    sprite.scale.set(0.42, 0.42, 1);
    return sprite;
  }

  private updateElderBadges(): void {
    const q = this.sim.quests;
    const statusById: Record<string, boolean> = {
      rowan: q.rowanGuildComplete,
      maren: q.marenHarvestComplete,
      taro: q.taroShadeComplete,
    };

    for (const [elderId, group] of this.elderMeshes.entries()) {
      const isDone = !!statusById[elderId];
      const existing = this.elderBadges.get(elderId);
      if (existing && existing.isDone === isDone) continue;
      if (existing) {
        group.remove(existing.sprite);
        (existing.sprite.material as THREE.SpriteMaterial).map?.dispose();
        existing.sprite.material.dispose();
      }
      const badge = this.createQuestBadgeSprite(isDone);
      badge.position.set(0, 2.62, 0);
      group.add(badge);
      this.elderBadges.set(elderId, { sprite: badge, isDone });
    }
  }

  private createPaperCutout(options: {
    id: string;
    height: number;
    shadowRadius?: number;
    tint?: number;
    label?: string;
    isRipe?: boolean;
    lockFacing?: boolean;
    canTurnAside?: boolean;
  }): { group: THREE.Group; cutout: CutoutCard } {
    const group = new THREE.Group();
    const {
      id,
      height,
      tint = 0xffffff,
      label,
      isRipe = false,
      lockFacing = false,
      canTurnAside = true,
    } = options;

    // Soft watercolor ground contact shadow
    const shadowR = options.shadowRadius ?? Math.max(0.32, height * 0.25);
    const shadow = new THREE.Mesh(
      new THREE.CircleGeometry(shadowR, 28),
      new THREE.MeshBasicMaterial({
        color: 0x243826,
        transparent: true,
        opacity: 0.2,
        depthWrite: false,
      })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = 0.014;
    group.add(shadow);

    // Golden harvest glow ring on ground when plant has ripe produce
    if (isRipe) {
      const ripeRing = new THREE.Mesh(
        new THREE.RingGeometry(shadowR * 0.85, shadowR * 1.18, 32),
        new THREE.MeshBasicMaterial({
          color: 0xe6a82e,
          transparent: true,
          opacity: 0.78,
          side: THREE.DoubleSide,
          depthWrite: false,
        })
      );
      ripeRing.rotation.x = -Math.PI / 2;
      ripeRing.position.y = 0.022;
      group.add(ripeRing);
    }

    const tex = this.getCutoutTexture(id);
    const cardMat = new THREE.MeshBasicMaterial({
      map: tex,
      color: tint,
      transparent: true,
      opacity: 1.0,
      alphaTest: 0.18,
      side: THREE.DoubleSide,
    });
    // Shift geometry up by height/2 so the transform origin sits at bottom-center (roots/feet)
    const cardGeo = new THREE.PlaneGeometry(height, height);
    cardGeo.translate(0, height * 0.5, 0);
    const card = new THREE.Mesh(cardGeo, cardMat);
    card.name = 'cutout_card';
    card.rotation.order = 'YXZ';
    card.position.y = 0;
    group.add(card);

    if (label) {
      const sprite = this.createLabelSprite(label);
      sprite.position.y = height + 0.24;
      group.add(sprite);
    }

    const cutout: CutoutCard = {
      card,
      cardMat,
      worldGroup: group,
      height,
      facing: 1,
      targetFacing: 1,
      baseScaleY: 1,
      baseCardY: 0,
      lockFacing,
      canTurnAside,
    };

    return { group, cutout };
  }

  private buildLights(): void {
    this.hemiLight = new THREE.HemisphereLight(0xfffaf0, 0x5c7c58, 1.15);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight(0xfff3d4, 1.05);
    this.sunLight.position.set(14, 22, 12);
    this.scene.add(this.sunLight);

    this.fillLight = new THREE.DirectionalLight(0xcbe8f5, 0.4);
    this.fillLight.position.set(-14, 10, -12);
    this.scene.add(this.fillLight);
  }

  private buildEnvironment(): void {
    const tex = getProceduralTextures();

    // Seamless fine-grain watercolor meadow island
    const groundGeo = new THREE.CylinderGeometry(24.5, 22.5, 1.6, 56);
    const groundMat = new THREE.MeshStandardMaterial({
      map: tex.grassMap,
      roughness: 0.96,
      metalness: 0.0,
    });
    this.groundMesh = new THREE.Mesh(groundGeo, groundMat);
    this.groundMesh.position.y = -0.8;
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
      roughness: 0.22,
      metalness: 0.14,
      transparent: true,
      opacity: 0.9,
    });
    const stream = new THREE.Mesh(streamGeo, streamMat);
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

    // Sun-warmed dirt clearing around the central hearth
    const pathMat = new THREE.MeshStandardMaterial({
      map: tex.pathMap,
      roughness: 0.96,
    });
    const centerPad = new THREE.Mesh(new THREE.CircleGeometry(4.1, 32), pathMat);
    centerPad.rotation.x = -Math.PI / 2;
    centerPad.position.set(0.3, 0.015, -0.2);
    this.scene.add(centerPad);

    // Rich textured compost mounds for each GardenPlot
    const soilMat = new THREE.MeshStandardMaterial({
      map: tex.soilMap,
      roughness: 0.96,
    });
    const cobbleMat = new THREE.MeshStandardMaterial({
      map: tex.stoneMap,
      roughness: 0.92,
    });

    this.plotMeshes = [];
    for (const plot of this.sim.plots) {
      const mound = new THREE.Mesh(
        new THREE.CylinderGeometry(plot.radius, plot.radius + 0.3, 0.14, 28),
        soilMat
      );
      mound.position.set(plot.x, 0.035, plot.z);
      mound.userData = { plotId: plot.id };
      this.scene.add(mound);
      this.plotMeshes.push(mound);

      // Ring of small mossy border stones around each garden bed
      const stoneCount = 16;
      for (let i = 0; i < stoneCount; i++) {
        const a = (i / stoneCount) * Math.PI * 2;
        const st = new THREE.Mesh(new THREE.DodecahedronGeometry(0.17, 1), cobbleMat);
        st.position.set(
          plot.x + Math.cos(a) * (plot.radius + 0.16),
          0.06,
          plot.z + Math.sin(a) * (plot.radius + 0.16)
        );
        st.scale.set(1.2, 0.55, 0.9);
        st.rotation.y = a;
        this.scene.add(st);
      }
    }

    // Click-to-move destination ring
    this.clickMarker = new THREE.Mesh(
      new THREE.RingGeometry(0.22, 0.35, 24),
      new THREE.MeshBasicMaterial({
        color: 0xffe484,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.9,
      })
    );
    this.clickMarker.rotation.x = -Math.PI / 2;
    this.clickMarker.position.y = 0.06;
    this.clickMarker.visible = false;
    this.scene.add(this.clickMarker);
  }

  private buildVillageAndCharacters(): void {
    // Three hand-painted watercolor woodland cottages framing the clearing (well clear of all 4 garden plots)
    const hutPositions: Array<[number, number, number]> = [
      [-1.8, -10.0, 4.6],
      [3.2, -10.4, 4.4],
      [11.8, 0.4, 4.5],
    ];
    for (const [x, z, h] of hutPositions) {
      const { group, cutout } = this.createPaperCutout({
        id: 'cottage',
        height: h,
        shadowRadius: 1.9,
        lockFacing: true,
      });
      group.position.set(x, 0, z);
      this.scene.add(group);
      this.staticCutouts.push(cutout);
    }

    // Central watercolor stone campfire hearth + warm amber point light
    const hearthBuilt = this.createPaperCutout({
      id: 'hearth',
      height: 2.05,
      shadowRadius: 1.0,
      lockFacing: true,
    });
    hearthBuilt.group.position.set(0.5, 0, -0.5);
    this.scene.add(hearthBuilt.group);
    this.staticCutouts.push(hearthBuilt.cutout);

    this.hearthLight = new THREE.PointLight(0xffb45c, 2.2, 8.5);
    this.hearthLight.position.set(0.5, 1.1, -0.5);
    this.scene.add(this.hearthLight);

    // Playable young forest wanderer
    const playerBuilt = this.createPaperCutout({
      id: 'player',
      height: 1.65,
      shadowRadius: 0.42,
      canTurnAside: false,
    });
    this.playerMesh = playerBuilt.group;
    this.playerCutout = playerBuilt.cutout;
    this.playerMesh.position.set(0, 0, 2.3);
    this.scene.add(this.playerMesh);
    this.staticCutouts.push(this.playerCutout);

    // Three Mentor Elders (watercolor cutouts with subtle name tags)
    for (const elder of ELDERS) {
      const { group, cutout } = this.createPaperCutout({
        id: `elder_${elder.id}`,
        height: 1.95,
        shadowRadius: 0.48,
        label: elder.name,
        canTurnAside: false,
      });
      group.position.set(elder.x, 0, elder.z);
      group.userData = { elderId: elder.id };
      cutout.card.userData = { elderId: elder.id };
      this.elderMeshes.set(elder.id, group);
      this.scene.add(group);
      this.staticCutouts.push(cutout);
    }

    // Two curious toddlers (Pip & Milo) by the hearth
    const toddlerSpecs = [
      { id: 'toddler_pip', name: 'Pip', x: 2.1, z: 1.3 },
      { id: 'toddler_milo', name: 'Milo', x: 2.85, z: 0.6 },
    ];
    for (const t of toddlerSpecs) {
      const { group, cutout } = this.createPaperCutout({
        id: t.id,
        height: 1.15,
        shadowRadius: 0.34,
        label: t.name,
        canTurnAside: false,
      });
      group.position.set(t.x, 0, t.z);
      group.userData = { isToddler: true };
      cutout.card.userData = { isToddler: true };
      this.toddlerMeshes.push(group);
      this.toddlerCutouts.push(cutout);
      this.scene.add(group);
      this.staticCutouts.push(cutout);
    }
  }

  private buildParticles(): void {
    const count = 110;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 30;
      positions[i * 3 + 1] = 0.5 + Math.random() * 4.5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 30;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
      color: 0xfff3b0,
      size: 0.14,
      transparent: true,
      opacity: 0.72,
    });
    this.particlePoints = new THREE.Points(geo, mat);
    this.scene.add(this.particlePoints);
  }

  private getSeasonFoliageTint(season: Season): number {
    switch (season) {
      case 'spring':
        return 0xffffff;
      case 'summer':
        return 0xf8fff4;
      case 'autumn':
        return 0xf7dfc2;
      case 'winter':
        return 0xe2eef5;
    }
  }

  private getSpeciesCutoutHeight(layer: string, ageSeasons: number): number {
    const growth = Math.min(1.0, 0.68 + ageSeasons * 0.12);
    switch (layer) {
      case 'canopy':
        return 3.5 * growth;
      case 'subcanopy':
        return 2.6 * growth;
      case 'shrub':
        return 1.85 * growth;
      case 'vine':
        return 1.9 * growth;
      case 'herbaceous':
        return 1.15 * growth;
      case 'groundcover':
        return 0.72 * growth;
      case 'root':
        return 0.85 * growth;
      default:
        return 1.2 * growth;
    }
  }

  public rebuildPlantsAndPerimeter(): void {
    this.disposeGroup(this.plotPlantsGroup);
    this.disposeGroup(this.perimeterGroup);
    this.dynamicCutouts = [];
    this.plantPositions.clear();

    const foliageTint = this.getSeasonFoliageTint(this.sim.season);

    // Lush hand-painted watercolor forest perimeter (alternating oak & pine cutouts)
    for (let i = 0; i < 32; i++) {
      const angle = (i / 32) * Math.PI * 2;
      const dist = 16.0 + (i % 3) * 1.9;
      const treeId = i % 2 === 0 ? 'forest_oak' : 'forest_pine';
      const height = 5.0 + (i % 4) * 0.45;
      const { group, cutout } = this.createPaperCutout({
        id: treeId,
        height,
        shadowRadius: 1.5,
        tint: foliageTint,
        lockFacing: true,
      });
      group.position.set(Math.cos(angle) * dist, 0, Math.sin(angle) * dist);
      this.perimeterGroup.add(group);
      this.dynamicCutouts.push(cutout);
    }

    // Plant instances inside each GardenPlot as watercolor paper cutouts
    for (const plot of this.sim.plots) {
      const ripeIds = new Set(this.sim.getRipePlants(plot.id).map((p) => p.uid));
      const nonCanopy = plot.plants.filter((p) => {
        const l = SPECIES_MAP[p.speciesId].layer;
        return l !== 'canopy' && l !== 'subcanopy';
      });

      let ringIndex = 0;
      for (const plant of plot.plants) {
        const spec = SPECIES_MAP[plant.speciesId];
        const height = this.getSpeciesCutoutHeight(spec.layer, plant.ageSeasons);
        const { group, cutout } = this.createPaperCutout({
          id: plant.speciesId,
          height,
          tint: foliageTint,
          isRipe: ripeIds.has(plant.uid),
        });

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

        group.position.set(px, 0.115, pz);
        group.userData = { swaySeed: px * 0.7 + pz * 0.4, plotId: plot.id };
        cutout.card.userData = { plotId: plot.id };
        this.plotPlantsGroup.add(group);
        this.dynamicCutouts.push(cutout);
        this.plantPositions.set(`${plot.id}:${plant.speciesId}`, new THREE.Vector3(px, 0.14, pz));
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
      spring: { sky: 0xd9ead9, groundTint: 0xffffff, sun: 0xfff5d6, sunIntensity: 1.1, particle: 0xfff3b0 },
      summer: { sky: 0xcbe4ee, groundTint: 0xf4fce8, sun: 0xfff1c9, sunIntensity: 1.2, particle: 0xffe066 },
      autumn: { sky: 0xebd7bc, groundTint: 0xe6d4a4, sun: 0xffd29d, sunIntensity: 1.0, particle: 0xf4a261 },
      winter: { sky: 0xdbe6ef, groundTint: 0xe0ecea, sun: 0xe8f3ff, sunIntensity: 0.9, particle: 0xffffff },
    };

    const cfg = configs[season];
    this.scene.background = new THREE.Color(cfg.sky);
    this.scene.fog = new THREE.FogExp2(cfg.sky, 0.022);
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
    this.updateElderBadges();
    this.callbacks.onSnapshot(this.sim.getSnapshot(this.findNearbyTarget()));
  }

  public walkToElder(elderId: 'rowan' | 'maren' | 'taro'): void {
    const elder = ELDERS.find((e) => e.id === elderId);
    if (!elder) return;
    if (Math.hypot(this.playerMesh.position.x - elder.x, this.playerMesh.position.z - elder.z) < 2.6) {
      this.callbacks.onInteractElder(elderId);
      return;
    }
    this.moveTarget = new THREE.Vector3(elder.x, 0, elder.z + 1.5);
    this.pendingInteraction = { type: 'elder', id: elderId };
    this.clickMarker.position.set(elder.x, 0.06, elder.z + 1.5);
    this.clickMarker.visible = true;
  }

  private onKeyDown = (e: KeyboardEvent): void => {
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
    const key = e.key.toLowerCase();
    if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(key)) {
      this.keys.add(key);
      this.moveTarget = null;
      this.pendingInteraction = null;
      this.clickMarker.visible = false;
    } else if (key === 'e' || key === ' ') {
      e.preventDefault();
      this.triggerNearbyInteraction();
    }
  };

  private onKeyUp = (e: KeyboardEvent): void => {
    this.keys.delete(e.key.toLowerCase());
  };

  private updatePointer(e: PointerEvent): void {
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  }

  private onPointerMove = (e: PointerEvent): void => {
    this.updatePointer(e);
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const elderHits = this.raycaster.intersectObjects(Array.from(this.elderMeshes.values()), true);
    const toddlerHits = this.raycaster.intersectObjects(this.toddlerMeshes, true);
    const plotHits = this.raycaster.intersectObjects(this.plotMeshes, false);
    this.renderer.domElement.style.cursor =
      elderHits.length > 0 || toddlerHits.length > 0 || plotHits.length > 0 ? 'pointer' : 'default';
  };

  private onPointerDown = (e: PointerEvent): void => {
    if (e.button !== 0) return;
    this.updatePointer(e);
    this.raycaster.setFromCamera(this.pointer, this.camera);

    const elderHits = this.raycaster.intersectObjects(Array.from(this.elderMeshes.values()), true);
    if (elderHits.length > 0) {
      let obj: THREE.Object3D | null = elderHits[0].object;
      while (obj && !obj.userData['elderId']) obj = obj.parent;
      const elderId = obj?.userData['elderId'] as 'rowan' | 'maren' | 'taro' | undefined;
      if (elderId) {
        this.walkToElder(elderId);
        return;
      }
    }

    const toddlerHits = this.raycaster.intersectObjects(this.toddlerMeshes, true);
    if (toddlerHits.length > 0) {
      const tPos = this.toddlerMeshes[0]?.position;
      if (tPos && Math.hypot(this.playerMesh.position.x - tPos.x, this.playerMesh.position.z - tPos.z) > 2.6) {
        this.moveTarget = new THREE.Vector3(tPos.x, 0, tPos.z + 1.3);
        this.pendingInteraction = { type: 'toddler' };
        this.clickMarker.position.set(tPos.x, 0.06, tPos.z + 1.3);
        this.clickMarker.visible = true;
      } else {
        this.callbacks.onInteractToddlers();
      }
      return;
    }

    const groundHits = this.raycaster.intersectObject(this.groundMesh);
    if (groundHits.length > 0) {
      const pt = groundHits[0].point;
      if (Math.hypot(pt.x, pt.z) < 22.0) {
        this.pendingInteraction = null;
        this.moveTarget = new THREE.Vector3(pt.x, 0, pt.z);
        this.clickMarker.position.set(pt.x, 0.06, pt.z);
        this.clickMarker.visible = true;

        for (const plot of this.sim.plots) {
          if (Math.hypot(pt.x - plot.x, pt.z - plot.z) < plot.radius + 0.45) {
            const playerDist = Math.hypot(
              this.playerMesh.position.x - plot.x,
              this.playerMesh.position.z - plot.z
            );
            if (playerDist < plot.radius + 2.4) {
              this.callbacks.onInteractPlot(plot.id);
            } else {
              // Auto-walk right up to the clicked plot and open it on arrival
              const ang = Math.atan2(this.playerMesh.position.z - plot.z, this.playerMesh.position.x - plot.x);
              const stopR = plot.radius + 1.0;
              this.moveTarget = new THREE.Vector3(
                plot.x + Math.cos(ang) * stopR,
                0,
                plot.z + Math.sin(ang) * stopR
              );
              this.pendingInteraction = { type: 'plot', id: plot.id };
            }
            break;
          }
        }
      }
    }
  };

  private onWheel = (e: WheelEvent): void => {
    this.cameraDistance = Math.max(6.2, Math.min(18.0, this.cameraDistance + e.deltaY * 0.008));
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
    this.renderer.domElement.addEventListener('pointermove', this.onPointerMove);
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

    // Intimate miniature-diorama camera (~24° warm low angle with smooth follow)
    const targetCamPos = new THREE.Vector3(
      this.playerMesh.position.x,
      this.cameraDistance * 0.44,
      this.playerMesh.position.z + this.cameraDistance * 0.88
    );
    this.camera.position.lerp(targetCamPos, 1 - Math.exp(-5.5 * dt));
    this.camera.lookAt(this.playerMesh.position.x, 1.0, this.playerMesh.position.z - 0.85);

    this.orientCutoutsToCamera(dt);
    this.renderer.render(this.scene, this.camera);
  };

  private orientCutoutsToCamera(dt: number): void {
    const camX = this.camera.position.x;
    const camZ = this.camera.position.z;
    const playerX = this.playerMesh.position.x;
    const playerZ = this.playerMesh.position.z;
    const flipLerp = 1 - Math.exp(-14 * dt);
    const turnLerp = 1 - Math.exp(-9 * dt);

    const updateOne = (c: CutoutCard) => {
      const wp = c.worldGroup.position;
      let targetRotY = c.lockFacing ? 0 : Math.atan2(camX - wp.x, camZ - wp.z);
      let targetOpacity = 1.0;

      // Smoothly turn aside and fade away as an object's lower half slips below the viewport bottom
      if (c.canTurnAside && wp.z > playerZ + 0.35 && wp.z < camZ) {
        this.tmpVec.set(wp.x, wp.y + c.height * 0.45, wp.z).project(this.camera);
        // Ramp smoothly from 0 (midpoint at -0.55 NDC) to 1 (midpoint past -1.15 NDC)
        const rawT = (-0.55 - this.tmpVec.y) / 0.6;
        if (rawT > 0) {
          const halfBlockWidth = Math.max(1.2, c.height * 0.6 + 0.9);
          const dx = wp.x - playerX;
          const horizFade = 1 - THREE.MathUtils.clamp(Math.abs(dx) / halfBlockWidth, 0, 1);
          const t = THREE.MathUtils.smoothstep(Math.min(1, rawT), 0, 1) * horizFade;
          if (t > 0.01) {
            const side = dx >= 0 ? -1 : 1;
            targetRotY = THREE.MathUtils.lerp(targetRotY, side * 1.2, t);
            targetOpacity = Math.max(0, 1 - t * 1.15);
          }
        }
      }

      c.card.rotation.y = THREE.MathUtils.lerp(c.card.rotation.y, targetRotY, turnLerp);
      if (Math.abs(c.cardMat.opacity - targetOpacity) > 0.005) {
        c.cardMat.opacity = THREE.MathUtils.lerp(c.cardMat.opacity, targetOpacity, turnLerp);
      }
      c.card.visible = c.cardMat.opacity > 0.03;

      if (Math.abs(c.facing - c.targetFacing) > 0.005) {
        c.facing = THREE.MathUtils.lerp(c.facing, c.targetFacing, flipLerp);
        // Avoid zero-scale flash during Paper-Mario flip
        const sx = Math.abs(c.facing) < 0.04 ? (c.facing >= 0 ? 0.04 : -0.04) : c.facing;
        c.card.scale.x = sx;
      }
    };

    for (const c of this.staticCutouts) updateOne(c);
    for (const c of this.dynamicCutouts) updateOne(c);
  }

  private animateCutoutWalk(cutout: CutoutCard, isMoving: boolean, elapsed: number, phase = 0): void {
    if (isMoving) {
      const bob = Math.abs(Math.sin(elapsed * 11 + phase)) * 0.13;
      cutout.card.position.y = cutout.baseCardY + bob;
      cutout.card.rotation.z = Math.sin(elapsed * 11 + phase) * 0.055;
    } else {
      cutout.card.position.y = THREE.MathUtils.lerp(cutout.card.position.y, cutout.baseCardY, 0.22);
      cutout.card.rotation.z = THREE.MathUtils.lerp(cutout.card.rotation.z, 0, 0.22);
    }
  }

  private updatePlayer(dt: number, elapsed: number): void {
    const speed = 5.6;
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
      if (dist < 0.32) {
        this.moveTarget = null;
        this.clickMarker.visible = false;
        if (this.pendingInteraction) {
          const pending = this.pendingInteraction;
          this.pendingInteraction = null;
          if (pending.type === 'elder') {
            this.callbacks.onInteractElder(pending.id);
          } else if (pending.type === 'plot') {
            this.callbacks.onInteractPlot(pending.id);
          } else if (pending.type === 'toddler') {
            this.callbacks.onInteractToddlers();
          }
        }
      } else {
        dx = toX / dist;
        dz = toZ / dist;
      }
    }

    const isMoving = dx !== 0 || dz !== 0;
    if (isMoving) {
      const nextX = this.playerMesh.position.x + dx * speed * dt;
      const nextZ = this.playerMesh.position.z + dz * speed * dt;
      if (Math.hypot(nextX, nextZ) < 22.0) {
        this.playerMesh.position.x = nextX;
        this.playerMesh.position.z = nextZ;
      }
      if (Math.abs(dx) > 0.08) {
        this.playerCutout.targetFacing = dx < 0 ? -1 : 1;
      }
    }
    this.animateCutoutWalk(this.playerCutout, isMoving, elapsed);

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
      const cutout = this.toddlerCutouts[idx];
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
        const speed = 4.3;
        toddler.position.x += (toX / dist) * speed * dt;
        toddler.position.z += (toZ / dist) * speed * dt;
        if (Math.abs(toX) > 0.08) {
          cutout.targetFacing = toX < 0 ? -1 : 1;
        }
      }
      this.animateCutoutWalk(cutout, isMoving, elapsed, idx * 1.4);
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
    const tex = getProceduralTextures();
    tex.waterMap.offset.x -= dt * 0.22;

    if (this.hearthLight) {
      this.hearthLight.intensity = 2.1 + Math.sin(elapsed * 9.5) * 0.35;
    }

    // Gentle storybook breeze sway on the upright plant cutout only (keeps ground shadow & ripe ring flat)
    for (const child of this.plotPlantsGroup.children) {
      const seed = (child.userData['swaySeed'] as number) || 0;
      const card = child.getObjectByName('cutout_card');
      if (card) {
        card.rotation.z = Math.sin(elapsed * 1.4 + seed) * 0.028;
      }
    }

    // Gentle bob on floating Elder quest badges (! / ✓)
    let badgeIdx = 0;
    for (const entry of this.elderBadges.values()) {
      entry.sprite.position.y = 2.62 + Math.sin(elapsed * 2.6 + badgeIdx * 1.1) * 0.08;
      badgeIdx++;
    }

    // Floating sunlit pollen / fireflies
    if (this.particlePoints) {
      this.particlePoints.rotation.y = elapsed * 0.02;
      this.particlePoints.position.y = Math.sin(elapsed * 0.7) * 0.22;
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
    this.renderer.domElement.removeEventListener('pointermove', this.onPointerMove);
    this.renderer.domElement.removeEventListener('pointerdown', this.onPointerDown);
    this.renderer.domElement.removeEventListener('wheel', this.onWheel);
    this.textureCache.forEach((t) => t.dispose());
    this.textureCache.clear();
    this.renderer.dispose();
    if (this.renderer.domElement.parentElement === this.container) {
      this.container.removeChild(this.renderer.domElement);
    }
  }
}
