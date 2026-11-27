import { ElderDef } from '../types';

export const ELDERS: ElderDef[] = [
  {
    id: 'rowan',
    name: 'Elder Rowan',
    title: 'Keeper of Canopy & Guilds',
    x: -4.2,
    z: -1.8,
    cloakColor: 0x3b6944,
    hatColor: 0x6e4f32,
    introLines: [
      'Good morning, little wanderer! Look closely at the young Apple Tree in the Sunlit Guild patch nearby.',
      'In the old cities, people planted single trees on bare grass and wondered why the soil grew tired. Here, we plant in guilds—communities of plants that care for one another.',
      'Try planting White Clover (a nitrogen fixer) and Comfrey (a deep-rooted mineral miner) in the Sunlit Guild plot beside the Apple Tree. Toggle Forest Sense (Tab) to watch their roots and leaves begin to cooperate!',
    ],
    questTitle: 'Complete the Apple Guild',
    questObjective: 'Plant White Clover and Comfrey in the Sunlit Guild plot with the Apple Tree.',
    completedLines: [
      'Marvelous! Turn on Forest Sense and see those glowing threads? The clover is feeding nitrogen into the soil while comfrey draws up deep minerals.',
      'Every layer has a gift to share. When you are ready, Pip and Milo by the hearth would love for you to show them around!',
    ],
    wisdomQuote:
      'A forest is not a collection of competing individuals—it is a neighborhood of mutual gifts.',
  },
  {
    id: 'maren',
    name: 'Elder Maren',
    title: 'Forager & Hearth Keeper',
    x: 4.5,
    z: -3.2,
    cloakColor: 0x8f4739,
    hatColor: 0xc29b61,
    introLines: [
      'Welcome by the hearth, child! Our village does not try to conquer the valley or grow without end—we live within what the forest freely offers.',
      'Walk over to a ripe Elderberry or Apple patch and gather from it. Notice how we practice the Honorable Harvest: we take what nourishes us and leave plenty for birds, insects, and next season.',
      'Try foraging from a ripe plant, then advance the season to see how diverse, perennial harvests keep our village thriving year-round!',
    ],
    questTitle: 'Practice the Honorable Harvest',
    questObjective: 'Forage a ripe harvest from any food forest plot and advance a season.',
    completedLines: [
      'Well done! Look at the Village Basket and Forest Vitality above—when we plant across Spring, Summer, and Autumn, no single plant carries the whole burden.',
      'That is the secret of living in balance: abundance comes from diversity, not from taking everything.',
    ],
    wisdomQuote:
      'Take only what is given, leave enough for the rest of the community of life, and the garden will feed your grandchildren.',
  },
  {
    id: 'taro',
    name: 'Elder Taro',
    title: 'Water & Shade Tender',
    x: -1.6,
    z: 6.4,
    cloakColor: 0x355c7d,
    hatColor: 0x4b6e58,
    introLines: [
      'Listen to the stream, little one. Water and shade are the quiet architects of a food forest.',
      'Switch on Forest Sense and check the Sunlight and Moisture lenses. Under our tall Hazelnut and near the stream bank, the ground stays cool and damp.',
      'Try planting Wild Garlic (Bärlauch) in the Shady Creekside plot—it loves dappled shade and rewards the village with fresh greens every Spring!',
    ],
    questTitle: 'Plant for Shade & Moisture',
    questObjective: 'Plant Wild Garlic in the Shady Creekside plot near the stream.',
    completedLines: [
      'Ha! You already smell it on the breeze, don’t you? Wild garlic turns cool, shady ground that lawn-dwellers ignore into an early spring feast.',
      'Once you learn to read sun, shade, and water, every corner of the land has a purpose.',
    ],
    wisdomQuote:
      'In nature there is no wasted corner—only a microclimate waiting for the right neighbor.',
  },
];

export const TODDLER_QUIPS = [
  'Pip: "Look! A bumblebee!"',
  'Milo: "Can we smell the leaves?"',
  'Pip: "The big tree is like an umbrella!"',
  'Milo: "I found a really good stick!"',
  'Pip: "Wait for me, my legs are tiny!"',
];
