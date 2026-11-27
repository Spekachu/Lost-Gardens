import * as THREE from 'three';
import { ForestSenseLens, GardenPlot, SynergyLink } from './types';

const SYNERGY_COLORS: Record<SynergyLink['type'], number> = {
  nitrogen: 0x57e389,
  minerals: 0xc084fc,
  pollinators: 0xfacc15,
  shade: 0x60a5fa,
  mulch: 0x34d399,
};

export class ForestSenseOverlay {
  public readonly group = new THREE.Group();
  private pulseMeshes: THREE.Mesh[] = [];

  public rebuild(
    lens: ForestSenseLens,
    plots: GardenPlot[],
    synergies: SynergyLink[],
    plantPositions: Map<string, THREE.Vector3>
  ): void {
    this.clear();
    if (lens === 'off') return;

    if (lens === 'synergies') {
      for (const link of synergies) {
        const fromKey = `${link.fromPlotId}:${link.fromSpeciesId}`;
        const toKey = `${link.toPlotId}:${link.toSpeciesId}`;
        const start = plantPositions.get(fromKey);
        const end = plantPositions.get(toKey);
        if (!start || !end) continue;

        const mid = start.clone().lerp(end, 0.5);
        mid.y += 1.45;

        const curve = new THREE.QuadraticBezierCurve3(
          start.clone().add(new THREE.Vector3(0, 0.45, 0)),
          mid,
          end.clone().add(new THREE.Vector3(0, 0.85, 0))
        );

        const tubeGeo = new THREE.TubeGeometry(curve, 20, 0.055, 6, false);
        const mat = new THREE.MeshBasicMaterial({
          color: SYNERGY_COLORS[link.type],
          transparent: true,
          opacity: 0.88,
        });
        const arc = new THREE.Mesh(tubeGeo, mat);
        this.group.add(arc);
        this.pulseMeshes.push(arc);
      }

      // Also draw soft rings around plots with active synergies
      for (const plot of plots) {
        const count = synergies.filter((s) => s.fromPlotId === plot.id).length;
        if (count === 0) continue;
        const ring = new THREE.Mesh(
          new THREE.RingGeometry(plot.radius - 0.12, plot.radius + 0.08, 32),
          new THREE.MeshBasicMaterial({
            color: 0x7ef7b2,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.55,
          })
        );
        ring.rotation.x = -Math.PI / 2;
        ring.position.set(plot.x, 0.07, plot.z);
        this.group.add(ring);
      }
      return;
    }

    // Heatmap disc overlays for sunlight, nitrogen, or moisture
    for (const plot of plots) {
      let value = 50;
      let color = 0xffffff;

      if (lens === 'sunlight') {
        value = plot.sunlight;
        // High sunlight = warm golden, dappled shade = cool sky blue
        color = value >= 70 ? 0xfbbf24 : value >= 50 ? 0x93c5fd : 0x3b82f6;
      } else if (lens === 'nitrogen') {
        value = plot.nitrogen;
        color = value >= 75 ? 0x22c55e : value >= 55 ? 0x84cc16 : 0xf59e0b;
      } else if (lens === 'moisture') {
        value = plot.moisture;
        color = value >= 75 ? 0x0ea5e9 : value >= 55 ? 0x38bdf8 : 0xd97706;
      }

      const disc = new THREE.Mesh(
        new THREE.CircleGeometry(plot.radius + 0.35, 32),
        new THREE.MeshBasicMaterial({
          color,
          transparent: true,
          opacity: 0.36 + (value / 100) * 0.25,
          side: THREE.DoubleSide,
        })
      );
      disc.rotation.x = -Math.PI / 2;
      disc.position.set(plot.x, 0.08, plot.z);
      this.group.add(disc);
      this.pulseMeshes.push(disc);
    }
  }

  public animate(elapsed: number): void {
    const pulse = 0.72 + Math.sin(elapsed * 3.2) * 0.2;
    for (const mesh of this.pulseMeshes) {
      const mat = mesh.material as THREE.MeshBasicMaterial;
      if (mat.transparent) {
        mat.opacity = Math.min(0.95, pulse * 0.78);
      }
    }
  }

  public clear(): void {
    while (this.group.children.length > 0) {
      const child = this.group.children[0] as THREE.Mesh;
      this.group.remove(child);
      if (child.geometry) child.geometry.dispose();
      if (child.material) {
        if (Array.isArray(child.material)) child.material.forEach((m) => m.dispose());
        else child.material.dispose();
      }
    }
    this.pulseMeshes = [];
  }
}
