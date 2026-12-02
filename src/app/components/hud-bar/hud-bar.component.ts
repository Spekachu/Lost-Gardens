import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GameStateService } from '../../services/game-state.service';
import { ForestSenseLens } from '../../../engine/types';

@Component({
  selector: 'app-hud-bar',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (state.snapshot(); as snap) {
      <div class="pointer-events-none absolute top-0 left-0 right-0 z-20 p-3 sm:p-4 flex flex-wrap items-start justify-between gap-3">
        <!-- Brand & Ecosystem Equilibrium -->
        <div class="pointer-events-auto hud-pill px-4 py-2.5 flex flex-wrap items-center gap-4">
          <div>
            <div class="font-display font-bold text-base tracking-tight text-[#f6f1e7] leading-none">
              Lost Gardens
            </div>
            <div class="font-mono text-[11px] text-[#a9d5b2] mt-1">
              Year {{ snap.year }} · <span class="capitalize">{{ snap.season }}</span>
            </div>
          </div>

          <div class="h-7 w-px bg-white/15 hidden sm:block"></div>

          <div class="flex items-center gap-4 text-xs">
            <div title="Overall ecological health and guild synergy">
              <div class="text-[#c8d8c5] text-[10px] uppercase tracking-wider">Vitality</div>
              <div class="font-mono font-medium text-sm text-[#8ce09d]">{{ snap.forestVitality }}%</div>
            </div>
            <div title="Food gathered mindfully for the village hearth">
              <div class="text-[#c8d8c5] text-[10px] uppercase tracking-wider">Basket</div>
              <div class="font-mono font-medium text-sm text-[#f4c97a]">{{ snap.villageBasket }}</div>
            </div>
            <div title="Villagers sustained in balance by current forest diversity">
              <div class="text-[#c8d8c5] text-[10px] uppercase tracking-wider">Village</div>
              <div class="font-mono font-medium text-sm text-[#f6f1e7]">{{ snap.carryingCapacity }} kin</div>
            </div>
            <div title="Elder mentorship lessons completed">
              <div class="text-[#c8d8c5] text-[10px] uppercase tracking-wider">Lessons</div>
              <div class="font-mono font-medium text-sm text-[#9bd4f5]">{{ state.completedQuestCount() }}/3</div>
            </div>
          </div>
        </div>

        <!-- Forest Sense & Actions -->
        <div class="pointer-events-auto flex flex-wrap items-center gap-2">
          <div class="hud-pill p-1 flex items-center gap-1" role="group" aria-label="Forest Sense Lenses">
            <span class="px-2 text-[10px] font-mono uppercase tracking-wider text-[#a9d5b2] hidden md:inline">
              Forest Sense
            </span>
            @for (lens of lenses; track lens.id) {
              <button
                type="button"
                (click)="state.setForestSense(lens.id)"
                class="px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors"
                [class]="
                  state.activeLens() === lens.id
                    ? 'bg-[#6ac9a2] text-[#112418] font-semibold'
                    : 'text-[#e7dec8]/85 hover:bg-white/10'
                "
              >
                {{ lens.label }}
              </button>
            }
          </div>

          <button
            type="button"
            (click)="state.advanceSeason()"
            class="hud-pill px-3.5 py-2 text-xs font-semibold text-[#f4c97a] hover:bg-[#2a3f30] transition-colors cursor-pointer"
            title="Advance to the next season to watch plants grow and fruit"
          >
            Next Season →
          </button>

          <button
            type="button"
            (click)="state.toggleJournal()"
            class="hud-pill px-3.5 py-2 text-xs font-semibold text-[#f6f1e7] hover:bg-[#2a3f30] transition-colors cursor-pointer"
          >
            Field Journal
          </button>

          <button
            type="button"
            (click)="state.toggleSound()"
            class="hud-pill px-3 py-2 text-xs font-semibold transition-colors cursor-pointer"
            [class]="state.soundEnabled() ? 'text-[#8ce09d]' : 'text-[#c8d8c5]/75 hover:text-[#f6f1e7]'"
            [title]="state.soundEnabled() ? 'Mute ambient woodland soundscape' : 'Enable cozy woodland ambience & chimes'"
          >
            {{ state.soundEnabled() ? '🔊 Sound' : '🔇 Sound' }}
          </button>
        </div>

        <!-- Subtle Clickable Next-Lesson Breadcrumb Pill -->
        @if (!state.showWelcome() && state.nextLesson(); as lesson) {
          <div class="w-full flex justify-start">
            <button
              type="button"
              (click)="state.walkToElder(lesson.elderId)"
              class="pointer-events-auto hud-pill px-3 py-1.5 text-[11px] text-[#f6f1e7]/95 hover:bg-[#273e2e] transition-colors flex items-center gap-2 max-w-md text-left cursor-pointer"
              title="Click to walk over to this Elder"
            >
              <span class="w-4 h-4 rounded-full bg-[#e6a82e] text-[#17281d] font-mono font-bold text-[10px] flex items-center justify-center shrink-0">
                !
              </span>
              <span class="truncate">
                <strong class="text-[#f4c97a]">{{ lesson.elderName }}:</strong> {{ lesson.objective }}
              </span>
            </button>
          </div>
        }
      </div>
    }
  `,
})
export class HudBarComponent {
  readonly state = inject(GameStateService);

  readonly lenses: Array<{ id: ForestSenseLens; label: string }> = [
    { id: 'off', label: 'Off' },
    { id: 'synergies', label: 'Guilds' },
    { id: 'sunlight', label: 'Sun' },
    { id: 'nitrogen', label: 'Nitrogen' },
    { id: 'moisture', label: 'Moisture' },
  ];
}
