import {
  EcosystemSnapshot,
  GardenPlot,
  PlantInstance,
  QuestProgress,
  Season,
  SynergyLink,
} from './types';
import { SPECIES_MAP } from './data/species';

const SEASONS: Season[] = ['spring', 'summer', 'autumn', 'winter'];

export class EcosystemSim {
  public season: Season = 'spring';
  public year = 1;
  public villageBasket = 24;
  public plots: GardenPlot[] = [];
  public synergies: SynergyLink[] = [];
  public unlockedSpeciesIds = new Set<string>([
    'apple',
    'hazelnut',
    'elderberry',
    'comfrey',
    'lavender',
    'clover',
    'wild_garlic',
    'runner_bean',
  ]);

  public quests: QuestProgress = {
    rowanGuildComplete: false,
    marenHarvestComplete: false,
    taroShadeComplete: false,
    toddlerWalkCount: 0,
  };

  public toddlerWalkActive = false;
  public toddlerChatter: string | null = null;
  public toastMessage: string | null = null;
  private hasForagedOnce = false;
  private hasAdvancedSeason = false;
  private uidCounter = 1;

  constructor() {
    this.initWorldPlots();
    this.recomputeEcology();
  }

  private createPlant(speciesId: string, plotId: string, ageSeasons = 4): PlantInstance {
    return {
      uid: `p_${this.uidCounter++}`,
      speciesId,
      plotId,
      ageSeasons,
      harvestedThisSeason: false,
      overharvested: false,
      health: 85,
    };
  }

  private initWorldPlots(): void {
    this.plots = [
      {
        id: 'sunlit_guild',
        label: 'Sunlit Guild Clearing',
        x: -7.5,
        z: -4.2,
        radius: 2.5,
        baseMoisture: 52,
        baseNitrogen: 46,
        sunlight: 90,
        moisture: 52,
        nitrogen: 46,
        plants: [],
      },
      {
        id: 'berry_edge',
        label: 'Sunny Berry Edge',
        x: 7.4,
        z: -5.4,
        radius: 2.4,
        baseMoisture: 58,
        baseNitrogen: 54,
        sunlight: 85,
        moisture: 58,
        nitrogen: 54,
        plants: [],
      },
      {
        id: 'creekside_shade',
        label: 'Shady Creekside',
        x: -5.8,
        z: 6.2,
        radius: 2.5,
        baseMoisture: 84,
        baseNitrogen: 62,
        sunlight: 45,
        moisture: 84,
        nitrogen: 62,
        plants: [],
      },
      {
        id: 'hearth_meadow',
        label: 'Hearthside Meadow',
        x: 5.8,
        z: 5.5,
        radius: 2.4,
        baseMoisture: 66,
        baseNitrogen: 52,
        sunlight: 82,
        moisture: 66,
        nitrogen: 52,
        plants: [],
      },
      {
        id: 'north_grove',
        label: 'Elder Grove',
        x: 0.4,
        z: -8.8,
        radius: 2.6,
        baseMoisture: 60,
        baseNitrogen: 68,
        sunlight: 70,
        moisture: 60,
        nitrogen: 68,
        plants: [],
      },
    ];

    // Seed an existing, living food forest so the world already feels alive
    this.plots[0].plants.push(this.createPlant('apple', 'sunlit_guild', 8));
    this.plots[1].plants.push(
      this.createPlant('elderberry', 'berry_edge', 6),
      this.createPlant('lavender', 'berry_edge', 4)
    );
    this.plots[2].plants.push(this.createPlant('hazelnut', 'creekside_shade', 10));
    this.plots[3].plants.push(this.createPlant('clover', 'hearth_meadow', 4));
    this.plots[4].plants.push(
      this.createPlant('apple', 'north_grove', 12),
      this.createPlant('clover', 'north_grove', 8),
      this.createPlant('comfrey', 'north_grove', 8),
      this.createPlant('runner_bean', 'north_grove', 4)
    );
  }

  public canPlantInPlot(plotId: string, speciesId: string): { ok: boolean; reason?: string } {
    const plot = this.plots.find((p) => p.id === plotId);
    const spec = SPECIES_MAP[speciesId];
    if (!plot || !spec) return { ok: false, reason: 'Invalid plot or species.' };

    // Allow 1 plant per layer in a plot (except herbaceous can hold 2)
    const sameSpecies = plot.plants.some((p) => p.speciesId === speciesId);
    if (sameSpecies) {
      return { ok: false, reason: `${spec.name} is already growing in this patch.` };
    }

    const sameLayerCount = plot.plants.filter(
      (p) => SPECIES_MAP[p.speciesId].layer === spec.layer
    ).length;
    const maxForLayer = spec.layer === 'herbaceous' ? 2 : 1;
    if (sameLayerCount >= maxForLayer) {
      return {
        ok: false,
        reason: `This patch's ${spec.layer} layer is already full—try another layer or plot!`,
      };
    }

    return { ok: true };
  }

  public plantSpecies(plotId: string, speciesId: string): { ok: boolean; message: string } {
    const check = this.canPlantInPlot(plotId, speciesId);
    if (!check.ok) {
      return { ok: false, message: check.reason || 'Cannot plant here.' };
    }
    const plot = this.plots.find((p) => p.id === plotId)!;
    const spec = SPECIES_MAP[speciesId];
    plot.plants.push(this.createPlant(speciesId, plotId, 1));
    this.recomputeEcology();
    this.evaluateQuests();
    this.toastMessage = `Planted ${spec.name} in ${plot.label}!`;
    return { ok: true, message: this.toastMessage };
  }

  public getRipePlants(plotId: string): PlantInstance[] {
    const plot = this.plots.find((p) => p.id === plotId);
    if (!plot) return [];
    return plot.plants.filter((p) => {
      const spec = SPECIES_MAP[p.speciesId];
      return spec.harvestSeasons.includes(this.season) && !p.harvestedThisSeason;
    });
  }

  public foragePlot(plotId: string): { ok: boolean; gathered: number; message: string } {
    const plot = this.plots.find((p) => p.id === plotId);
    if (!plot) return { ok: false, gathered: 0, message: 'Plot not found.' };

    const ripe = this.getRipePlants(plotId);
    if (ripe.length === 0) {
      return {
        ok: false,
        gathered: 0,
        message: `Nothing ripe to forage in ${plot.label} during ${this.season}.`,
      };
    }

    let gathered = 0;
    const names: string[] = [];
    for (const plant of ripe) {
      const spec = SPECIES_MAP[plant.speciesId];
      const healthFactor = 0.6 + (plant.health / 100) * 0.6;
      const amount = Math.max(2, Math.round(spec.harvestYield * healthFactor));
      gathered += amount;
      plant.harvestedThisSeason = true;
      names.push(spec.name);
    }

    this.villageBasket = Math.min(200, this.villageBasket + gathered);
    this.hasForagedOnce = true;
    this.recomputeEcology();
    this.evaluateQuests();

    this.toastMessage = `Honorable Harvest: gathered +${gathered} abundance (${names.join(', ')}).`;
    return { ok: true, gathered, message: this.toastMessage };
  }

  public advanceSeason(): void {
    const idx = SEASONS.indexOf(this.season);
    const nextIdx = (idx + 1) % SEASONS.length;
    this.season = SEASONS[nextIdx];
    if (nextIdx === 0) {
      this.year += 1;
    }

    // Village consumes a gentle seasonal share; winter draws slightly more from stores
    const seasonalNeed = this.season === 'winter' ? 14 : 8;
    this.villageBasket = Math.max(0, this.villageBasket - seasonalNeed);

    // Mature plants and reset seasonal harvest flags
    for (const plot of this.plots) {
      for (const plant of plot.plants) {
        plant.ageSeasons += 1;
        plant.harvestedThisSeason = false;
      }
    }

    this.hasAdvancedSeason = true;
    this.recomputeEcology();
    this.evaluateQuests();

    const seasonNames: Record<Season, string> = {
      spring: 'Spring arrives—Wild Garlic & blossoms awaken!',
      summer: 'Summer warmth—berries, herbs, and pollinators hum!',
      autumn: 'Autumn harvest—apples and hazelnuts ripen!',
      winter: 'Winter rest—mulch and roots shelter life beneath the frost.',
    };
    this.toastMessage = `Year ${this.year}: ${seasonNames[this.season]}`;
  }

  public recomputeEcology(): void {
    this.synergies = [];

    for (const plot of this.plots) {
      let shadePenalty = 0;
      let nitrogenBonus = 0;
      let mineralBonus = 0;
      let moistureBonus = 0;
      let pollinatorBonus = 0;

      for (const plant of plot.plants) {
        const spec = SPECIES_MAP[plant.speciesId];
        if (spec.castsShadeRadius > 0) {
          shadePenalty += spec.castsShadeRadius * 7.5;
        }
        nitrogenBonus += spec.nitrogenBoost;
        mineralBonus += spec.mineralBoost;
        moistureBonus += spec.moistureRetention;
        pollinatorBonus += spec.pollinatorBoost;
      }

      // Neighboring plots with tall canopy cast light dappled shade too
      for (const other of this.plots) {
        if (other.id === plot.id) continue;
        const dist = Math.hypot(plot.x - other.x, plot.z - other.z);
        if (dist < 10) {
          for (const op of other.plants) {
            const os = SPECIES_MAP[op.speciesId];
            if (os.pollinatorBoost > 15) {
              pollinatorBonus += 8;
            }
          }
        }
      }

      plot.sunlight = Math.max(20, Math.min(100, Math.round(95 - shadePenalty)));
      plot.nitrogen = Math.max(15, Math.min(100, Math.round(plot.baseNitrogen + nitrogenBonus + mineralBonus * 0.4)));
      plot.moisture = Math.max(20, Math.min(100, Math.round(plot.baseMoisture + moistureBonus)));

      // Compute plant health & intra-plot guild synergies
      for (const plant of plot.plants) {
        const spec = SPECIES_MAP[plant.speciesId];
        let score = 70;

        // Sunlight fit
        if (spec.sunPreference === 'shade') {
          score += plot.sunlight <= 65 ? 18 : -10;
        } else if (spec.sunPreference === 'full') {
          score += plot.sunlight >= 55 ? 10 : -8;
        } else {
          score += 10;
        }

        // Fertility & moisture
        score += (plot.nitrogen - 50) * 0.25;
        score += (plot.moisture - 45) * 0.2;
        if (spec.layer === 'canopy' || spec.layer === 'shrub') {
          score += Math.min(12, pollinatorBonus * 0.25);
        }

        plant.health = Math.max(35, Math.min(100, Math.round(score)));
      }

      // Build explicit synergy links within the plot
      const hasTreeOrShrub = plot.plants.find((p) => {
        const l = SPECIES_MAP[p.speciesId].layer;
        return l === 'canopy' || l === 'subcanopy' || l === 'shrub';
      });

      for (const plant of plot.plants) {
        const spec = SPECIES_MAP[plant.speciesId];
        if (hasTreeOrShrub && plant.uid !== hasTreeOrShrub.uid) {
          if (spec.nitrogenBoost >= 18) {
            this.synergies.push({
              fromPlotId: plot.id,
              toPlotId: plot.id,
              fromSpeciesId: plant.speciesId,
              toSpeciesId: hasTreeOrShrub.speciesId,
              type: 'nitrogen',
              label: `${spec.name} fixes nitrogen for ${SPECIES_MAP[hasTreeOrShrub.speciesId].name}`,
            });
          }
          if (spec.mineralBoost >= 18) {
            this.synergies.push({
              fromPlotId: plot.id,
              toPlotId: plot.id,
              fromSpeciesId: plant.speciesId,
              toSpeciesId: hasTreeOrShrub.speciesId,
              type: 'minerals',
              label: `${spec.name} mines deep minerals for ${SPECIES_MAP[hasTreeOrShrub.speciesId].name}`,
            });
          }
          if (spec.pollinatorBoost >= 20) {
            this.synergies.push({
              fromPlotId: plot.id,
              toPlotId: plot.id,
              fromSpeciesId: plant.speciesId,
              toSpeciesId: hasTreeOrShrub.speciesId,
              type: 'pollinators',
              label: `${spec.name} draws pollinators to ${SPECIES_MAP[hasTreeOrShrub.speciesId].name}`,
            });
          }
          if (spec.sunPreference === 'shade' && plot.sunlight <= 68) {
            this.synergies.push({
              fromPlotId: plot.id,
              toPlotId: plot.id,
              fromSpeciesId: hasTreeOrShrub.speciesId,
              toSpeciesId: plant.speciesId,
              type: 'shade',
              label: `${SPECIES_MAP[hasTreeOrShrub.speciesId].name} shelters ${spec.name} in cool shade`,
            });
          }
        }
      }
    }
  }

  private evaluateQuests(): void {
    const sunlit = this.plots.find((p) => p.id === 'sunlit_guild');
    if (sunlit) {
      const ids = new Set(sunlit.plants.map((p) => p.speciesId));
      if (ids.has('apple') && ids.has('clover') && ids.has('comfrey')) {
        this.quests.rowanGuildComplete = true;
      }
    }

    if (this.hasForagedOnce && this.hasAdvancedSeason) {
      this.quests.marenHarvestComplete = true;
    }

    const creekside = this.plots.find((p) => p.id === 'creekside_shade');
    if (creekside && creekside.plants.some((p) => p.speciesId === 'wild_garlic')) {
      this.quests.taroShadeComplete = true;
    }
  }

  public getSnapshot(nearbyTarget: EcosystemSnapshot['nearbyTarget'] = null): EcosystemSnapshot {
    const allPlants = this.plots.flatMap((p) => p.plants);
    const uniqueSpecies = new Set(allPlants.map((p) => p.speciesId)).size;
    const avgHealth =
      allPlants.length > 0
        ? allPlants.reduce((sum, p) => sum + p.health, 0) / allPlants.length
        : 50;

    const forestVitality = Math.min(
      100,
      Math.round(avgHealth * 0.6 + uniqueSpecies * 4 + this.synergies.length * 3)
    );
    const carryingCapacity = Math.max(
      6,
      Math.round(6 + uniqueSpecies * 1.5 + this.synergies.length * 1.2)
    );

    return {
      season: this.season,
      year: this.year,
      villageBasket: this.villageBasket,
      carryingCapacity,
      forestVitality,
      speciesDiversity: uniqueSpecies,
      synergyCount: this.synergies.length,
      unlockedSpeciesIds: Array.from(this.unlockedSpeciesIds),
      plots: this.plots.map((p) => ({
        ...p,
        plants: p.plants.map((pl) => ({ ...pl })),
      })),
      synergies: [...this.synergies],
      quests: { ...this.quests },
      toddlerWalkActive: this.toddlerWalkActive,
      toddlerChatter: this.toddlerChatter,
      toastMessage: this.toastMessage,
      nearbyTarget,
    };
  }
}
