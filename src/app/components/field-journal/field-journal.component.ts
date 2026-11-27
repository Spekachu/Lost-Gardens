import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GameStateService } from '../../services/game-state.service';
import { LAYER_META, SPECIES_LIST } from '../../../engine/data/species';
import { ELDERS } from '../../../engine/data/elders';

@Component({
  selector: 'app-field-journal',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (state.journalOpen()) {
      <div class="fixed inset-0 z-40 bg-[#121f16]/60 backdrop-blur-sm flex items-center justify-center p-4">
        <div class="parchment-panel max-w-3xl w-full max-h-[85vh] flex flex-col overflow-hidden">
          <div class="p-5 sm:p-6 border-b border-[#dfd2bc] flex items-center justify-between gap-4">
            <div>
              <p class="font-mono text-[10px] uppercase tracking-widest text-[#3f6a45] font-semibold">
                Permaculture Field Journal
              </p>
              <h2 class="font-display text-2xl font-bold text-[#22442c]">
                Notes from the Lost Gardens
              </h2>
            </div>
            <button
              type="button"
              (click)="state.closePanels()"
              class="px-3 py-1.5 rounded-lg bg-[#e8dfce] hover:bg-[#dcd0ba] text-xs font-semibold text-[#2c241b]"
            >
              Close
            </button>
          </div>

          <div class="p-5 sm:p-6 overflow-y-auto space-y-6">
            <!-- Elder Lessons Progress -->
            @if (state.snapshot(); as snap) {
              <div>
                <h3 class="font-display text-lg font-bold text-[#22442c] mb-3">Elder Mentorship</h3>
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  @for (elder of elders; track elder.id) {
                    @let done =
                      (elder.id === 'rowan' && snap.quests.rowanGuildComplete) ||
                      (elder.id === 'maren' && snap.quests.marenHarvestComplete) ||
                      (elder.id === 'taro' && snap.quests.taroShadeComplete);
                    <div
                      class="rounded-xl p-3.5 border text-xs"
                      [class]="
                        done
                          ? 'bg-[#e3f2e6] border-[#9fd1aa] text-[#1f512b]'
                          : 'bg-white/75 border-[#d6c9b2] text-[#362c22]'
                      "
                    >
                      <div class="font-semibold text-sm">{{ elder.name }}</div>
                      <div class="font-mono text-[10px] opacity-80 mb-1.5">{{ elder.questTitle }}</div>
                      <p class="leading-snug">{{ elder.questObjective }}</p>
                      <div class="mt-2 font-mono text-[10px] font-semibold">
                        {{ done ? '✓ Completed' : 'In Progress' }}
                      </div>
                    </div>
                  }
                </div>
              </div>
            }

            <!-- 7 Layers Guide -->
            <div>
              <h3 class="font-display text-lg font-bold text-[#22442c] mb-2">
                The 7 Layers of a Food Forest
              </h3>
              <p class="text-xs text-[#5d4f3d] mb-3">
                Instead of flat rows of a single crop, a food forest mimics a natural woodland—stacking
                edible and helpful plants vertically so sunlight, water, and nutrients are shared.
              </p>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                @for (layer of layers; track layer.order) {
                  <div class="rounded-xl bg-[#efe7d8] border border-[#dfd2bc] p-3">
                    <div class="font-mono text-[11px] font-semibold text-[#22442c]">
                      Layer {{ layer.order }} · {{ layer.label }}
                    </div>
                    <p class="text-xs text-[#4f4334] mt-1">{{ layer.description }}</p>
                  </div>
                }
              </div>
            </div>

            <!-- Species Almanac -->
            <div>
              <h3 class="font-display text-lg font-bold text-[#22442c] mb-3">
                Forest Neighbors Almanac
              </h3>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                @for (spec of speciesList; track spec.id) {
                  <div class="rounded-xl bg-white/80 border border-[#d6c9b2] p-3.5">
                    <div class="flex items-center justify-between gap-2">
                      <span class="font-display font-bold text-sm text-[#22442c]">{{ spec.name }}</span>
                      <span class="font-mono text-[10px] text-[#3f6a45]">{{ spec.roleLabel }}</span>
                    </div>
                    <div class="italic text-[11px] text-[#7a6852]">{{ spec.scientificName }}</div>
                    <p class="text-xs text-[#362c22] mt-2 leading-relaxed">{{ spec.fieldNote }}</p>
                  </div>
                }
              </div>
            </div>
          </div>
        </div>
      </div>
    }
  `,
})
export class FieldJournalComponent {
  readonly state = inject(GameStateService);
  readonly speciesList = SPECIES_LIST;
  readonly elders = ELDERS;
  readonly layers = Object.values(LAYER_META).sort((a, b) => a.order - b.order);
}
