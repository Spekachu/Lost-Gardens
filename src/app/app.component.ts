import {
  Component,
  ElementRef,
  HostListener,
  OnDestroy,
  ViewChild,
  inject,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { GameStateService } from './services/game-state.service';
import { HudBarComponent } from './components/hud-bar/hud-bar.component';
import { DialogueBoxComponent } from './components/dialogue-box/dialogue-box.component';
import { PlantingMenuComponent } from './components/planting-menu/planting-menu.component';
import { FieldJournalComponent } from './components/field-journal/field-journal.component';
import { StorybookViewComponent } from './components/storybook-view/storybook-view.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    HudBarComponent,
    DialogueBoxComponent,
    PlantingMenuComponent,
    FieldJournalComponent,
    StorybookViewComponent,
  ],
  template: `
    <div class="flex flex-col w-screen h-screen overflow-hidden bg-[#13261b]">
      <!-- Dedicated Non-Overlapping Top Mode Bar -->
      <div class="shrink-0 z-50 bg-[#14291d] border-b border-white/10 px-3 sm:px-5 py-2 flex flex-wrap items-center justify-between gap-2">
        <span class="font-display font-bold text-sm tracking-tight text-[#f6f1e7]">
          Lost Gardens
        </span>

        <div class="inline-flex items-center rounded-xl bg-black/25 p-0.5 border border-white/10">
          <button
            type="button"
            (click)="setMode('storybook')"
            class="px-3 py-1 rounded-lg text-xs font-semibold transition-colors"
            [class]="
              mode() === 'storybook'
                ? 'bg-[#6ac9a2] text-[#102418]'
                : 'text-[#e7dec8]/85 hover:bg-white/10'
            "
          >
            2.5D Pop-Up Storybook
          </button>
          <button
            type="button"
            (click)="setMode('glade3d')"
            class="px-3 py-1 rounded-lg text-xs font-semibold transition-colors"
            [class]="
              mode() === 'glade3d'
                ? 'bg-[#6ac9a2] text-[#102418]'
                : 'text-[#e7dec8]/85 hover:bg-white/10'
            "
          >
            3D Glade
          </button>
        </div>
      </div>

      <!-- Main Stage Area (never occluded by top bar) -->
      <div class="relative flex-1 min-h-0 overflow-hidden">
        <!-- MODE 1: 2.5D Illustrated Pop-Up Storybook -->
        @if (mode() === 'storybook') {
          <app-storybook-view />
        }

        <!-- MODE 2: Fullscreen 3D Three.js Glade -->
        <div [class.hidden]="mode() !== 'glade3d'" class="relative w-full h-full">
          <div #canvasHost class="w-full h-full cursor-pointer"></div>

          <!-- Top HUD -->
          <app-hud-bar />

          <!-- Toast Feedback Banner -->
          @if (state.feedbackBanner(); as msg) {
            <div class="absolute top-20 left-1/2 -translate-x-1/2 z-30 pointer-events-none px-4">
              <div class="hud-pill px-4 py-2 text-xs sm:text-sm font-medium text-[#f6f1e7] text-center">
                {{ msg }}
              </div>
            </div>
          }

        <!-- Toddler Chatter Bubble during Forest Walk -->
        @if (state.snapshot()?.toddlerWalkActive && state.snapshot()?.toddlerChatter; as chatter) {
          <div class="fixed left-4 bottom-20 z-20 max-w-sm pointer-events-none">
            <div class="parchment-panel px-4 py-2.5 text-xs text-[#2c241b]">
              <span class="font-mono text-[10px] uppercase tracking-wider text-[#9d3f58] font-semibold block mb-0.5">
                Forest Walk
              </span>
              {{ chatter }}
            </div>
          </div>
        }

        <!-- Nearby Interaction Prompt -->
        @if (
          !state.showWelcome() &&
          !state.activeDialogue() &&
          !state.selectedPlot() &&
          !state.journalOpen() &&
          state.snapshot()?.nearbyTarget;
          as nearby
        ) {
          <div class="fixed bottom-6 left-1/2 -translate-x-1/2 z-20">
            <button
              type="button"
              (click)="state.triggerNearby()"
              class="hud-pill px-5 py-2.5 text-sm font-semibold text-[#f6f1e7] hover:bg-[#2a4232] transition-colors flex items-center gap-2.5"
            >
              <span class="font-mono text-xs px-1.5 py-0.5 rounded bg-[#6ac9a2] text-[#102418]">E</span>
              <span>{{ nearby.label }}</span>
            </button>
          </div>
        }

        <!-- Subtle Bottom-Left Controls Hint -->
        @if (!state.showWelcome()) {
          <div class="fixed bottom-4 left-4 z-10 hidden md:block pointer-events-none">
            <div class="hud-pill px-3 py-1.5 font-mono text-[11px] text-[#d5e3d3]/85">
              WASD / Click to walk · E to interact · Tab for Forest Sense · Scroll to zoom
            </div>
          </div>
        }

        <!-- Panels -->
        <app-dialogue-box />
        <app-planting-menu />
        <app-field-journal />

        <!-- Opening Welcome Card for 3D Glade -->
        @if (state.showWelcome()) {
          <div class="fixed inset-0 z-40 bg-[#112117]/70 backdrop-blur-sm flex items-center justify-center p-4">
            <div class="parchment-panel max-w-lg w-full p-7 sm:p-8 text-center space-y-4">
              <p class="font-mono text-xs uppercase tracking-[0.2em] text-[#3f6a45] font-semibold">
                3D Food Forest Glade
              </p>
              <h2 class="font-display text-3xl font-bold text-[#22442c]">Explore the Village</h2>
              <p class="text-sm text-[#4a3e30] leading-relaxed">
                Walk through the sunlit clearing as a young villager, talk with the three Elders,
                toggle Forest Sense to see guild synergies in 3D, and lead toddlers Pip &amp; Milo on
                a foraging walk.
              </p>

              <div class="grid grid-cols-3 gap-2 pt-2 text-left text-[11px] font-mono text-[#4f4334]">
                <div class="rounded-xl bg-[#efe7d8] p-2.5 border border-[#dfd2bc]">
                  <strong class="block text-[#22442c]">Move</strong>
                  WASD or Click ground
                </div>
                <div class="rounded-xl bg-[#efe7d8] p-2.5 border border-[#dfd2bc]">
                  <strong class="block text-[#22442c]">Interact</strong>
                  Press E or click Elders/Plots
                </div>
                <div class="rounded-xl bg-[#efe7d8] p-2.5 border border-[#dfd2bc]">
                  <strong class="block text-[#22442c]">Forest Sense</strong>
                  Press Tab to see guilds
                </div>
              </div>

              <div class="pt-3">
                <button
                  type="button"
                  (click)="state.dismissWelcome()"
                  class="px-7 py-3 rounded-xl bg-[#22442c] text-[#f6f1e7] font-semibold text-sm hover:bg-[#2f5b3c] transition-colors shadow-md"
                >
                  Enter the 3D Glade
                </button>
              </div>
            </div>
          </div>
        }
        </div>
      </div>
    </div>
  `,
})
export class AppComponent implements OnDestroy {
  @ViewChild('canvasHost', { static: true }) canvasHost!: ElementRef<HTMLDivElement>;
  readonly state = inject(GameStateService);
  readonly mode = signal<'storybook' | 'glade3d'>('storybook');
  private mounted3d = false;

  setMode(next: 'storybook' | 'glade3d'): void {
    this.mode.set(next);
    if (next === 'glade3d' && !this.mounted3d) {
      this.mounted3d = true;
      setTimeout(() => {
        this.state.mountEngine(this.canvasHost.nativeElement);
      }, 0);
    }
  }

  ngOnDestroy(): void {
    this.state.destroyEngine();
  }

  @HostListener('window:keydown', ['$event'])
  onKeyDown(event: KeyboardEvent): void {
    if (this.mode() !== 'glade3d') return;
    if (event.key === 'Tab') {
      event.preventDefault();
      this.state.cycleForestSense();
    } else if (event.key === 'Escape') {
      this.state.closePanels();
    }
  }
}
