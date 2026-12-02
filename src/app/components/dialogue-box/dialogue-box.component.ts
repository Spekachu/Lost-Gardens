import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GameStateService } from '../../services/game-state.service';

@Component({
  selector: 'app-dialogue-box',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (state.activeDialogue(); as dlg) {
      <div class="fixed inset-x-0 bottom-5 z-30 flex justify-center px-4 pointer-events-none">
        <div class="pointer-events-auto parchment-panel max-w-xl w-full p-5 sm:p-6">
          <div class="flex items-start justify-between gap-4">
            <div class="flex items-center gap-3 min-w-0">
              @if (dlg.portraitIds?.length) {
                <div class="flex -space-x-2 shrink-0">
                  @for (pid of dlg.portraitIds; track pid) {
                    <div class="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#efe7d8] border border-[#d6c6a8] p-1 flex items-center justify-center shadow-sm overflow-hidden">
                      <img
                        [src]="'assets/cutouts/' + pid + '.png'"
                        [alt]="dlg.speakerName"
                        class="w-full h-full object-contain"
                      />
                    </div>
                  }
                </div>
              }
              <div class="min-w-0">
                <h2 class="font-display text-xl font-bold text-[#22442c] truncate">{{ dlg.speakerName }}</h2>
                <p class="font-mono text-xs text-[#6b5a45] truncate">{{ dlg.speakerTitle }}</p>
              </div>
            </div>
            <button
              type="button"
              (click)="state.closePanels()"
              class="text-xs font-medium px-2.5 py-1 rounded-lg bg-[#e8dfce] hover:bg-[#dcd0ba] text-[#2c241b] transition-colors shrink-0 cursor-pointer"
            >
              Close
            </button>
          </div>

          <div class="mt-3.5 space-y-2.5 text-sm leading-relaxed text-[#362c22]">
            @for (line of dlg.lines; track $index) {
              <p>{{ line }}</p>
            }
          </div>

          @if (dlg.questHint) {
            <div
              class="mt-4 px-3.5 py-2.5 rounded-xl text-xs border"
              [class]="
                dlg.isComplete
                  ? 'bg-[#e2f2e5] border-[#9fd1aa] text-[#1f512b]'
                  : 'bg-[#efe6d4] border-[#d6c6a8] text-[#554229]'
              "
            >
              <span class="font-semibold">{{ dlg.isComplete ? 'Lesson Complete ✓ — ' : 'Elder Lesson: ' }}</span>
              {{ dlg.questHint }}
            </div>
          }

          @if (dlg.wisdomQuote) {
            <blockquote class="mt-3 pt-3 border-t border-[#e0d4be] italic text-xs text-[#5d4f3d]">
              “{{ dlg.wisdomQuote }}”
            </blockquote>
          }

          @if (dlg.actionType === 'start-walk' || dlg.actionType === 'end-walk') {
            <div class="mt-4 flex justify-end">
              <button
                type="button"
                (click)="state.toggleToddlerWalk(dlg.actionType === 'start-walk')"
                class="px-4 py-2 rounded-xl bg-[#22442c] text-[#f6f1e7] text-xs font-semibold hover:bg-[#2e5a3b] transition-colors"
              >
                {{ dlg.actionLabel }}
              </button>
            </div>
          }
        </div>
      </div>
    }
  `,
})
export class DialogueBoxComponent {
  readonly state = inject(GameStateService);
}
