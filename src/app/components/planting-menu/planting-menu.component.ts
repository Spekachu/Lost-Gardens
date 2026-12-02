import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GameStateService } from '../../services/game-state.service';
import { LAYER_META, SPECIES_LIST, SPECIES_MAP } from '../../../engine/data/species';
import { GardenPlot, SpeciesDef } from '../../../engine/types';

@Component({
  selector: 'app-planting-menu',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (state.selectedPlot(); as plot) {
      <div class="fixed right-4 top-20 bottom-5 z-30 w-[calc(100vw-2rem)] max-w-sm pointer-events-none flex flex-col justify-end sm:justify-start">
        <div class="pointer-events-auto parchment-panel p-5 max-h-full overflow-y-auto flex flex-col gap-4">
          <div class="flex items-start justify-between gap-2">
            <div>
              <p class="font-mono text-[10px] uppercase tracking-wider text-[#3f6a45] font-semibold">
                Garden Patch
              </p>
              <h2 class="font-display text-xl font-bold text-[#22442c]">{{ plot.label }}</h2>
            </div>
            <button
              type="button"
              (click)="state.closePanels()"
              class="text-xs font-medium px-2.5 py-1 rounded-lg bg-[#e8dfce] hover:bg-[#dcd0ba] text-[#2c241b]"
            >
              Close
            </button>
          </div>

          <!-- Microclimate Stats -->
          <div class="grid grid-cols-3 gap-2 text-center">
            <div class="rounded-xl bg-[#efe7d8] p-2 border border-[#dfd2bc]">
              <div class="text-[10px] font-mono uppercase text-[#6b5a45]">Sunlight</div>
              <div class="font-mono font-semibold text-sm text-[#a66d1b]">{{ plot.sunlight }}%</div>
            </div>
            <div class="rounded-xl bg-[#efe7d8] p-2 border border-[#dfd2bc]">
              <div class="text-[10px] font-mono uppercase text-[#6b5a45]">Nitrogen</div>
              <div class="font-mono font-semibold text-sm text-[#2c703c]">{{ plot.nitrogen }}%</div>
            </div>
            <div class="rounded-xl bg-[#efe7d8] p-2 border border-[#dfd2bc]">
              <div class="text-[10px] font-mono uppercase text-[#6b5a45]">Moisture</div>
              <div class="font-mono font-semibold text-sm text-[#266b8c]">{{ plot.moisture }}%</div>
            </div>
          </div>

          <!-- Growing Plants & Honorable Harvest -->
          <div>
            <div class="flex items-center justify-between mb-2">
              <h3 class="text-xs font-mono uppercase tracking-wider text-[#5c4e3c] font-semibold">
                Growing Here ({{ plot.plants.length }})
              </h3>
              @if (hasRipePlants()) {
                <button
                  type="button"
                  (click)="state.foragePlot(plot.id)"
                  class="px-3 py-1 rounded-lg bg-[#9d3f58] text-[#f6f1e7] text-xs font-semibold hover:opacity-90 transition-opacity"
                >
                  Honorable Harvest
                </button>
              }
            </div>

            @if (plot.plants.length === 0) {
              <p class="text-xs text-[#6b5a45] italic">Open soil waiting for its first guild members.</p>
            } @else {
              <div class="flex flex-wrap gap-1.5">
                @for (plant of plot.plants; track plant.uid) {
                  <span class="inline-flex items-center gap-1.5 px-2 py-1 rounded-lg bg-white/85 border border-[#d6c9b2] text-xs">
                    <img
                      [src]="'assets/cutouts/' + plant.speciesId + '.png'"
                      [alt]="speciesMap[plant.speciesId].name"
                      class="w-5 h-5 object-contain shrink-0"
                    />
                    <span class="font-medium">{{ speciesMap[plant.speciesId].name }}</span>
                    <span class="font-mono text-[10px] text-[#5c4e3c]">{{ plant.health }}%</span>
                  </span>
                }
              </div>
            }
          </div>

          <!-- Active Guild Synergies in this Plot -->
          @if (plotSynergies().length > 0) {
            <div class="rounded-xl bg-[#e3f2e6] border border-[#a8d5b3] p-3 space-y-1">
              <div class="text-[10px] font-mono uppercase tracking-wider text-[#1f512b] font-semibold">
                Active Guild Synergies
              </div>
              @for (syn of plotSynergies(); track syn.label) {
                <p class="text-xs text-[#244c2d]">• {{ syn.label }}</p>
              }
            </div>
          }

          <!-- Plant New Layer -->
          <div>
            <h3 class="text-xs font-mono uppercase tracking-wider text-[#5c4e3c] font-semibold mb-2">
              Plant a Guild Neighbor
            </h3>
            <div class="space-y-2">
              @for (spec of speciesList; track spec.id) {
                @let alreadyHere = isPlanted(plot, spec.id);
                <button
                  type="button"
                  [disabled]="alreadyHere"
                  (click)="state.plantSpecies(plot.id, spec.id)"
                  class="w-full text-left p-2.5 rounded-xl border transition-colors flex items-start gap-2.5"
                  [class]="
                    alreadyHere
                      ? 'bg-[#ebe3d3]/60 border-[#ded3be] opacity-55 cursor-not-allowed'
                      : 'bg-white/80 border-[#d6c9b2] hover:border-[#3f6a45] hover:bg-white cursor-pointer'
                  "
                >
                  <div class="w-10 h-10 rounded-lg bg-[#f3ecde] border border-[#dfd2bc] p-0.5 shrink-0 flex items-center justify-center">
                    <img
                      [src]="'assets/cutouts/' + spec.id + '.png'"
                      [alt]="spec.name"
                      class="w-full h-full object-contain"
                    />
                  </div>
                  <div class="min-w-0 flex-1">
                    <div class="flex items-center justify-between gap-2">
                      <span class="font-semibold text-xs text-[#22442c]">{{ spec.name }}</span>
                      <span class="font-mono text-[10px] px-1.5 py-0.5 rounded bg-[#efe7d8] text-[#5c4e3c] shrink-0">
                        L{{ spec.layerOrder }} · {{ layerMeta[spec.layer].label }}
                      </span>
                    </div>
                    <p class="text-[11px] text-[#5d4f3d] mt-1 leading-snug">{{ spec.shortTip }}</p>
                    <p class="text-[10px] font-mono text-[#3f6a45] mt-1">
                      {{ getSuitabilityHint(plot, spec) }}
                    </p>
                  </div>
                </button>
              }
            </div>
          </div>
        </div>
      </div>
    }
  `,
})
export class PlantingMenuComponent {
  readonly state = inject(GameStateService);
  readonly speciesList = SPECIES_LIST;
  readonly speciesMap = SPECIES_MAP;
  readonly layerMeta = LAYER_META;

  readonly hasRipePlants = computed(() => {
    const plot = this.state.selectedPlot();
    const season = this.state.snapshot()?.season;
    if (!plot || !season) return false;
    return plot.plants.some(
      (p) => SPECIES_MAP[p.speciesId].harvestSeasons.includes(season) && !p.harvestedThisSeason
    );
  });

  readonly plotSynergies = computed(() => {
    const plot = this.state.selectedPlot();
    const snap = this.state.snapshot();
    if (!plot || !snap) return [];
    return snap.synergies.filter((s) => s.fromPlotId === plot.id);
  });

  isPlanted(plot: GardenPlot, speciesId: string): boolean {
    return plot.plants.some((p) => p.speciesId === speciesId);
  }

  getSuitabilityHint(plot: GardenPlot, spec: SpeciesDef): string {
    if (spec.sunPreference === 'shade') {
      return plot.sunlight <= 65
        ? '✓ Loves this cool dappled shade!'
        : 'Tip: prefers shadier ground under tall trees.';
    }
    if (spec.nitrogenBoost > 0 && plot.plants.some((p) => SPECIES_MAP[p.speciesId].layer === 'canopy')) {
      return '✓ Will feed nitrogen to the canopy tree here!';
    }
    if (spec.mineralBoost > 0 && plot.plants.some((p) => SPECIES_MAP[p.speciesId].layer === 'canopy')) {
      return '✓ Will mine deep minerals for this guild!';
    }
    if (spec.pollinatorBoost >= 20) {
      return '✓ Summons bees to boost fruit & berry yields.';
    }
    return `Harvests in: ${spec.harvestSeasons.join(', ')}`;
  }
}
