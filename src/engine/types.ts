export type Season = 'spring' | 'summer' | 'autumn' | 'winter';

export type ForestLayer =
  | 'canopy'
  | 'subcanopy'
  | 'shrub'
  | 'herbaceous'
  | 'groundcover'
  | 'root'
  | 'vine';

export type ForestSenseLens = 'off' | 'synergies' | 'sunlight' | 'nitrogen' | 'moisture';

export type SunPreference = 'full' | 'partial' | 'shade';

export interface SpeciesDef {
  id: string;
  name: string;
  scientificName: string;
  layer: ForestLayer;
  layerOrder: number;
  roleLabel: string;
  sunPreference: SunPreference;
  harvestSeasons: Season[];
  harvestYield: number;
  castsShadeRadius: number;
  nitrogenBoost: number;      // positive for nitrogen fixers
  mineralBoost: number;       // positive for dynamic accumulators
  moistureRetention: number;  // positive for living mulch
  pollinatorBoost: number;    // positive for aromatic/flowering plants
  accentColor: string;
  shortTip: string;
  fieldNote: string;
  toddlerQuestion: string;
  toddlerAnswer: string;
}

export interface PlantInstance {
  uid: string;
  speciesId: string;
  plotId: string;
  ageSeasons: number;
  harvestedThisSeason: boolean;
  overharvested: boolean;
  health: number; // 0..100
}

export interface GardenPlot {
  id: string;
  label: string;
  x: number;
  z: number;
  radius: number;
  baseMoisture: number; // 0..100 (higher near stream/swale)
  baseNitrogen: number; // 0..100
  sunlight: number;     // 0..100 computed from nearby canopy
  moisture: number;     // 0..100 computed
  nitrogen: number;     // 0..100 computed
  plants: PlantInstance[];
}

export interface SynergyLink {
  fromPlotId: string;
  toPlotId: string;
  fromSpeciesId: string;
  toSpeciesId: string;
  type: 'nitrogen' | 'minerals' | 'pollinators' | 'shade' | 'mulch';
  label: string;
}

export interface ElderDef {
  id: 'rowan' | 'maren' | 'taro';
  name: string;
  title: string;
  x: number;
  z: number;
  cloakColor: number;
  hatColor: number;
  introLines: string[];
  questTitle: string;
  questObjective: string;
  completedLines: string[];
  wisdomQuote: string;
}

export interface QuestProgress {
  rowanGuildComplete: boolean;
  marenHarvestComplete: boolean;
  taroShadeComplete: boolean;
  toddlerWalkCount: number;
}

export interface ActiveDialogue {
  speakerName: string;
  speakerTitle: string;
  portraitIds?: string[];
  lines: string[];
  wisdomQuote?: string;
  questHint?: string;
  isComplete?: boolean;
  actionLabel?: string;
  actionType?: 'start-walk' | 'end-walk' | 'none';
}

export interface EcosystemSnapshot {
  season: Season;
  year: number;
  villageBasket: number;
  carryingCapacity: number;
  forestVitality: number; // 0..100
  speciesDiversity: number;
  synergyCount: number;
  unlockedSpeciesIds: string[];
  plots: GardenPlot[];
  synergies: SynergyLink[];
  quests: QuestProgress;
  toddlerWalkActive: boolean;
  toddlerChatter: string | null;
  toastMessage: string | null;
  nearbyTarget: {
    type: 'elder' | 'toddler' | 'plot';
    id: string;
    label: string;
  } | null;
}
