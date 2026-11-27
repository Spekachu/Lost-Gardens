import { Injectable, computed, signal } from '@angular/core';
import { WorldEngine } from '../../engine/WorldEngine';
import { ELDERS } from '../../engine/data/elders';
import {
  ActiveDialogue,
  EcosystemSnapshot,
  ForestSenseLens,
  GardenPlot,
} from '../../engine/types';

@Injectable({ providedIn: 'root' })
export class GameStateService {
  private engine: WorldEngine | null = null;

  readonly snapshot = signal<EcosystemSnapshot | null>(null);
  readonly activeLens = signal<ForestSenseLens>('off');
  readonly activeDialogue = signal<ActiveDialogue | null>(null);
  readonly selectedPlotId = signal<string | null>(null);
  readonly journalOpen = signal<boolean>(false);
  readonly showWelcome = signal<boolean>(true);
  readonly feedbackBanner = signal<string | null>(null);

  readonly selectedPlot = computed<GardenPlot | null>(() => {
    const id = this.selectedPlotId();
    const snap = this.snapshot();
    if (!id || !snap) return null;
    return snap.plots.find((p) => p.id === id) ?? null;
  });

  readonly completedQuestCount = computed(() => {
    const q = this.snapshot()?.quests;
    if (!q) return 0;
    return (
      (q.rowanGuildComplete ? 1 : 0) +
      (q.marenHarvestComplete ? 1 : 0) +
      (q.taroShadeComplete ? 1 : 0)
    );
  });

  private toastTimer: ReturnType<typeof setTimeout> | null = null;

  mountEngine(container: HTMLElement): void {
    if (this.engine) return;
    this.engine = new WorldEngine(container, {
      onSnapshot: (snap) => {
        this.snapshot.set(snap);
        if (snap.toastMessage) {
          this.showToast(snap.toastMessage);
          if (this.engine) this.engine.sim.toastMessage = null;
        }
      },
      onInteractElder: (elderId) => this.openElderDialogue(elderId),
      onInteractPlot: (plotId) => {
        this.activeDialogue.set(null);
        this.journalOpen.set(false);
        this.selectedPlotId.set(plotId);
      },
      onInteractToddlers: () => this.openToddlerDialogue(),
    });
  }

  destroyEngine(): void {
    this.engine?.dispose();
    this.engine = null;
  }

  dismissWelcome(): void {
    this.showWelcome.set(false);
  }

  setForestSense(lens: ForestSenseLens): void {
    this.activeLens.set(lens);
    this.engine?.setForestSense(lens);
  }

  cycleForestSense(): void {
    const order: ForestSenseLens[] = ['off', 'synergies', 'sunlight', 'nitrogen', 'moisture'];
    const idx = order.indexOf(this.activeLens());
    this.setForestSense(order[(idx + 1) % order.length]);
  }

  advanceSeason(): void {
    this.engine?.advanceSeason();
  }

  triggerNearby(): void {
    this.engine?.triggerNearbyInteraction();
  }

  plantSpecies(plotId: string, speciesId: string): void {
    const res = this.engine?.plantInPlot(plotId, speciesId);
    if (res && !res.ok) {
      this.showToast(res.message);
    }
  }

  foragePlot(plotId: string): void {
    const res = this.engine?.foragePlot(plotId);
    if (res && !res.ok) {
      this.showToast(res.message);
    }
  }

  toggleToddlerWalk(active: boolean): void {
    this.engine?.setToddlerWalk(active);
    this.activeDialogue.set(null);
  }

  closePanels(): void {
    this.activeDialogue.set(null);
    this.selectedPlotId.set(null);
    this.journalOpen.set(false);
  }

  toggleJournal(): void {
    const next = !this.journalOpen();
    this.closePanels();
    this.journalOpen.set(next);
  }

  private openElderDialogue(elderId: 'rowan' | 'maren' | 'taro'): void {
    const elder = ELDERS.find((e) => e.id === elderId);
    const snap = this.snapshot();
    if (!elder || !snap) return;

    const isComplete =
      (elderId === 'rowan' && snap.quests.rowanGuildComplete) ||
      (elderId === 'maren' && snap.quests.marenHarvestComplete) ||
      (elderId === 'taro' && snap.quests.taroShadeComplete);

    this.selectedPlotId.set(null);
    this.journalOpen.set(false);
    this.activeDialogue.set({
      speakerName: elder.name,
      speakerTitle: elder.title,
      lines: isComplete ? elder.completedLines : elder.introLines,
      wisdomQuote: elder.wisdomQuote,
      questHint: `${elder.questTitle}: ${elder.questObjective}`,
      isComplete,
      actionType: 'none',
    });
  }

  private openToddlerDialogue(): void {
    const walking = this.snapshot()?.toddlerWalkActive ?? false;
    this.selectedPlotId.set(null);
    this.journalOpen.set(false);
    this.activeDialogue.set({
      speakerName: 'Pip & Milo',
      speakerTitle: 'Curious Village Toddlers',
      lines: walking
        ? [
            'Pip: "We love exploring the food forest with you! Look at all the leaves and bugs!"',
            'Milo: "Should we keep walking, or head back to the warm hearth?"',
          ]
        : [
            'Pip: "Hey! The Elders say you are learning the secrets of the food forest!"',
            'Milo: "Can you take us on a little foraging walk and show us the trees and berries?"',
          ],
      actionLabel: walking ? 'Return Pip & Milo to Hearth' : 'Lead Pip & Milo on a Forest Walk',
      actionType: walking ? 'end-walk' : 'start-walk',
    });
  }

  private showToast(msg: string): void {
    this.feedbackBanner.set(msg);
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.feedbackBanner.set(null), 4200);
  }
}
