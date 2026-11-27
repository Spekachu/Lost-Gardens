import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  OnDestroy,
  ViewChild,
  inject,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { GameStateService } from './services/game-state.service';
import { HudBarComponent } from './components/hud-bar/hud-bar.component';
import { DialogueBoxComponent } from './components/dialogue-box/dialogue-box.component';
import { PlantingMenuComponent } from './components/planting-menu/planting-menu.component';
import { FieldJournalComponent } from './components/field-journal/field-journal.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    HudBarComponent,
    DialogueBoxComponent,
    PlantingMenuComponent,
    FieldJournalComponent,
  ],
  template: `
    <div class="relative w-screen h-screen overflow-hidden">
      <!-- Fullscreen 3D Three.js Canvas -->
      <div #canvasHost class="w-full h-full cursor-pointer"></div>

      <!-- Top HUD -->
      <app-hud-bar />

      <!-- Toast Feedback Banner -->
      @if (state.feedbackBanner(); as msg) {
        <div class="fixed top-20 left-1/2 -translate-x-1/2 z-30 pointer-events-none px-4">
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

      <!-- Opening Welcome Card -->
      @if (state.showWelcome()) {
        <div class="fixed inset-0 z-50 bg-[#112117]/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div class="parchment-panel max-w-lg w-full p-7 sm:p-8 text-center space-y-4">
            <p class="font-mono text-xs uppercase tracking-[0.2em] text-[#3f6a45] font-semibold">
              An Interactive Food Forest Prototype
            </p>
            <h1 class="font-display text-4xl font-bold text-[#22442c]">Lost Gardens</h1>
            <p class="text-sm text-[#4a3e30] leading-relaxed">
              Step into the boots of a young villager learning to live in balance with a thriving
              permaculture food forest. Talk with the three Elders, discover how plant guilds
              share nitrogen, minerals, and shade, and lead curious toddlers Pip &amp; Milo on a
              foraging walk.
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
                Enter the Glade
              </button>
            </div>
          </div>
        </div>
      }
    </div>
  `,
})
export class AppComponent implements AfterViewInit, OnDestroy {
  @ViewChild('canvasHost', { static: true }) canvasHost!: ElementRef<HTMLDivElement>;
  readonly state = inject(GameStateService);

  ngAfterViewInit(): void {
    this.state.mountEngine(this.canvasHost.nativeElement);
  }

  ngOnDestroy(): void {
    this.state.destroyEngine();
  }

  @HostListener('window:keydown', ['$event'])
  onKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Tab') {
      event.preventDefault();
      this.state.cycleForestSense();
    } else if (event.key === 'Escape') {
      this.state.closePanels();
    }
  }
}
