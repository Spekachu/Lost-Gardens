import * as THREE from 'three';

// Deterministic 2D hash & smooth value noise / fBM / Voronoi math functions
function hash2(x: number, y: number, seed = 1337): number {
  let n = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(seed, 1442695041);
  n = (n ^ (n >>> 13)) >>> 0;
  n = Math.imul(n, 1274126177) >>> 0;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smoothstep(t: number): number {
  return t * t * (3 - 2 * t);
}

// Tileable 2D value noise with period `period`
function tileNoise(x: number, y: number, period: number, seed: number): number {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = smoothstep(x - xi);
  const yf = smoothstep(y - yi);

  const x0 = ((xi % period) + period) % period;
  const y0 = ((yi % period) + period) % period;
  const x1 = (x0 + 1) % period;
  const y1 = (y0 + 1) % period;

  const v00 = hash2(x0, y0, seed);
  const v10 = hash2(x1, y0, seed);
  const v01 = hash2(x0, y1, seed);
  const v11 = hash2(x1, y1, seed);

  return lerp(lerp(v00, v10, xf), lerp(v01, v11, xf), yf);
}

function fbm(
  u: number,
  v: number,
  baseFreq: number,
  octaves: number,
  seed: number
): number {
  let value = 0;
  let amp = 0.5;
  let freq = baseFreq;
  let norm = 0;
  for (let i = 0; i < octaves; i++) {
    value += amp * tileNoise(u * freq, v * freq, freq, seed + i * 97);
    norm += amp;
    amp *= 0.5;
    freq *= 2;
  }
  return value / norm;
}

// Tileable Voronoi cellular distance (returns { f1, edge })
function voronoi(u: number, v: number, cells: number, seed: number): { f1: number; edge: number } {
  const gx = u * cells;
  const gy = v * cells;
  const ix = Math.floor(gx);
  const iy = Math.floor(gy);

  let f1 = 10;
  let f2 = 10;

  for (let dy = -1; dy <= 1; dy++) {
    for (let dx = -1; dx <= 1; dx++) {
      const cx = (((ix + dx) % cells) + cells) % cells;
      const cy = (((iy + dy) % cells) + cells) % cells;
      const px = ix + dx + 0.15 + hash2(cx, cy, seed) * 0.7;
      const py = iy + dy + 0.15 + hash2(cx, cy, seed + 53) * 0.7;
      const d = Math.hypot(gx - px, gy - py);
      if (d < f1) {
        f2 = f1;
        f1 = d;
      } else if (d < f2) {
        f2 = d;
      }
    }
  }
  return { f1, edge: f2 - f1 };
}

function makeCanvasTexture(
  size: number,
  paintPixel: (u: number, v: number) => [number, number, number],
  repeatX = 1,
  repeatY = 1,
  srgb = true
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const img = ctx.createImageData(size, size);
  const data = img.data;

  for (let y = 0; y < size; y++) {
    const v = y / size;
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const [r, g, b] = paintPixel(u, v);
      const idx = (y * size + x) * 4;
      data[idx] = Math.max(0, Math.min(255, Math.round(r)));
      data[idx + 1] = Math.max(0, Math.min(255, Math.round(g)));
      data[idx + 2] = Math.max(0, Math.min(255, Math.round(b)));
      data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  if (srgb) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

export interface TextureBundle {
  grassMap: THREE.CanvasTexture;
  grassBump: THREE.CanvasTexture;
  soilMap: THREE.CanvasTexture;
  soilBump: THREE.CanvasTexture;
  pathMap: THREE.CanvasTexture;
  barkMap: THREE.CanvasTexture;
  barkBump: THREE.CanvasTexture;
  foliageMap: THREE.CanvasTexture;
  foliageBump: THREE.CanvasTexture;
  thatchMap: THREE.CanvasTexture;
  thatchBump: THREE.CanvasTexture;
  plasterMap: THREE.CanvasTexture;
  plasterBump: THREE.CanvasTexture;
  stoneMap: THREE.CanvasTexture;
  stoneBump: THREE.CanvasTexture;
  waterMap: THREE.CanvasTexture;
  woodPlankMap: THREE.CanvasTexture;
}

let cachedBundle: TextureBundle | null = null;

export function getProceduralTextures(): TextureBundle {
  if (cachedBundle) return cachedBundle;

  // 1. Fine-grained watercolor meadow grass with clover & wildflower specks (matching GuildCraft)
  const grassMap = (() => {
    const tileSize = 256;
    const canvas = document.createElement('canvas');
    canvas.width = tileSize;
    canvas.height = tileSize;
    const ctx = canvas.getContext('2d')!;

    let seed = 29;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };

    // Soft sage-meadow base wash
    ctx.fillStyle = '#c8dba9';
    ctx.fillRect(0, 0, tileSize, tileSize);

    const drawWrapped = (x: number, y: number, drawFn: (ox: number, oy: number) => void) => {
      for (const dx of [-tileSize, 0, tileSize]) {
        for (const dy of [-tileSize, 0, tileSize]) {
          const nx = x + dx;
          const ny = y + dy;
          if (nx >= -24 && nx <= tileSize + 24 && ny >= -24 && ny <= tileSize + 24) {
            drawFn(nx, ny);
          }
        }
      }
    };

    // Subtle painterly watercolor washes
    for (let i = 0; i < 18; i++) {
      const x = rand() * tileSize;
      const y = rand() * tileSize;
      const br = 24 + rand() * 38;
      const c0 = i % 2 === 0 ? 'rgba(104, 148, 86, 0.16)' : 'rgba(224, 220, 162, 0.16)';
      drawWrapped(x, y, (ox, oy) => {
        const g = ctx.createRadialGradient(ox, oy, 2, ox, oy, br);
        g.addColorStop(0, c0);
        g.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(ox, oy, br, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    // Dense fine curved watercolor grass tufts
    for (let i = 0; i < 520; i++) {
      const x = rand() * tileSize;
      const y = rand() * tileSize;
      const h1 = 4 + rand() * 4.5;
      const lean = (rand() - 0.5) * 3;
      const stroke =
        i % 3 === 0
          ? 'rgba(64, 108, 52, 0.42)'
          : i % 3 === 1
          ? 'rgba(92, 138, 68, 0.38)'
          : 'rgba(122, 160, 84, 0.36)';
      drawWrapped(x, y, (ox, oy) => {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = 0.95;
        for (let b = -1; b <= 1; b++) {
          ctx.beginPath();
          ctx.moveTo(ox, oy);
          ctx.quadraticCurveTo(ox + b * 1.6, oy - h1 * 0.55, ox + b * 2.6 + lean, oy - h1);
          ctx.stroke();
        }
      });
    }

    // Tiny clover & wildflower specks
    for (let i = 0; i < 75; i++) {
      const x = rand() * tileSize;
      const y = rand() * tileSize;
      const r = 0.9 + rand() * 1.1;
      const fill = i % 4 === 0 ? 'rgba(244, 210, 102, 0.72)' : 'rgba(255, 253, 244, 0.78)';
      drawWrapped(x, y, (ox, oy) => {
        ctx.fillStyle = fill;
        ctx.beginPath();
        ctx.arc(ox, oy, r, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(16, 16);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    tex.needsUpdate = true;
    return tex;
  })();

  const grassBump = makeCanvasTexture(
    128,
    (u, v) => {
      const n = fbm(u, v, 12, 3, 41) * 255;
      return [n, n, n];
    },
    10,
    10,
    false
  );

  // 2. Rich permaculture loam / compost soil
  const soilMap = makeCanvasTexture(
    128,
    (u, v) => {
      const n = fbm(u, v, 8, 4, 59);
      const grit = hash2(Math.floor(u * 128), Math.floor(v * 128), 61) * 0.14;
      const t = n * 0.85 + grit;
      return [lerp(66, 114, t), lerp(48, 84, t), lerp(34, 60, t)];
    },
    2,
    2
  );

  const soilBump = makeCanvasTexture(
    128,
    (u, v) => {
      const n = fbm(u, v, 14, 3, 67) * 255;
      return [n, n, n];
    },
    2,
    2,
    false
  );

  // 3. Sun-warmed dirt footpath with pebbles
  const pathMap = makeCanvasTexture(
    128,
    (u, v) => {
      const n = fbm(u, v, 6, 4, 73);
      const vor = voronoi(u, v, 10, 79);
      const pebble = vor.f1 < 0.14 ? 0.16 : 0;
      const t = Math.min(1, n + pebble);
      return [lerp(168, 212, t), lerp(142, 184, t), lerp(104, 140, t)];
    },
    4,
    4
  );

  // 4. Domain-warped organic tree bark with subtle moss streaks
  const barkMap = makeCanvasTexture(
    256,
    (u, v) => {
      const warp = fbm(u, v, 4, 3, 83) * 0.12;
      const ridge = fbm(u + warp, v * 0.35, 16, 4, 89);
      const moss = Math.max(0, fbm(u, v, 5, 3, 97) - 0.62) * 2.2;
      let r = lerp(68, 126, ridge);
      let g = lerp(49, 92, ridge);
      let b = lerp(35, 64, ridge);
      if (moss > 0) {
        r = lerp(r, 86, Math.min(0.65, moss));
        g = lerp(g, 128, Math.min(0.65, moss));
        b = lerp(b, 68, Math.min(0.65, moss));
      }
      return [r, g, b];
    },
    2,
    2
  );

  const barkBump = makeCanvasTexture(
    128,
    (u, v) => {
      const warp = fbm(u, v, 4, 2, 83) * 0.12;
      const ridge = fbm(u + warp, v * 0.35, 16, 4, 89) * 255;
      return [ridge, ridge, ridge];
    },
    2,
    2,
    false
  );

  // 5. Painterly mottled foliage texture (multiplied with per-species tint color)
  const foliageMap = makeCanvasTexture(
    256,
    (u, v) => {
      const vor = voronoi(u, v, 12, 101);
      const leaf = 1 - Math.min(1, vor.f1 * 1.45);
      const macro = fbm(u, v, 5, 3, 107);
      const t = leaf * 0.45 + macro * 0.55;
      // Neutral warm-white painterly luminance so material color tints it cleanly
      const lum = lerp(168, 255, t);
      return [lum * 0.98, lum, lum * 0.93];
    },
    2,
    2
  );

  const foliageBump = makeCanvasTexture(
    128,
    (u, v) => {
      const vor = voronoi(u, v, 12, 101);
      const b = (1 - Math.min(1, vor.f1 * 1.4)) * 255;
      return [b, b, b];
    },
    2,
    2,
    false
  );

  // 6. Layered golden thatch roof
  const thatchMap = makeCanvasTexture(
    256,
    (u, v) => {
      const strands = fbm(u * 3.5, v * 0.7, 16, 3, 113);
      const tier = Math.abs(Math.sin(v * Math.PI * 7)) * 0.25;
      const t = strands * 0.75 + tier;
      return [lerp(132, 198, t), lerp(102, 158, t), lerp(58, 96, t)];
    },
    3,
    2
  );

  const thatchBump = makeCanvasTexture(
    128,
    (u, v) => {
      const strands = fbm(u * 3.5, v * 0.7, 16, 3, 113);
      const tier = Math.abs(Math.sin(v * Math.PI * 7)) * 0.35;
      const val = (strands * 0.65 + tier) * 255;
      return [val, val, val];
    },
    3,
    2,
    false
  );

  // 7. Hand-troweled warm cottage plaster
  const plasterMap = makeCanvasTexture(
    128,
    (u, v) => {
      const n = fbm(u, v, 6, 4, 127);
      return [lerp(212, 240, n), lerp(198, 226, n), lerp(172, 200, n)];
    },
    2,
    1
  );

  const plasterBump = makeCanvasTexture(
    128,
    (u, v) => {
      const n = fbm(u, v, 8, 3, 131) * 255;
      return [n, n, n];
    },
    2,
    1,
    false
  );

  // 8. Mossy cobblestone (Voronoi)
  const stoneMap = makeCanvasTexture(
    256,
    (u, v) => {
      const vor = voronoi(u, v, 8, 139);
      const mortar = vor.edge < 0.08;
      if (mortar) {
        return [84, 98, 76]; // mossy mortar
      }
      const shade = fbm(u, v, 8, 3, 149);
      const stoneTint = lerp(118, 178, shade);
      return [stoneTint * 0.98, stoneTint * 0.97, stoneTint * 0.92];
    },
    2,
    1
  );

  const stoneBump = makeCanvasTexture(
    128,
    (u, v) => {
      const vor = voronoi(u, v, 8, 139);
      const b = vor.edge < 0.08 ? 40 : lerp(170, 245, Math.min(1, vor.edge * 4));
      return [b, b, b];
    },
    2,
    1,
    false
  );

  // 9. Shimmering stylized creek water caustics
  const waterMap = makeCanvasTexture(
    256,
    (u, v) => {
      const vor = voronoi(u, v, 7, 157);
      const caustic = Math.pow(Math.max(0, 1 - vor.edge * 3.8), 2.2);
      const flow = fbm(u * 2, v, 6, 3, 163);
      const r = lerp(42, 135, flow * 0.45 + caustic * 0.7);
      const g = lerp(136, 224, flow * 0.45 + caustic * 0.7);
      const b = lerp(176, 238, flow * 0.45 + caustic * 0.7);
      return [r, g, b];
    },
    6,
    1
  );

  // 10. Warm timber planks for bridge & doors
  const woodPlankMap = makeCanvasTexture(
    128,
    (u, v) => {
      const grain = fbm(u * 0.5, v * 4, 8, 3, 173);
      const seam = (u * 5) % 1 < 0.06 ? 0.55 : 1;
      const r = lerp(96, 148, grain) * seam;
      const g = lerp(68, 108, grain) * seam;
      const b = lerp(44, 72, grain) * seam;
      return [r, g, b];
    },
    1,
    1
  );

  cachedBundle = {
    grassMap,
    grassBump,
    soilMap,
    soilBump,
    pathMap,
    barkMap,
    barkBump,
    foliageMap,
    foliageBump,
    thatchMap,
    thatchBump,
    plasterMap,
    plasterBump,
    stoneMap,
    stoneBump,
    waterMap,
    woodPlankMap,
  };
  return cachedBundle;
}
