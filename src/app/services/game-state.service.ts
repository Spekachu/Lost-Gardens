import { Injectable, computed, signal } from '@angular/core';
import { WorldEngine } from '../../engine/WorldEngine';
import { AmbientAudio } from '../../engine/AmbientAudio';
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
  private audio = new AmbientAudio();
  private lastCompletedCount = 0;

  readonly snapshot = signal<EcosystemSnapshot | null>(null);
  readonly activeLens = signal<ForestSenseLens>('off');
  readonly activeDialogue = signal<ActiveDialogue | null>(null);
  readonly selectedPlotId = signal<string | null>(null);
  readonly journalOpen = signal<boolean>(false);
  readonly showWelcome = signal<boolean>(true);
  readonly soundEnabled = signal<boolean>(false);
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

  readonly nextLesson = computed<{
    elderId: 'rowan' | 'maren' | 'taro';
    elderName: string;
    objective: string;
  } | null>(() => {
    const q = this.snapshot()?.quests;
    if (!q) return null;
    if (!q.rowanGuildComplete) {
      const e = ELDERS[0];
      return { elderId: e.id, elderName: e.name, objective: e.questObjective };
    }
    if (!q.marenHarvestComplete) {
      const e = ELDERS[1];
      return { elderId: e.id, elderName: e.name, objective: e.questObjective };
    }
    if (!q.taroShadeComplete) {
      const e = ELDERS[2];
      return { elderId: e.id, elderName: e.name, objective: e.questObjective };
    }
    return null;
  });

  private toastTimer: ReturnType<typeof setTimeout> | null = null;

  mountEngine(container: HTMLElement): void {
    if (this.engine) return;
    this.engine = new WorldEngine(container, {
      onSnapshot: (snap) => {
        this.snapshot.set(snap);
        const done =
          (snap.quests.rowanGuildComplete ? 1 : 0) +
          (snap.quests.marenHarvestComplete ? 1 : 0) +
          (snap.quests.taroShadeComplete ? 1 : 0);
        if (done > this.lastCompletedCount) {
          this.audio.playQuestComplete();
        }
        this.lastCompletedCount = done;
        if (snap.toastMessage) {
          this.showToast(snap.toastMessage);
          if (this.engine) this.engine.sim.toastMessage = null;
        }
      },
      onInteractElder: (elderId) => this.openElderDialogue(elderId),
      onInteractPlot: (plotId) => {
        this.audio.playTalk();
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
    this.audio.dispose();
  }

  toggleSound(): void {
    const on = this.audio.toggle();
    this.soundEnabled.set(on);
  }

  walkToElder(elderId: 'rowan' | 'maren' | 'taro'): void {
    this.closePanels();
    this.engine?.walkToElder(elderId);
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
    this.audio.playSeason();
    this.engine?.advanceSeason();
  }

  triggerNearby(): void {
    this.engine?.triggerNearbyInteraction();
  }

  plantSpecies(plotId: string, speciesId: string): void {
    const res = this.engine?.plantInPlot(plotId, speciesId);
    if (res?.ok) {
      this.audio.playPlant();
    } else if (res) {
      this.showToast(res.message);
    }
  }

  foragePlot(plotId: string): void {
    const res = this.engine?.foragePlot(plotId);
    if (res?.ok) {
      this.audio.playHarvest();
    } else if (res) {
      this.showToast(res.message);
    }
  }

  toggleToddlerWalk(active: boolean): void {
    this.audio.playTalk();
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

    this.audio.playTalk();
    const isComplete =
      (elderId === 'rowan' && snap.quests.rowanGuildComplete) ||
      (elderId === 'maren' && snap.quests.marenHarvestComplete) ||
      (elderId === 'taro' && snap.quests.taroShadeComplete);

    this.selectedPlotId.set(null);
    this.journalOpen.set(false);
    this.activeDialogue.set({
      speakerName: elder.name,
      speakerTitle: elder.title,
      portraitIds: [`elder_${elder.id}`],
      lines: isComplete ? elder.completedLines : elder.introLines,
      wisdomQuote: elder.wisdomQuote,
      questHint: `${elder.questTitle}: ${elder.questObjective}`,
      isComplete,
      actionType: 'none',
    });
  }

  private openToddlerDialogue(): void {
    this.audio.playTalk();
    const walking = this.snapshot()?.toddlerWalkActive ?? false;
    this.selectedPlotId.set(null);
    this.journalOpen.set(false);
    this.activeDialogue.set({
      speakerName: 'Pip & Milo',
      speakerTitle: 'Curious Village Toddlers',
      portraitIds: ['toddler_pip', 'toddler_milo'],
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
