/* MH3U Database - offline Monster Hunter 3 Ultimate (3DS, USA) database with the look of the
   Gathering Hall Studios apps (MHGU Database). Plain JS, no dependencies, works from file://. */
'use strict';
const DB = window.DB;
const LANGS = Object.keys(DB.langs);

// ---------------------------------------------------------------- UI strings (English)
const T = {
  app: 'MH3U Database',
  monsters: 'Monsters',
  weapons: 'Weapons',
  armor: 'Armor',
  items: 'Items',
  decos: 'Decorations',
  skills: 'Skills',
  settings: 'Settings',
  install: 'App', installApp: 'Install the app', installSub: 'Home screen icon, full screen, works offline', installed: 'App installed',
  installIOS: 'To use it as an app on iPhone or iPad: in Safari tap Share, then Add to Home Screen. It opens full screen and works offline.',
  installOther: 'To use it as an app: in the browser menu choose Install app or Add to Home screen. It opens full screen and works offline.',
  about: 'About',
  other: 'Other',
  search: 'Search',
  noResults: 'No results',
  summary: 'Summary',
  damage: 'Damage',
  tapPart: 'Tap a part of the monster or a row of the table',
  hidParts: l => `Striped when selected: ${l}, hidden by other parts in the drawing (where their hitboxes lie).`,
  lr: 'Low Rank',
  hr: 'High Rank', g: 'G Rank',
  status: 'Status',
  traps: 'Traps', capAt: 'Capturable at Health', weakAt: 'Limps at Health', lowR: 'LR', highR: 'HR', gR: 'G', weakNote: 'Share of the monster\'s maximum Health, by quest rank (em_status block +0xB8, read in the running game on a Great Jaggi quest): at or below the first value it can be captured (the check behind Capture Guru\'s map sign, 0x845d9c); at or below the second it turns weak, limps and heads off to rest (0x82c4c8, 0x852450).',
  breaks: 'Breakable parts',
  hp: 'HP',
  hpBase: 'Base HP',
  hpVillage: 'Village',
  hpCity: 'City',
  part: 'Part',
  cut: 'Cut',
  impact: 'Impact',
  shot: 'Shot',
  ko: 'KO',
  immune: 'Immune',
  initial: 'Initial',
  increase: 'Increase',
  max: 'Max',
  duration: 'Duration',
  decay: 'Decay',
  normal: 'Normal',
  enraged: 'Enraged',
  tired: 'Exhausted',
  attempt: 'Capture',
  brk: 'breakable',
  sev: 'severable',
  noData: 'No data',
  poisonDmg: 'total damage',
  materials: 'Materials',
  chance: 'Est. chance',
  chanceNote: 'Estimated chance to get the material from one hunt (carves, capture, breaks and rewards), from the disc data.',
  attack: 'Attack',
  affinity: 'Affinity',
  element: 'Element',
  sharpness: 'Sharpness',
  sharpUp: 'with Sharpness +1',
  slots: 'Slots',
  rarity: 'Rarity',
  phial: 'Phial', shelling: 'Shelling', size: 'Base size',
  defense: 'Defense',
  gender: 'Gender',
  male: 'Male',
  female: 'Female',
  both: 'Both',
  class: 'Class',
  blade: 'Blademaster',
  gun: 'Gunner',
  bothCls: 'Both',
  create: 'Create',
  upgrade: 'Upgrade',
  upgradesFrom: 'Upgrades from', alsoFrom: 'Also upgrades from',
  upgradesTo: 'Upgrades into',
  capacity: 'Capacity',
  levels: 'Levels',
  level: 'Level',
  usedIn: 'Used in',
  source: 'Obtained from',
  activations: 'Activations',
  armorPieces: 'Armor pieces',
  points: 'points',
  hidden: 'hidden (needs Awaken)',
  none: 'None',
  language: 'Game data language',
  all: 'All',
  set: 'Set',
  pieces: 'pieces',
  g_m: 'Monster materials',
  g_gen: 'Ores and gathering',
  g_oth: 'Other items',
  g_coin: 'Coins and tickets',
  sec: 's',
  every: 'every',
  aboutText: 'Unofficial offline database for Monster Hunter 3 Ultimate (Nintendo 3DS, USA release). Every value comes from the game files of the cartridge (code.bin and the romfs archives), read with help from the community decompilation (mh3u-decomp).',
  repoText: 'Source code, data extraction tools and notes on how every value was found:', repoUrl: 'https://github.com/SShikari-hue/MH3U-database',
  styleText: 'Look and screen layout follow the Gathering Hall Studios apps (MHGU Database, MHWorld Database), open source projects under the MIT license.',
  legal: 'Fan project, not affiliated with Capcom. Monster Hunter and the monster names, icons and images are © CAPCOM.',
  dataVer: 'Data built on',
  recoil: 'Recoil',
  deviation: 'Deviation',
  devDir: ['','Left','Right','Both'],
  devLv: ['slight','strong'],
  asb: 'Armor Set Builder',
  newVersion: 'A new version of the database is available.', reload: 'Reload',
  shopRot: 'Rotating stock', rotNoFlag: 'Counter', rotFlag: 'From story phase 40, counter', rotNote: 'The shop of Granny Go-to in Port Tanzia (the game picks this list when the NPC talked to is kind 0x4D, row 77 of its NPC name table; 5 is the village\'s Gal with the Goods, 0x32 / 0x59 the Guild Store Clerks). Her stock rotates: a value of the save (+0x6EE2, set from the date and time when the hunter is created, 0x999478 / 0x5ab7bc; no other writer found) mod 100 picks one of five lists, with other cut points once progress flag 0x54 is set: that flag is the one that opens village story phase 40, so the second set of lists applies from phase 40 on (%p) (code 0x5e3e98 / 0xa33f00, phase list 0xbffdb8). Prices are the items\' buy prices.', nothingCaught: 'Nothing', hhSrc: '(X, A, X+A)', hhSongs: 'Songs', hhAgain: 'Played again', hhInstant: 'Instant', hhHeal: 'Heals %a HP each time; 1 in 4 (1 in 3 with Horn Maestro) performances heal %b instead (%t)', hhMaestro: 'Horn Maestro', hhSongsNote: 'The songs whose notes are all among this horn\'s three colours, with the effect text of the game, the text when the song is played again while active, and the duration first play / replay (with Horn Maestro after it). Song table 0xba54ea, effects 0xba5616 / 0xba5804, durations 0xba5662 (frames at 30 per second).', condEvent: '+ a story event', moga: 'Moga Woods', mogaSmall: 'Small monsters', mogaLarge: 'Large monsters', mogaNote: 'After a free hunt in Moga Woods the village pays Resources for the monsters hunted there: large monsters one amount when slain and another when captured (slain / captured), small monsters per kill. With each target the game\'s own description, which lists its spoils, and when it appears. Most large monsters come to Moga Woods once a given village quest is completed: completing it sets that monster\'s unlock flag (progress flags 0x302-0x31C, set by 0x636778 when the quest ends). The small monsters marked with a phase need progress flag 0x1F, the flag that opens village story phase 12. Tables 0xb02046 / 0xb0209a (the same layout as Tri\'s hunt pay), availability 0xb0217a / 0xb021ce, read by 0x5f6960: a story phase when its mask is 3, else a progress flag of the save.', mogaFlag: 'Progress flag', mogaQuest: q => `After completing: ${q}`, flagWord: 'flag', awards: 'Awards', awardsNote: 'The 44 Guild Card awards with the condition the game checks for each. Tick the ones you have: they are saved in this browser.',
  awCondition: 'How to earn it', awEarned: 'Earned', awGot: 'Marked as earned', awNotGot: 'Marked as not earned',
  awQuest1: 'Clear this quest', awQuests: 'Clear all these %n quests', awArena: 'Clear every Arena quest',
  awCombos: 'Combine %n different recipes', awFarm: 'Raise all four Farm sections to level 3', awItems: 'Have %k of these %n items in the item box at once',
  awFleet: 'All three fleet boats at level 2 or more', awChacha: 'Collect every mask and dance of Cha-Cha',
  awChachaLv: 'Raise Cha-Cha to level %n', awCrown: 'A large crown (silver or gold) for every monster below', awArenaRank: 'Earn Rank A in the Arena',
  awCapture: 'Capture every monster below', awNotes: 'Combine %n different recipes and fill the Hunter\'s Notes of all %m monsters',
  awEquip: 'Own %k of these %n pieces of equipment', awGold: 'The gold large crown for every monster below', awMini: 'The gold miniature crown for every monster below',
  awSource: 'Names and descriptions from the game\'s Guild Card texts; conditions from MH3U\'s award check (0x898d7c) and card refresh (0x5de508), as decoded for the MHTri -> MH3U save converter.', awHunt: 'Hunt (slay or capture) this monster at least once', awItemsSeen: 'See %k of these %n items in the item log', awDup: (it, n, t) => `(the game’s list, 0xc06cd0, has ${it} ${n} times, so these items fill all its ${t} entries)`, awCanteen: 'Unlock every canteen ingredient', awResources: 'Earn 1,000,000 Resources in total', awPoogie: 'Get every Poogie costume', awEquipSet: '5 armor pieces of every kind and 10 final weapons of every weapon type', awOther: 'Given by other game code (story or special events), not by the award check.',
  shops: 'Shops', argosyCom: 'Resource trade', argosyComNote: 'Items the village takes in trade for Resources, with the Resources each one gives and the story phase that adds it (table at 0xb01ef6, the same village buyer rows as Tri\'s item_price_get).', shops3uNote: 'What the village and Port Tanzia shops sell, grouped by the story phase that adds each item (the condition stored with it on the cartridge); the quests are the key quests that open the phase.', storyPhase: 'Story phase', shopVillage: 'Village', shopCity: 'City', shopHunt: 'Moga Woods', online: 'online', onlineExtra: 'Online only',
  condStart: 'From the start', condCityStart: 'From the first visit', condCityEarly: 'Early in the city', condStory: 'Village story', condStoryEarly: n => `Village story, opening (stage ${n} of 6)`, condAfter: 'After', condAnyOf: (n, l) => `Any ${n} of: ${l}`,
  shopsNote: 'What each shop sells and when: the unlock condition of every row, from the game\'s shop tables. A condition is a set of progress flags; the quests that raise them come from the game\'s progression code (village: clearing key and urgent quests and some story scenes, city: the key quests of each band, its urgent quest and the hunter rank). In the city the weapons and armor are those of the Armory Clerk (online), in the village those of the Outfitter.',
  huntNote: 'After a free hunt in Moga Woods the monsters hunted and captured there are counted, and when you report the village pays Resources for them (the counts stop at 99). Large monsters pay one amount when hunted and another when captured; small monsters pay per kill. Tap a monster for what it drops there.',
  argosy: 'Argosy', argGoods: 'Goods', argPayTrade: 'Trade value', argPayRare: 'Rare Trade value', argWantable: 'can be wanted (×1.5)', argUnlock: 'Unlocks once', argUnlocks: 'Unlocks', argUnlocksNote: 'Everything the Rare Trade unlocks once instead of selling an item: each one is bought a single time, then it leaves the list. With the land that offers it, its price in Rare Trade commodities, when it appears and the unlock it needs first.', argNeeds: 'needs',
  argNote: 'The Argosy stays in the village 4 days, then sails for 4–5, 5–7 or 6–9 days when it stops in one, two or three lands (the same stay table as Tri); a Voyage Aid handed over shortens the absence (%a, as the items\' own descriptions say). Request Stopovers picks the lands; each one opens with the progress shown under its name. Each land has its own offers in both trades.',
  argTradeNote: 'Trade: pay with the goods of the Goods tab. An offer costs its base price (shown) at a rate rolled for every offer at each visit: 120 %, 100 % or 80 % (10, 80 and 10 in a hundred; in three visits out of ten 30, 60 and 10: the table that follows the offer lists, 0xb9b43a). Up to four goods are wanted at each visit and count 150 % (code 0x60f690).',
  argRareNote: 'Rare Trade: fixed prices, paid with the commodities of the Goods tab. The rows marked “%u” are not items: the trade unlocks them once (hunting boat upgrades, Poogie costumes, Smithy codices, Cha-Cha and Kayamba tomes, dances, masks).',
  argGoodsNote: 'What each good is worth when you pay with it: Trade goods 0xb9ae58 (with the flag that lets the Captain want them), Rare Trade commodities 0xb9aed6. Offers: 6 lists at 0xb9b44c, the same rows as Tri\'s lb_barter tables.',
  mw: 'Moga Woods', mwHunted: 'Hunted', mwCaptured: 'Captured', mwKilled: 'Killed', mwVariant: 'Rare variant', mwPay: 'Hunt pay', rolls: n => n === 1 ? '1 roll' : `${n} rolls`,
  mwNote: 'Each kill in a Moga Woods free hunt rolls the monster\'s table into the hunt\'s reward box, which you take in the village: a large monster 2 times when hunted and 4 times, on its capture table, when captured; a small monster once, on a second table for its rare variant (rolled when it appears). The chance is per roll; the rest of the table gives nothing, and nothing is rolled once the monster\'s count passes 99. From em_set_kill_record in the decompilation and the PAL main.dol.',
  resUnit: 'Res', events: 'Events', eventQ: 'Event quest', onlineArena: 'Online Arena', mainRewards2: 'Main rewards, second row', evRestr: 'Requirement', evNoChance: 'event',
  evNote: 'Event quests and the online Arena quests (Grudge Match) were downloaded from Capcom\'s servers and are not on the disc. These are the reconstructions of the MH3SP fan server project, rebuilt from videos of the original events: names, texts, monsters, maps and reward items are what the videos show, but the reward chances are not known (the game never shows them), so none is given here, and some requirements may differ from the originals. In English only. The supply box comes from the disc\'s supply lists.',
  evQuestNote: (f, u) => `Reconstruction by the MH3SP project (file “${esc(f)}” in <a href="${u}" target="_blank" rel="noopener">its event folder</a>), from videos of the original event: reward chances unknown, details may differ.`, decorSrc: 'The furnishing this genre gives when its research reaches 100 points',
  noSource: { 47: 'No source on the disc: none of the supply boxes on the disc holds it (its description calls it a supply item), and no other table or code that hands items over names it.' },
  otherWays: 'Other ways to get it', comboFail: 'A failed combination', unlimited: 'Never runs out: loading it uses none (Unlimited shots)',
  spitCook: m => `Cook ${m} on a spit`, spitStage: { 1: 'Take it off at the early stage', 2: 'Take it off at the right moment', 4: 'Leave it on too long' }, spitFrames: 'frames', spitOut: '5 frames earlier and 10 longer with Outdoorsman',
  farmExtra: 'Also from this section', farmFiller: 'A missed harvest gives this instead of the goods', farmTrap: t => `With ${t} as the boost, per harvest`, farmTrapSub: 'Per harvest with this boost item',
  grade3: n => ` (${n}% at grade 3)`, grade3only: ' at grade 3 only', supply: 'Supply box', supDrop: 'Supply drop during the quest', supplyIn: 'In the supply box', supMany: n => `In the supply box of ${n} quests.`, forged: 'Forged at the Smithy',
  supNote: 'From the quest\'s supply list in the PAL main.dol (quest_entry_setup in the decompilation). In the city the box holds a share for every hunter, summed here; the supply drops arrive during the quest (timed, or late in it).',
  hunted: 'Hunted', captured: 'Captured', perKill: 'per kill', shopSold: 'Sold in shops',
  vbuy: 'Resource value', breakSrc: 'Part break', farm: 'Farm', farmGoods: 'Goods', farmBoost: 'Boost items', farmNote: 'What each farm section can grow with its price in Resources per cycle, and the items that boost the section (the game\'s farm tables).',
  fleet: 'Fishing Fleet', fleetFish: 'Fishing', fleetTreasure: 'Treasure', fleetHunt: 'Hunting', days: 'days', resources: 'Resources', fleetNote: 'The voyages of the fleet with their days and cost in Resources. A voyage draws 4 times from its table (the day\'s forecast can change it to 3, 5 or 6); the chance is per draw. Some voyages switch to a second table later in the story. The game picks the table with its story phase check (0x5e0214) called with 0x1F: that 0x1F is not a flag but the number of a village story phase, 31, which the game reaches when progress flag 0x48 is set, the step that follows the key quests named under each voyage (code 0x60b424, phase list 0xbffdb8).', fleetLater: 'Second table, from village story phase 31',
  fleetForecast: 'Forecasts', fcBoats3: '3 boats', fcBoats12: '1–2 boats', fcRegion: '(destination)', fcSaid: 'Forecast', fcEffectH: 'Effect', fcNote: 'Every day each boat draws one of these forecasts, with the chances of the column for the size of the fleet, and the fishermen say it. The (destination) is drawn too, among the fishing and treasure voyages the fleet can pick. The draws of a voyage depend on the forecast of the day it sets out. Weights 0xb9a9d4 and sayings from the game; every effect is checked in MH3U\'s code: the haul code 0x60b424 (forecasts 1st-4th and "any voyage"), the voyage length 0x5f9df4 and the voyage menu 0x601214 / 0x5fa214.',
  fcEffect: ['Always 5 draws instead of 4 on a voyage to that destination', 'On a voyage to that destination: 6 draws or 3, 50% each', 'On a voyage to that destination: 20% chance of 5 draws', 'When the catch is drawn the boat counts one level higher, so catches that need the next boat level can come (0x60b6f0)', 'The voyage takes one day less (a Power Paddle takes one more off, a Perfect Paddle two; at least one day) (0x5f9e10)', 'Any voyage: 20% chance of 5 draws', 'Nothing special', 'With the boat at the dock, the hunting voyages can be picked (0x601238)'],
  decor: 'Decor Center', offers: 'Offers', decorNote: 'The furnishing each genre gives when its research reaches 100 points; the next one is drawn in advance (MHTri-furnishings shows it from your save and helps you get the ones you are missing).', offersNote: 'The goods a genre can ask for: each research offers six of them. Base points on the right; the offer adds or removes up to the range shown (it includes the +5 of the visit bonus), and some offers also give up to %b points to another genre.',
  shardFrom: 'Polished from a shard', noRecipe: 'The game data has no forging or upgrade recipe for this piece.',
  talismans: 'Talismans', shards: 'Shards', ctable: 'Charm table', ctAll: 'All 12 full tables', ctOne: 'Table', ctFit: 'Tables that can give all your talismans', ctNone: 'none: some talisman cannot come out of any table (event talisman or typing error)', outcomes: 'Different results', anySkill: 'Chance of this skill', notObtainable: 'no charm can give this talisman',
  myTalismans: 'My talismans', addTalisman: 'Add talisman', editTalisman: 'Edit talisman', myTalEmpty: 'No saved talismans. Add the ones you own with the + button: the Armor Set Builder can pick them and the Armor Set Search can try each of them.',
  myTalNote: 'The talismans you own, saved in this browser. Under each one: the charms that can give it, with the chance of each.', fromMine: 'From my talismans', talMode: 'Talisman to use', talOne: 'The one below', talMine: n => `Each of my talismans (${n})`, talNoneUseful: 'None of your talismans helps these skills: searched without a talisman.', talAny: 'Any talisman the game can give', talNone: 'No talisman needed', easiestTal: 'Easiest talisman first',
  wFilter: 'Weapon filter', allKinds: 'All types', anyEl: 'Any', noEl: 'No element or status', withHidden: 'Count hidden element / status', minAttack: 'Minimum attack', minAffinity: 'Minimum affinity', minSlots: 'Minimum slots', minSharp: 'Minimum sharpness', withSharpUp: 'With Sharpness +1', minRarity: 'Minimum rarity', sortBy: 'Sort by', elValue: 'Element / status value', reset: 'Reset', anyPhial: 'Any phial',
  charmNote: 'What each charm can really turn into. 3U rolls a talisman with numbers from a random loop that each hunter stays on for good: 12 loops of 5400 values, 2 of 200 and 3 of 54, the "charm tables". Pick your table (My talismans shows which tables can give the ones you own) or look at all 12 full tables together; the chance is the share of the loop values that give the result.',
  setsearch: 'Armor Set Search', results: 'Results', setSearch: 'Armor Set Search', addSkill: 'Add skill', options: 'Options', includeHR: 'Include High Rank armor', includeG: 'Include G Rank armor', noNeg: 'No negative skills', searching: 'Searching… sets found:', noSets: 'No set reaches these skills.', saveSet: 'Open in the Armor Set Builder', searchHint: 'Pick up to five skills, then tap the search button. Torso Up and the decorations of every slot (armor, weapon, talisman) are used.', stoppedEarly: 'The search stopped early (20 s or 20,000 sets): more sets may exist; adding a skill narrows it.',
  bowgun: 'Bowgun Builder', bowguns: 'Bowgun Builder', newBowgun: 'New bowgun', bgEmpty: 'No bowguns yet. Tap + to create one.', bgPickFrame: 'Pick a frame to see the combined stats.',
  light: 'Light', medium: 'Medium', heavy: 'Heavy', lvShort: 'Lv',
  bowgunNote: 'Combined as the game does: attack = frame at its level + barrel; reload and recoil = frame + stock; range = frame × barrel; deviation = frame, corrected by the barrel; weight, affinity, slots and ammo = all three parts. Weight up to 29 makes a light bowgun, 71 and over a heavy one. Skills are applied as the game does: ammo skills only add to ammo the bowgun already loads, and Load Up adds 1 to every loadable ammo.',
  newSet: 'New set',
  asbEmpty: 'No sets yet. Tap + to create one.',
  equipment: 'Equipment',
  weapon: 'Weapon',
  talisman: 'Talisman',
  addDeco: 'Add decoration',
  freeSlots: 'Free slots',
  choose: 'Tap to choose',
  torsoNote: 'Each Torso Up piece repeats the points of the chest and its decorations.',
  combos: 'Combining',
  combo100: '100 % with',
  comboNote: 'The 176 combinations in the order of the in-game combination list, with the success rate and the quantity (the game\'s own tables: recipes found through the lookup at 0x57af8c, rates and quantities as the menu shows them). The success rate the game uses (0x57b23c): the rate shown + Combination +45 / +20 / −10 / −20 + Felyne Combiner (Hi) +20 / (Lo) +10 + the Books of Combos you carry, counted in order from Book 1: +5 / +10 / +20 / +30 / +50 for 1 to 5 (0xb91708), kept within 0-100. Some combinations always succeed with the skills listed under them.',
  locations: 'Locations',
  point: 'Point',
  table: 'Table',
  gathering: 'Gathering',
  gatherNote: 'Gathering points by area for low, high and G rank quests (the game loads a different point file for each rank), with the chance of each item per gather. A random point appears at one of several spots; when it can be one of several kinds, each is listed with its chance to appear. The number of gathers is the point\'s largest one. Fishing spots list the fish without bait and, below, each special bait that changes them; a special bait used at a spot not listed for it catches nothing (the game\'s fish code, 0x1dff9c).',
  area: 'Area', gathers: 'gathers', rndSpot: 'random, 1 of %d spots', rndOne: 'random', rare: 'rare, not always there',
  ptChance: 'chance to appear', altList: 'second list of the point (its use is not decoded yet)', g: 'G Rank',
  gt: { bone: 'Bone pile', hand: 'Gather', water: 'Underwater', mine: 'Mining', bug: 'Bug catching', fish: 'Fishing' }, withBait: 'with %s', camp: 'Base Camp',
  large: 'Large',
  small: 'Small',
  wishlists: 'Wishlists',
  wishlist: 'Wishlist',
  newWishlist: 'New wishlist',
  addToWishlist: 'Add to wishlist',
  addedTo: 'Added to',
  cancel: 'Cancel',
  del: 'Delete',
  wlItems: 'Items',
  wishEmpty: 'No wishlists yet. Tap + to create one.',
  wishHint: 'Add weapons, armor and decorations with the bookmark button on their page.',
  ownedNote: 'Tap + and − to track how many materials you already have.',
  weight: 'Weight',
  ammo: 'Ammo', shot: 'Shot', heal: 'Heals', shotDmg: 'Damage per hit', hits: 'hits', pellets: 'pellets', shotSt: { poison: 'Poison', para: 'Paralysis', sleep: 'Sleep', tranq: 'Tranquilize' },
  shotNote: 'Values of the shot\'s attack record on the disc (damage per hit before the attack and hitzone multipliers; element and status per hit). Hits of the piercing shots and pellets of Pellet S come from the shot\'s flight parameters; the blasts of Crag and Clust S, the cut of Slicing S and the two forms of Sub S are built by the shot\'s code (read from its disassembly). Pellet S carries a water value: the shot code scales it with the distance band like the damage, and the hit adds it through the water hitzone, so the pellets do deal water damage.',
  shotFixed: 'fixed, no hitzone', blast: 'Blast', bomblets: 'bomblets', stunV: 'Stun', exhaustV: 'Exhaust', cutHit: 'Cut', fuse: 'after', frames: 'frames',
  subLand: 'On land', subWater: 'Underwater', shotBuff: 'Raises the attack (Demon S) or defense (Armor S) of the hunters it hits: no damage', shotBand: 'by distance',
  bestW: 'Best weapons', bwPart: 'Part', bwMove: 'Move', bwQuest: 'Quest', bwNoQuest: 'No quest (defense ×1)', bwRage: 'Enraged', bwAlt: n => `Hitzones: ${n}`,
  bwPhial: 'Sword mode (phial active)', bwSpirit: 'Spirit gauge', bwSpiritN: ['Empty', 'White', 'Yellow', 'Red'], bwAvg: 'Affinity as an average', bwDraw: 'Draw attack',
  bwAtkSkill: 'Attack', bwCrit: 'Critical Eye', bwElSkill: 'Element Atk', bwHealth: 'Low health', bwFort: 'Fortify (faints)', bwDrug: 'Demondrug', bwSeed: 'Might Seed / Pill',
  bwItems: 'Items', bwSkills: 'Skills', bwNone: 'None', bwDef: 'Monster defense', bwRes: 'Damage per hit', bwPhys: 'Raw', bwEl: 'Elem.', bwKo: 'KO',
  bwNote: 'Damage of one hit of the chosen move with every weapon of the type, worked out as MH3U does (true attack 0x907b24, Pl_attack_set_sub 0x9009ec, the hit code 0x983ce4): (true attack + items and skills, x Fortify, x Adrenaline / Worrywart, + 0.9, at most 750; Demondrug +5 / Mega +7; Challenger +10 / +25 and +10 / +20 % affinity only with the monster enraged) / 100 × motion value × sharpness × the larger of cut hitzone × cut rate and impact hitzone × impact rate, plus element × elemental sharpness × elemental hitzone, then × the quest monster\'s defense. With the affinity as an average, a critical counts the motion value ×1.25 (×0.75 when negative); in MH3U sharpness gives no affinity. Long Sword spirit gauge ×1.05 / 1.1 / 1.2, Switch Axe power phial ×1.2 and element phial ×1.25, Sword and Shield element ×0.7, Great Sword charges multiply the element by 1 / 1.2 / 1.5 / 2. Motion values, cut / impact rates, KO values and sharpness tables are read from the MH3U cartridge (the move list is MH3 Tri\'s: same records); move names describe the move, they are not official. Dual Blades, Hunting Horn and Gunlance list their attack records by number, with the button chain for the records seen in the running game (sandbox, breakpoint on 0x9009ec; not official names, records without a label were not reached); Dual Blades element ×0.7, demon mode motion value ×1.15; dual-element blades (0x919d74): each hit deals one element: the right-hand blade (record +0x15 = 1, as the A attacks) the first, the left-hand blade the second, with the value of the element that comes later in the order fire, water, thunder, dragon, ice for both, ×0.7, the element skills again and ×0.7 again (checked in the running game with Dichotomy; some combined hits with an attack flag 0x200 get a further ×0.7 twice, not counted); Gunlance shells: fixed damage + fire from the shell type and level (0xc9ea38; Wyvern\'s Fire 0xc9ea56), charged x1.2 (Wide x1.45), Full Burst x1.1 / 0.9 / 1 (Normal / Wide / Long), Artillery x1.1 / 1.2, Felyne Bombardier x1.1, x0.75 at red or orange sharpness except Wyvern\'s Fire (0x9ea5b0); no hitzone or attack; the quest defense rate is applied as to the other hits (not traced for shells). Not counted: the start and end of a swing at red to yellow sharpness, sleep (×3), traps, the enraged defense change.',
  dmgCalc: 'Damage estimate', dmgMon: 'Monster', dmgAmmo: 'Ammo', dmgBand: 'Distance', dmgUw: 'Underwater', dmgZone: 'Part', dmgRaw: 'Raw', dmgEl: 'Elem.', dmgHit: 'Per hit', dmgShot: 'Per shot',
  dmgNoAmmo: 'This bowgun loads no ammo that deals damage.', felyne: 'Felyne skills', bandN: n => `band ${n}`,
  dmgNote: 'Per hit = shot value × true attack / 100 (with the skills below), capped at 255, × the part\'s Shot hitzone / 100, plus the element × the part\'s elemental hitzone / 100; the average with the affinity counts a critical shot as ×1.25 (×0.5 when the affinity is negative) on the raw part only. Per shot multiplies by the hits of piercing shots or the pellets of Pellet S, and adds the Crag S blast or the Clust S bomblets, whose damage is fixed. As in the game\'s code (quest_data.rso shot set-up): Normal / Pierce / Pellet S Up ×1.1 / ×1.1 / ×1.3, Felyne Sharpshooter ×1.1 on Normal S, Felyne Temper ×1.05 on every shot but Wyvernfire, Element Atk ×1.2 / ×0.85 on Flaming, Water, Thunder and Freeze S, Felyne Bombardier ×1.5 on the Crag S blast. Rapid fire and the quest\'s damage modifiers are not counted.',
  ammoFrame: 'Rounds per load. A bowgun loads the sum of its frame, barrel and stock: the barrel and stock add rounds and can add ammo this frame lacks. Load Up skills add more.',
  ammoPart: 'Rounds this part adds per load to the frame\'s, including ammo the frame lacks.',
  reload: 'Reload',
  range: 'Range',
  quests: 'Quests',
  chacha: 'Cha-Cha & Kayamba', ccInfo: 'Overview', ccMasks: 'Masks', ccAbilities: 'Abilities', ccDances: 'Dances', ccKayamba: 'Kayamba',
  ccNote: 'Cha-Cha and Kayamba, the two Shakalakas who follow you on village quests (one or both at once): how they join, grow and eat, and how their Masks, Abilities and Dances work. Every number comes from the cartridge: the companions’ data file (ainpc/ainpcdata) and the tables of the game code, with the code addresses in tools/chacha.py.',
  ccHowJoin: 'How they join', ccJoin: 'After this urgent quest Cha-Cha becomes your companion; talk to him in the village to take him on a quest or leave him at home.',
  ccJoinK: p => `Kayamba arrives with the story: the event that opens village story phase 22 (${p}) brings him to the village with his Pincer Mask (progress flags 0x97 and 0x98, code 0x5f2cb0). Talk to him to take him along.`,
  ccGame: 'The game’s own help (Hunter’s Notes)', ccGrow: 'Level, Valor and Mastery',
  ccGrowNote: 'After every quest a Shakalaka took part in, he gains experience (his Level: attack, defense and new Abilities) and Valor (his stamina, and less fear of monsters), and the Mask he wore gains Mastery. Experience comes from the monsters slain or captured on the quest; Valor from the time the quest lasted. Cha-Cha and Kayamba use the same tables (the game code reads one table for both). MH3U goes up to Level 50 (MH3 Tri: 30).',
  ccLevels: 'Levels', ccLevel: 'Level', ccExp: 'Exp', ccAtk: 'Attack', ccDef: 'Defense', ccLearns: 'Learns',
  ccValor: 'Valor', ccValorLv: 'Valor level', ccStamina: 'Stamina', ccValorNote: 'Stamina is what Dances use; it comes back with time.',
  ccValorTime: 'Valor per quest', ccMinutes: 'Quest length (minutes)', ccValorGain: 'Valor',
  ccExpMon: 'Experience per monster', ccExpNote: 'Each monster slain or captured on the quest adds this much experience (the EnemyExps list of the companions’ data file). Monsters not listed give none.',
  ccFeed: 'Feeding them', ccFeedNote: 'Hand a Shakalaka food during a quest (code 0x64c4a4): it heals him, can raise his max health and stamina, and adds an experience and Valor bonus to the quest’s result. The values are the same as in MH3 Tri; MH3U adds the Rathian and Rathalos meats to the best tier.',
  ccMaxHp: 'Max health', ccHp: 'Health', ccMaxSta: 'Max stamina', ccFull: 'full',
  ccBadMeat: l => `${l}: they take the game’s other branch (as in MH3 Tri, where he eats them angrily and the poison, paralysis or sleep works on him; the details of MH3U are not checked).`,
  bwRec: n => `Attack record ${n}`,
  bwDemon: 'Demon mode (motion value ×1.15)',
  bwShell: { shell: 'Shell (fixed damage)', shellc: 'Charged shell (fixed damage)', burst: 'Full Burst, one shell (fixed damage)', wfire: "Wyvern's Fire, one hit (fixed damage)" },
  rageDur: 'Rage lasts', rageAtk: 'Rage: attack', rageDef: 'Rage: damage taken',
  ccChum: 'Chum-Chum', ccChumNote: 'Their friendship. The quarrel chance (0xb09bb4, code 0x665cdc) is never rolled with the Felyne Trainer skill. Every quest with both Shakalakas along adds Chum-Chum points: +60 for a completed quest, +50 for the successful ending of a Moga Woods trip that carries a quest (state 6, set only in the Moga Woods mode, byte 0x191 = 1 as read in the running game, with a quest id registered for the trip, 0x62c434), nothing for a failed one; Arena and Challenge quests don’t count. The points stop at 5,000. Reaching level 4 gives the Guild Card award “Chum Charm”; from then on each of them gets +40 base Attack and Defense on quests with both along. “Joins Dance”: the chance one joins the other’s Dance.',
  ccChumLv: 'Chum-Chum level', ccChumPts: 'Points', ccChumJoin: 'Joins Dance', ccChumBonus: 'Bonus (both along)', ccChumFight: 'Quarrel chance',
  ccChumBonusV: n => `+${n} Atk, +${n} Def`,
  ccFx: 'In numbers',
  ccFxT: {
    atk: n => `Attack +${n}% (added to the Mask’s Attack %).`, def: n => `Defense +${n}% (added to the Mask’s Defense %).`,
    hunter: n => `Attack +${n}%, Defense +${n}%, max Stamina +${n}%; he never gathers.`,
    last: n => `Attack +${n}%, Defense +${n}%, max Stamina +${n}%; when he falls he doesn’t get up again.`,
    el: () => 'His attacks deal element equal to a quarter of his Attack; his own Attack is halved.',
    st: () => 'Status value 25 + (Level − 12) × 0.66, applied on one hit in three; his Attack is halved.',
    x: (v, k) => `${{ el: 'Element', st: 'Status (Poison, Paralysis, Sleep; not Slime)', slime: 'Slime' }[k]} ×${v}${k === 'slime' ? '; his bombs get stronger too' : ''}.`,
    crit: (p, v) => `${p}% chance a hit deals ×${v} (higher during some Dance effects).`,
    ko: v => `Stun (KO) value of his hits ×${v}.`, rec: (a, b) => `Gets back up after ${a} seconds instead of ${b}.`,
    gath: (a, b) => `Looks for gathering points up to ${a} away instead of ${b}.`,
    lives: (n, v) => `Each of his first ${n} revivals multiplies Attack and Defense by ${v}.`,
    rage: () => 'His anger rises twice as fast.', bb: n => `+${n} base Attack and Defense while the other Shakalaka is down.`,
  },
  ccSpecial: 'Mask power by Mastery', ccLampTime: 'Light lasts', ccOnTime: 'Effect lasts', ccRest: 'Wait before next use', ccWaitUse: 'Wait between uses',
  ccTrapWait: 'Wait before the next trap', ccGrillWait: 'Wait before the next roast', ccPotStage: 'Highest list reached',
  ccAtkX: x => `While enraged (anger gauge full) the Shakalaka’s attack ×${x} (0x66d378), and with this Mask the rage lasts 120 s instead of 60.`,
  ccGauge: 'Anger gauge', ccGaugeNote: 'Anger gauge: it fills during the fight (at half rate without the Rage Ability, 0x65d57c); when it reaches the Mask’s size the Shakalaka is enraged for 60 s (120 s with the Ultimate Mask) (sizes 0x66add4, rage 0x651b78).',
  ccSpecialNote: 'The time the Mask’s special lasts and how long it needs before it can be used again (the wait counts from the start of the effect).',
  ccPotChain: 'Item lists', ccPotIn: 'List 1 (what you can hand him)', ccPotStageN: n => `List ${n}`, ccPotCat: n => `Kind ${n}`,
  ccPotNote: 'Hand him an item of the first list: in the pot it turns into an item of the next list, in one of five kinds, one of the two items of that kind at random. Items of list 2 and later can go on, as far as the Mastery allows (table above). Give the signal to take the item out.',
  ccMasksNote: 'A Shakalaka wears one Mask at a time: it changes his stats and behaviour, may have a special power (the game’s description says which), and holds the Abilities you draw on it. Each Mask has its own Mastery, which rises while it is worn and gives more Ability slots and stronger effects. Most Masks fit both; the Acorn Mask is Cha-Cha’s only, the Pincer Mask and the two Unfortunate Masks are Kayamba’s only (the game’s check 0x60d100, used by the Change Mask menu).',
  ccMastery: 'Mastery', ccMasteryLv: 'Mastery', ccMasteryPts: 'Points', ccMasteryNote: 'After each quest the worn Mask gains Mastery points equal to the Valor the quest gave, times the Mask’s rate (shown on its page).',
  ccHowGet: 'How to get it', ccByMastery: 'By Mastery level', ccSlots: 'Ability slots',
  ccGather: 'Chance to gather near a gathering point', ccGain: 'Mastery rate', ccStyle: 'Attack style roll',
  ccStyleNote: 'Attack style roll: how often he goes in to fight (0 = he stays back), as the same field of MH3 Tri.',
  ccMod: ['Attack', 'Defense', 'Stamina recovery', 'Health'],
  ccStart: 'from the start', ccStartMask: 'Cha-Cha wears it when he joins.',
  ccReq: 'A Villager Request: talk to the giver, then deliver these with Villager Requests.', ccReqShort: 'Villager Request',
  ccAncient: p => `Deliver the Villager Request below (it restores the old mask behind the Farm), then go and take the Mask behind the Farm: the hunter picks it up there (“Ancient Mask obtained!”). Getting it is one of the steps of village story phase 25 (${p}); you need it underwater later in the story.`,
  ccKayMask: p => `Kayamba wears it when he joins (village story phase 22: ${p}).`,
  ccArgMask: 'A one-time unlock of the Argosy’s Rare Trade:', ccArgShort: 'Argosy',
  ccUltimate: p => `Once the village story reaches phase 44 (${p}), talk to Cha-Cha or to the Village Chief: the Unfortunate Mask turns out to be the Ultimate Mask, which goes to Kayamba (the Unfortunate Masks are taken away). Code 0x5e7124 (start of a talk, NPC 1 or 2, phase 0x2C).`,
  ccUnfortunate: (k, p) => k === 36 ? `Talk to Cha-Cha or Kayamba while the village story is at phase 36 (${p}): at the end of the talk Cha-Cha hands this Mask to Kayamba (the mask taken back from the Rathalos of “Masked Robbery”). It is the first of two stages that lead to the Ultimate Mask.` : `The second stage of the Unfortunate Mask (it reacts to electricity): talk to Cha-Cha or Kayamba while the village story is at phase 38 (${p}). Next: the Ultimate Mask.`,
  ccDlc: 'A downloadable Villager Request (its name and description are on the cartridge, its data is not).',
  ccUnknown: f => `Unlocked by progress flag 0x${f.toString(16)}.`,
  ccPot: 'Talk to the Head Farmer at the Farm once this Villager Request is done: his Felynes found something odd while tilling (“Have a look-see at this.”), and Cha-Cha gets the Mask.',
  ccOnlyCs: 'Cha-Cha only', ccOnlyKs: 'Kayamba only', ccOnlyC: 'Only Cha-Cha can wear it.', ccOnlyK: 'Only Kayamba can wear it.', ccBoth: 'Both Cha-Cha and Kayamba can wear it.',
  ccNpc: { 1: 'Cha-Cha', 2: 'the Village Chief', 3: 'the village Quest Receptionist', 4: 'the Chief’s Son', 18: 'Kayamba', 19: 'the Head Farmer' },
  ccTalk: n => `talk to ${n}`, ccPhaseOf: p => `village story phase ${p}`, ccQuestDone: q => `clear the quest “${q}”`, ccReqDone: q => `deliver the request “${q}”`, ccOnce: 'once', ccAnd: 'and',
  ccStepsNote: 'Steps the game checks before it offers this request (its two progress flags, explained):',
  ccAvail: 'Offered',
  ccAbilNote: 'Abilities are the sigils drawn on a Mask: each Mask has 0 to 3 slots by its Mastery. The Shakalakas learn them by levelling up, by being on quests where certain monsters are slain or captured, from the Argosy’s tomes, and Blood Brothers when Kayamba joins. MH3U adds Rocketeer, Blood Brothers and Slime Attack to the 27 of MH3 Tri (a fourth one, Thief, is cut).',
  ccLearn: 'Learned', ccSlay: m => `${m} slain or captured`, ccStartQ: 'known from the start (a new game starts with these four)', ccCut: 'not obtainable: a cut Ability (no description, no way to learn it)',
  ccKayLearn: 'when Kayamba joins', ccNoLearn: 'not in any learning table (its source is not located yet)',
  ccDanceNote: 'A Shakalaka dances when you do a Gesture near him, and on his own. He keeps two Dances; every dance is a sequence of two of them, and each of the four sequences has its own effect. One Stamina toll is paid for the set: 30, 50 or 70 by the highest rank among its four effects (code 0x66b414, 0x5ae1f8).',
  ccDanceHow: { 0: 'from the start', 1: 'from the start', 4: 'when Kayamba joins (the dance list adds it once his progress flag 0x97 is set, code 0x5e252c)' },
  ccCombos: 'Dance combinations', ccCombosNote: 'Row: first dance, column: second dance. With Dances A and B a Shakalaka performs A+A, A+B, B+B and B+A.', ccFirst: '1st', ccSecond: '2nd', ccEffects: 'Effects', ccRank: 'Rank', ccToll: 'Stamina toll',
  ccKayNote: 'Kayamba, Cha-Cha’s childhood friend from the Shakalaka village. He grows like Cha-Cha (same Level, Valor and Mastery tables), wears the same kinds of Masks, learns the same Abilities and Dances; with both of them on a quest their Chum-Chum level rises.',
  ccKayStart: 'His first Mask', ccKayBB: 'Blood Brothers', ccKayBBNote: 'The Ability Blood Brothers (one Shakalaka’s Attack and Defense rise when the other falls) is learned when Kayamba joins: the code adds it once his progress flag is set (0x6038f4).',
  ccKayStory: 'The Unfortunate and Ultimate Masks',
  kitchen: 'Felyne Skills', ksMeals: 'Meals', ksSkills: 'Skills', ksHow: 'How it works', ksFixedIn: 'Fixed in', ksInDaily: 'Can be a daily skill', ksInDrink: 'Can be a daily drink skill',
  ksDaily: n => `Daily skill ${n}`, ksDrink: n => `Daily drink skill ${n}`, ksBoost: 'Boost', ksNoBoost: 'No boost', ksMethod: 'Method',
  ksNote: 'The Canteen cooks two ingredients of different kinds (or two of the same kind) with one of four methods. The pair of ingredient kinds and the method decide the meal: a stat boost and up to three Felyne skills. Some skills are fixed (the game’s table at 0xb02508, below); the slots marked daily take the skills drawn for that method today. Boost values grow with Hunter Rank: S, M from HR 3 (or once the village story reaches phase 31: %p), L from HR 6.',
  ksSkillsNote: 'The 65 Felyne skills with the game’s own description (Cat_Skill_Exp), the meals that always give them and whether they can be drawn as daily skills.',
  ksRolls: 'How many skills a meal activates', ksFresh: n => n === 0 ? 'No fresh ingredient' : n === 1 ? '1 fresh ingredient' : '2 fresh ingredients', ksRoll: n => `Roll ${n}`,
  ksRollNote: 'The meal’s skills (up to three) are the candidates. Then three rolls follow, each succeeding with the chance of its column; every success activates one more candidate, picked at random, until none is left (code 0x5dd6dc). With a Gourmet Voucher every skill of the meal activates, with no roll (code 0x6064e4 marks the voucher used, 0x5cb978 then passes that mark to 0x5dd6dc). A plain Voucher makes the meal free (price 0, code 0x5f8504) and, like the Gourmet Voucher, marks every ingredient on offer as fresh (code 0x60e0a8), so the rolls use the two-fresh column and Stamina gets +50. Food effects wear off when you faint, unless Felyne Foodie is active.',
  ksHpSt: (a, b, c) => `Health: +${a} for each ★ of the two ingredients, at most +${b}. Stamina: +${c[1]} with one fresh ingredient, +${c[2]} with two.`,
  ksDailyH: 'Daily skills', ksDailyNote: (a, b) => `Every day each method gets 3 different daily skills drawn from a list of ${a} and 2 daily drink skills drawn from a list of ${b} (code 0x6103d8). The meals above say which slots use them.`,
  ksEarly: (l, p) => `${l}: drawn again before Hunter Rank 3, unless the village story has reached phase 31 (${p}).`, ksFlagged: (n, p) => `${n}: drawn again until progress flag 0x70 is set, from Port Tanzia story phase 66 (${p}).`,
  ksMeal: 'Meal', ksWhat: 'What it does', ksHowGet: 'How a meal gives it', ksGourmet: 'Gourmet Voucher', ksWithN: n => `Meal with ${n} skill${n > 1 ? 's' : ''}`,
  ksFixedNote: 'Always among the skills of these meals; the chance the meal activates it, by fresh ingredients.',
  ksDailyOdds: (k, n, x) => `Daily skill: every day each cooking method draws ${k} different skills from a list of ${n}, so this one is a daily skill of a given method about ${k} days in ${n}${x}. When it is, every meal with a daily-skill slot for that method can activate it (the Meals tab marks the slots), with the chance below.`,
  ksDrinkOdds: (k, n, x) => `Daily drink skill: every day each method draws ${k} different skills from a list of ${n}, so this one is a daily drink skill of a given method about ${k} days in ${n}${x}; the meals with a daily-drink slot can activate it.`,
  ksEarlyOne: p => ` (not before Hunter Rank 3 unless the village story has reached phase 31: ${p})`, ksFlagOne: p => ` (only once progress flag 0x70 is set: ${p})`,
  ksNoWay: 'No meal and no daily list gives this skill.', ksDetNote: 'A meal has up to three skills; three rolls follow and each success activates one more of them at random (code 0x5dd6dc), so each skill gets the expected number of successes divided by the meal’s skills. A Gourmet Voucher activates them all.',
  ksIngs: 'Ingredients', ksIngNote: 'The 30 ingredients by kind, with their ★ level (Health boost). Which ones the Canteen offers grows with each kind’s ingredient level.',
  // what each skill activation does in game, keyed by MH3U activation id (Skill GMD row). Values read from MH3U's own
  // code (callers of the skill check 0x8b075c) where checked; the others carry the MH3 Tri value and say so.
  skEff: {
    132: "In the cold the maximum stamina drains twice as fast: the drain step 2 becomes 4 (3 becomes 6 in the harsher cold case), Cold Cancel (130) skips this step (0xa3a1dc / 0xa3a22c).",
    239: "Damage dealt to a part counts x1.3 towards wounding / breaking it (0x837dec) and towards severing it (0x837fc0); the game sets this on each hit while the skill is on (0x985038).",
    245: "Rare and Well-done Steak give unlimited Stamina for 1800 frames (60 s; x1.5 with Item Use Up, x0.66 with Item Use Down) (0x8fff20, 0x900000, 0x9000b4, 0x900180). It also lets you eat Raw Meat with its own eating motion (0x8f8940, 0x9021a8).",
    246: "The game checks it in one place only (0x8d0414): it lets the dive evade start in situations where it would otherwise be refused (two stages, ids 6 and 20, are excluded in one case). No longer-dive distance constant is read at that check.",
    257: "Checked at the same places as Negate Poison, Negate Paralysis, Negate Sleep and Negate Stun, with the same result: you do not get those ailments (0x8e8e98, 0x8f7f00, 0x8cd5a8, 0x9049f8, 0x904b9c, 0x904d00).",
    176: "Bowgun deviation always at its largest step (0x9171c0: the level, 0-2 from the gun's deviation value, is set to 2 before the deviation table 0xc8a440 is read).",
    215: "Gunlance shells, charged shells, Full Burst and Wyvern's Fire x1.1 (0x9ea524). Ballista and Cannon shots are flagged by the skill too (0x9d7f30, 0x9e5518).",
    252: "Includes HG Earplugs: it is checked right after HG Earplugs at the four roar checks, with the same result (0x8f6134, 0x8f6798, 0x8f6a60, 0x986cf0). It also swaps heavier hit reactions for lighter ones before they play (0x8a68fc: reaction kinds 2-12 and 0x37-0x3A are replaced by four lighter pairs).",
    206: "A thrown Dung Bomb gets the flag that makes it work (0x9bdd80; Bio Master sets the same flag), and Dung Bomb combinations always succeed (0x57b334).",
    207: "Wherever the game asks whether you hold a lit Torch, the skill counts as yes (0x8316d4, 0x833e64, 0x84cfd0, each followed by the torch check 0x8d60ac).",
    248: "Includes Antiseptic: checked right after it at its three checks, with the same result (0x8d3498, 0x900518, 0x904978). A thrown Dung Bomb gets the same flag as with Dung Bomb Expert (0x9bdd98). Dung Bomb combinations always succeed (0x57b34c).",
    214: "Hunting Horn songs last longer: each song effect has a second pair of durations (first play / replay) used with the skill (records 0xba5662, picked in 0x8cdf2c from the flag set at 0x8e95cc). Most go 180 \u2192 240 s, 120 \u2192 150 or 180 s, 90 \u2192 120 s, 60 \u2192 90 s, 240 \u2192 300 s, 180 \u2192 210 s, 30 \u2192 60 s. Horn items break only half as often: an extra 1-in-2 roll before they break (0x9317ec).",
    155: "Combination success rate +20 % (combination rate 0x57b23c).",
    160: "Combination success rate \u221220 % (combination rate 0x57b23c).",
    219: "Bait combinations (Tuna, Burst, Goldenfish, Sushifish, Whetfish Bait) always succeed (0x57b3a0). Fishing: as Fishing Expert, a biting fish holds the float 6 longer (0x1e1994) and a spot gives up to 3 catches instead of 2 (0x1d4448); it also counts in the bite-wait check (0x1e14ac). Map: like Farsight, the large monsters' markers always follow them (0x2fac10). Spit: the Well-done window starts 5 frames earlier and lasts 10 longer (0x92c9dc).",
    196: "Underwater (after the first 90 frames, and not with Endless Oxygen or Ocean's Blessing), a periodic step that is most likely the Oxygen drop comes every 103 frames instead of 128, about 24 % more often (0x8d6fb0; the step itself, 0xa39c20 with -1, is not traced).",
    254: "With at least 64 Health, a hit that would knock you out leaves you with 1 Health instead; it works once, then the game marks it as used (0x8d848c). It also lets damage count towards Latent Power even when you are near death (0x8d83a8).",
    247: "Gathering Honey or Royal Honey gives 2 instead of 1 (0x8cf7e4).",
    262: "When you gather a Mystery, Shining, Timeworn or Enduring Charm there is a 20 % chance of one more (0x8cf808).",
    51: "Normal and Rapid Fire shots x1.1 (shot flag 1, set in 0x9d7d88, applied in the shot code 0x9d8ac0).",
    52: "Pierce shots x1.1 (shot flag 2).",
    53: "Pellet and Spread shots x1.2 (shot flag 4).",
    256: "All three at once: Normal/Rapid x1.1, Pierce x1.1, Pellet/Spread x1.2 (it sets the same three shot flags as Normal Up, Pierce Up and Pellet Up).",
    68: "Slime (blast) build-up of your attacks x1.2 (0x903288); the bomb code checks it too (0x9c73a8). Bomb combinations (Gunpowder, Barrel / Bounce / Sonic Bombs, Felvine Bomb, Slime S, Slime Coating) always succeed (0x57b2c8).",
    220: "Defense Down never takes hold: the hit that would lower your Defense does not start its timer (0x8d3244).",
    208: "Resistance Down never takes hold: its timer is not started (0x8d3480).",
    130: "Cold areas no longer drain your Stamina, as with a Hot Drink (0x8fdc2c).",
    182: "Monster tremors no longer make you stagger (0x8f740c).",
    255: "Attack +20, the same as Attack Up (L) and not added to it (0x907b24), and Sharpness +1: the bar gets 50 more points, up to 450 (0x8d2f48).",
    243: "Stamina refills twice as fast (x2 on the refill per frame, 0x8d6958).",
    244: "Stamina refills more slowly (x0.75).",
    126: "Hot areas no longer drain your Health: the heat damage tick is skipped, as with a Cool Drink (0x8d78b8).",
    96: "Fire resistance +15 (added to the armor total, 0x9050bc).",
    97: "Fire resistance +20.",
    102: "Water resistance +15.",
    103: "Water resistance +20.",
    108: "Thunder resistance +15.",
    109: "Thunder resistance +20.",
    114: "Ice resistance +15.",
    115: "Ice resistance +20.",
    120: "Dragon resistance +15.",
    121: "Dragon resistance +20.",
    259: "Cha-Cha and Kayamba hit harder and take less: their Attack and Defense x1.1 (the companion code checks this skill of the hunter, 0x66d1c0 / 0x666938).",
    1: "Poison never takes hold: the poison timer is not started and poison damage is cancelled.",
    2: "Poison hurts twice as often: the poison damage timer is 10 frames instead of 20 (15 instead of 30 for the other poison kind) (0x9192ec).",
    3: "Paralysis never takes hold: the paralysis build-up from hits is ignored.",
    4: "When you are paralyzed it lasts twice as long: 150 frames \u2192 300 (about 5 s \u2192 10 s), set in the paralysis state at 0x924184.",
    5: "Sleep never takes hold: sleep build-up from hits is ignored.",
    6: "Sleep lasts twice as long (240 frames → 480, 8 s → 16 s).",
    7: "Each time you would be stunned there is a 50 % chance the stun is cancelled.",
    8: "Stun never takes hold.",
    9: "Shaking out of a stun takes twice as many stick inputs.",
    10: "Mud and snow no longer slow you down when you are caught in them.",
    11: "Monsters build 20 % less hate towards you (×0.8, at least 1 point), so they target you less often.",
    12: "Monsters build 50 % more hate towards you (×1.5), so they target you more often.",
    13: "Maximum Health +20.",
    14: "Maximum Health +50.",
    15: "Maximum Health −10.",
    16: "Maximum Health −30.",
    17: "Red Health comes back 1 point every 30 frames instead of every 60 (twice as fast).",
    18: "Red Health comes back 1 point every 15 frames instead of every 60 (four times as fast).",
    19: "Red Health comes back 1 point every 120 frames instead of every 60 (half as fast).",
    20: "Red Health comes back 1 point every 240 frames instead of every 60 (a quarter as fast).",
    21: "Sharpness drops at half the rate: each loss is halved (a loss of 1 has a 50 % chance to be skipped).",
    22: "Sharpness drops twice as fast: each loss is doubled.",
    23: "One more level of the weapon's sharpness bar is opened (+50 sharpness points, up to the bar's maximum).",
    24: "Attacks no longer bounce off hard parts: a hit that would deflect counts as a normal hit. Great Sword charges are not cancelled by it either.",
    25: "Affinity +10 %.",
    26: "Affinity +20 %.",
    27: "Affinity +30 %.",
    28: "Affinity −5 %.",
    29: "Affinity −10 %.",
    30: "Affinity −15 %.",
    31: "Whetstone sharpening finishes after one stroke instead of several.",
    32: "Whetstone sharpening takes one stroke more.",
    33: "Blocking: the attack's guard level is lowered by 10, so you are pushed back less and lose less Stamina when guarding.",
    34: "Blocking: the attack's guard level is lowered by 20.",
    35: "Blocking: the attack's guard level is raised by 10, so you are pushed back more.",
    37: "Lets you block attacks that normally cannot be guarded. MH3U checks it in the guard decision for the unguardable attack kinds (0x8b13bc, 0x8f5984); described as in MH3 Tri.",
    38: "With a weapon that can block, it guards on its own when an attack hits you while it is sheathed-ready and able to guard. MH3U checks it in the guard decision (0x8b1500, sets the auto-guard flag); described as in MH3 Tri.",
    39: "Bowgun reload animation ×1.18 faster.",
    40: "Bowgun reload animation ×1.33 faster.",
    41: "Bowgun reload animation ×1.54 faster.",
    42: "Bowgun reloads slower (one level).",
    43: "Bowgun reloads slower (two levels).",
    44: "Bowgun reloads slower (three levels).",
    45: "Bowgun recoil −1 step.",
    46: "Bowgun recoil −2 steps.",
    47: "Bowgun recoil −3 steps.",
    48: "Bowgun recoil +1 step.",
    49: "Bowgun recoil +2 steps.",
    50: "Bowgun recoil +3 steps (pattern of the levels above).",
    63: "Status (poison, paralysis, sleep, exhaust) of your weapon ×1.1, then +1.",
    64: "Status of your weapon ×1.2, then +1.",
    65: "Status of your weapon ×0.9.",
    66: "Element of your weapon ×1.2 (all element boosts together are capped at ×1.2).",
    67: "Element of your weapon ×0.9.",
    69: "Maximum Stamina wears down at half the usual rate. Same in MH3U (0xa3a258).",
    70: "Maximum Stamina never wears down over time. Same in MH3U (0xa3a210).",
    71: "Maximum Stamina wears down faster: one extra point on every other tick. Same in MH3U (0xa3a304).",
    72: "Maximum Stamina wears down twice as fast. Same in MH3U (0xa3a2ec).",
    73: "Food that raises maximum Stamina raises it by 150 more internal points. Same in MH3U (0xa3a538).",
    74: "Like Gourmand, food raises maximum Stamina by 150 more; drinking a recovery item also has a 1-in-3 chance to give the same bonus.",
    75: "Attack +10 (true raw).",
    76: "Attack +15.",
    77: "Attack +20.",
    78: "Attack −5.",
    79: "Attack −10.",
    80: "Attack −15.",
    81: "Defense +15.",
    82: "Defense ×1.03, then +20.",
    83: "Defense ×1.07, then +25.",
    84: "Defense −10.",
    85: "Defense ×0.95, then −10.",
    86: "Defense ×0.9, then −10.",
    87: "Each hit has a 25 % chance to deal only 70 % of its damage (at least 1).",
    88: "Each hit has a 25 % chance to deal 130 % of its damage.",
    89: "Blocks the small monster roars (you are not stopped by them).",
    90: "Blocks every monster roar, small and large.",
    91: "Melynx cannot steal items from you.",
    92: "Potions, Herbs and the Might / Adamant Seeds also reach the hunters near you, at reduced strength: a Potion (30 Health for you) heals them 15, a Herb 10, an Adamant Seed gives them 10, a Might Seed 5.",
    93: "Like Wide-Range +1 at double strength: a Potion heals them 30, a Herb 20, an Adamant Seed gives 20, a Might Seed 10.",
    94: "Carrying an egg or ore no longer slows you down (as when carrying the light Powderstone). MH3U checks it where the carrying slowdown is set (0x8eb2cc) and skips it; the rest as in MH3 Tri.",
    99: "Fire resistance −20.",
    105: "Water resistance −20.",
    111: "Thunder resistance −20.",
    117: "Ice resistance −20.",
    123: "Dragon resistance −20.",
    128: "Heat drains Health faster (every 45 frames in the hottest areas instead of 60-90).",
    133: "Weak wind pressure no longer stops you.",
    134: "No wind pressure stops you, and the strongest one only staggers you lightly.",
    135: "The large monsters are always shown on the map, following them live. MH3U checks it in the map marker update (0x2fac1c), together with Outdoorsman; without these skills the marker follows the monster only while a timed item effect (id 0x3F2, the Psychoserum's) is running, else it shows the last known position.",
    136: "The large monsters' map markers never follow them live: MH3U checks it before the timed item effect (id 0x3F2, the Psychoserum's) in the map marker update (0x2fac30), so a Psychoserum does not help; the marker shows only the last known position.",
    137: "Once a gathering point's sure gathers are used up, each further gather has a chance to empty the point: 3 in 32 instead of 5 in 32 (0x545a08, MH3U code).",
    138: "Once a gathering point's sure gathers are used up, each further gather has a chance to empty the point: 1 in 32 instead of 5 in 32 (0x545a08, MH3U code).",
    139: "Once a gathering point's sure gathers are used up, each further gather has a chance to empty the point: 9 in 32 instead of 5 in 32 (0x545a08, MH3U code).",
    141: "Gathering, mining and bug-catching animations play 1.3-1.4 times faster (instead of 1.1) and the wait before you can gather again is 25 % shorter. In MH3U the animation speed 1.3 instead of 1.1 is checked (0x92d738, 0x92d8d8); the 1.4 case and the shorter wait are MH3 Tri values.",
    142: "Pickaxes and Bug Nets break 25 % less often (a break roll is skipped 1 time in 4).",
    143: "Pickaxes and Bug Nets break 50 % less often (a break roll is skipped 1 time in 2).",
    144: "Pickaxes and Bug Nets break more often: 1 time in 4 their break chance doubles.",
    145: "Pickaxes and Bug Nets break much more often: 1 time in 2 their break chance doubles.",
    146: "Quest rewards: each extra reward row is kept with 26 in 32 instead of 22 in 32 (81 % instead of 69 %), so you get more items.",
    147: "Quest rewards: each extra reward row is kept with 29 in 32 (91 %).",
    148: "Quest rewards: each extra reward row is kept with 16 in 32 (50 %).",
    149: "Quest rewards: each extra reward row is kept with 8 in 32 (25 %).",
    150: "A biting fish holds the float longer: +6 to its hold time (normally the fish's own value + 0, 2, 4 or 6 at random; 0x1e19bc), the same bonus as Outdoorsman. Up to 3 catches per fishing spot instead of 2 (0x1d4440, also with Outdoorsman).",
    151: "The large monster is shown on the map for a limited time, as if painted (its timer runs down while shown).",
    152: "The large monsters are always shown on the map, as if they were always painted (0x34a7d0: the map flag that a Shakalaka wearing the Fluffy Mask also gives while its marking lasts).",
    153: "Healing items heal 25 % more.",
    154: "Healing items heal 25 % less.",
    156: "Not checked by the MH3U combination code (0x57b23c only reads Combination +20 / +45 / \u221210 / \u221220); no other check of this activation was found.",
    157: "Combination success rate +45 % (combination rate 0x57b23c).",
    158: "Combination success rate \u221210 % (combination rate 0x57b23c).",
    159: "Not checked by the MH3U combination code (0x57b23c only reads Combination +20 / +45 / \u221210 / \u221220); no other check of this activation was found.",
    161: "A successful combination always makes the highest quantity of the recipe (0x57ad2c: the top of the quantity range 0xb9174c instead of the random roll); it does not change the success rate.",
    162: "Invulnerability of a roll: 10 frames instead of 6.",
    163: "Invulnerability of a roll: 12 frames instead of 6.",
    164: "Invulnerability of a roll is shorter: 3 frames.",
    165: "In the low-Health state, Defense rises by 45 instead of the usual 30.",
    166: "With low Health, Attack ×1.3 and Defense +45 instead of +30.",
    167: "With low Health, Attack ×0.7 and Defense only +21.",
    168: "Items with a lasting effect (drinks, seeds and similar) last 1.5 times longer.",
    169: "Buff items last two thirds as long.",
    170: "Stamina drain while dashing x0.5 (0xa3a680; x0.25 with Felyne Supercat) and continuous Stamina drains x0.5 (0xa3a86c; underwater with Felyne Swimmer x0.4 in all) A climbing action with a fixed Stamina cost costs 16 instead of 30 (0x8a6b48). (MH3U code).",
    171: "Stamina drain while dashing x1.2 (0xa3a6ac) and continuous Stamina drains x1.2 (0xa3a888) The fixed-cost climbing action costs 36 instead of 30 (0x8a6c2c). (MH3U code).",
    172: "Bowgun: one more shot in the clip of every ammo the gun loads.",
    173: "Bowgun deviation one step smaller.",
    174: "Bowgun deviation one step smaller (two with Felyne Temper).",
    175: "Bowgun deviation one step larger.",
    177: "Potions and other drinks are drunk 1.8 times faster.",
    178: "Drinks 1.8 times faster and meat eaten 1.7 times faster.",
    179: "Eating and drinking take longer: at frame 62 of the motion it starts over, up to 4 extra times (0x92e780, MH3U code).",
    180: "Carving cannot be interrupted: you are not knocked back while carving.",
    181: "Like Carving Pro, and the monster always gives one more carve: the extra-carve check, made once when the carves are set up (0x83e154), always succeeds (0x5c4134), where the Felyne Carver skills only give a chance (MH3U code).",
    183: "No effect in MH3U: no armor, decoration or talisman has BBQ points, and the spit code (0x92c428) does not check it (in MH3 Tri an early stop gave a Well-done Steak). The cooking help of MH3U is Outdoorsman.",
    184: "Rolls carry you further (an extra push between frames 10 and 40 of the roll).",
    185: "Draw attacks (attacking right as you unsheathe) are always critical (affinity 100 %).",
    186: "Setting traps and placing barrel bombs play at double animation speed. Trap and bait-meat combinations (Net, Pitfall / Shock Trap, Poisoned / Tinged / Drugged Meat) always succeed (0x57b2ec).",
    187: "Stamina cost of evading, guarding and similar actions x0.75 (x0.5 with Felyne Black Belt, which counts as one level more) (0xa3a6f4).",
    188: "Stamina cost of evading, guarding and similar actions x0.5 (x0.5 with Felyne Black Belt, which counts as one level more) (0xa3a6f4).",
    189: "Stamina cost of evading, guarding and similar actions x1.2 (x1 with Felyne Black Belt, which counts as one level more) (0xa3a6f4).",
    190: "Stamina cost of evading, guarding and similar actions x1.35 (x1.2 with Felyne Black Belt, which counts as one level more) (0xa3a6f4).",
    191: "Capture rewards: one more reward row (stacks with Capture Expert).",
    192: "Capture: the monster's icon on the map flashes when it can be captured, that is when its Health is at or below its capture share (the Capturable row on the monster pages; 0x34b72c -> 0x845d9c).",
    193: "Gauges fill 20 % faster (Long Sword spirit, Switch Axe phial) and charges take 20 % fewer frames.",
    194: "Gauges fill 20 % slower and charges take 20 % more frames.",
    195: "The oxygen gauge never drops underwater.",
    197: "Weak water currents no longer push you.",
    198: "No water current pushes you.",
    199: "Swimming speed 10.5 instead of 10 (0x8adbac) and the swimming animation x1.1 (0x8adff0), the same as Ocean's Blessing gives (MH3U code).",
    200: "The swimming animation x0.9 (0x8ae094).",
    201: "A draw attack whose record has a negative KO value deals that value as KO (stun) build-up (0x900ae0); without the skill draw attacks do not stun.",
    202: "Fire, water, ice and thunder blights do not affect you.",
    203: "Lets the weapon's hidden element or status work: weapons with a value in brackets get it, without the bracket penalty.",
    204: "Every time a hunter of the party faints, your Attack rises: ×1.15 after the first faint, ×1.3 after the second.",
    205: "Bowgun rapid fire shoots one more shot per burst.",
    216: "Gunlance shells, charged shells, Full Burst and Wyvern's Fire x1.2 (0x9ea560), and Wyvern's Fire is ready again after 90 s instead of 120 s (2700 / 3600 frames, 0x8c3564). Ballista and Cannon shots are flagged by the skill too (0x9d7f58, 0x9e554c).",
    217: "While Latent Power is triggered, affinity +30 %.",
    218: "While Latent Power is triggered, affinity +50 %.",
    221: "Fire element ×1.1 (all element boosts together are capped at ×1.2).",
    222: "Fire element ×1.2 (cap ×1.2).",
    223: "Fire element ×0.75.",
    224: "Water element ×1.1 (cap ×1.2).",
    225: "Water element ×1.2 (cap ×1.2).",
    226: "Water element ×0.75.",
    227: "Thunder element ×1.1 (cap ×1.2).",
    228: "Thunder element ×1.2 (cap ×1.2).",
    229: "Thunder element ×0.75.",
    230: "Ice element ×1.1 (cap ×1.2).",
    231: "Ice element ×1.2 (cap ×1.2).",
    232: "Ice element ×0.75.",
    233: "Dragon element ×1.1 (cap ×1.2).",
    234: "Dragon element ×1.2 (cap ×1.2).",
    235: "Dragon element ×0.75.",
    238: "Hitting a part whose hitzone is 45 or more adds +5 to that hitzone value, so weak spots take even more damage.",
    240: "KO (stun) damage you deal ×1.1.",
    241: "Exhaust damage you deal ×1.2.",
    242: "Sheathing your weapon plays 1.4 times faster.",
    244: "Stamina comes back 25 % slower (×0.75).",
    249: "When the monster is enraged: Attack +10 and affinity +10 %.",
    250: "When the monster is enraged: Attack +25 and affinity +20 %.",
    251: "Attack +20 while your Health is full.",
    253: "Swimming speeds up (×1.05 to ×1.1, as Olympic Swimmer).",
    258: "Like Adrenaline +2: in the low-Health state Attack ×1.3 and Defense +45 instead of +30.",
    263: "Capture rewards: one more reward row.",
  },
  skHow: 'Skill points add up from the armor, the decorations and the talisman you wear. When the total reaches the points of an activation below (or drops to a negative one), that skill is active; of one tree only the furthest activation reached counts.',
  keyQ: 'Key', urgentQ: 'Urgent', qk_kill: 'Slay / hunt quest', qk_capture: 'Capture quest', qk_gather: 'Gathering / delivery quest', unlockedBy: 'Unlocked by', keyFor: 'Key quest for', hrNeeded: 'Hunter Rank %d or higher', anyOf: 'Any %d of these %n', storyEvent: 'A village story scene also has to play on the way.',
  village: 'Village',
  city: 'Port Tanzia', special: 'Special',
  arena: 'Arena',
  goal: 'Goal',
  conditions: 'Conditions',
  subquest: 'Subquest',
  fee: 'Fee',
  rewardZ: 'Reward',
  time: 'Time',
  minutes: 'min',
  location: 'Location',
  client: 'Client',
  hrp: 'HRP',
  faint: 'Faint penalty',
  failCond: 'Failure',
  mainRewards: 'Main rewards',
  subRewards: 'Subquest rewards',
  questOf: 'Quest',
  carveBody: 'Body carve',
  carveTail: 'Tail carve',
  carveOther: 'Other carve',
  carves: 'carves',
  carve1: 'carve',
  shiny: 'Shiny drop',
  capture: 'Capture',
  breakOf: 'Break:',
  questReward: 'Quest rewards',
  nothing: 'Nothing',
  carry: 'Carry',
  buy: 'Buy',
  sell: 'Sell',
  g_ammo: 'Ammo',
  languageNote: 'Names and descriptions of monsters, items, equipment, skills, quests and places come from the cartridge in the chosen language.',
};
// in-game vocabulary, shown in the game-data language like every other game name
const GAME_TERMS = {
  it: { ph: ['','Potere','Elemento','Paralisi','Drago'], st: ['','Veleno','Paralisi','Sonno'], sh: ['Rosso','Arancione','Giallo','Verde','Blu','Bianco','Viola'], pit: 'Trappola a fossa', shock: 'Trappola shock', stun: 'Stordimento', exhaust: 'Sfinimento', elders: 'Draghi anziani' },
  en: { ph: ['','Power','Element','Paralysis','Dragon'], st: ['','Poison','Paralysis','Sleep'], sh: ['Red','Orange','Yellow','Green','Blue','White','Purple'], pit: 'Pitfall Trap', shock: 'Shock Trap', stun: 'Stun', exhaust: 'Exhaust', elders: 'Elder Dragons' },
  fr: { ph: ['','Puissance','Élément','Paralysie','Dragon'], st: ['','Poison','Paralysie','Sommeil'], sh: ['Rouge','Orange','Jaune','Vert','Bleu','Blanc','Violet'], pit: 'Piège-trappe', shock: 'Piège électrique', stun: 'Étourdissement', exhaust: 'Épuisement', elders: 'Dragons anciens' },
  es: { ph: ['','Fuerza','Elemento','Parálisis','Dragón'], st: ['','Veneno','Parálisis','Sueño'], sh: ['Rojo','Naranja','Amarillo','Verde','Azul','Blanco','Morado'], pit: 'Trampa de foso', shock: 'Trampa eléctrica', stun: 'Aturdimiento', exhaust: 'Agotamiento', elders: 'Dragones ancianos' },
  de: { ph: ['','Kraft','Element','Lähmung','Drache'], st: ['','Gift','Lähmung','Schlaf'], sh: ['Rot','Orange','Gelb','Grün','Blau','Weiß','Lila'], pit: 'Fallgrube', shock: 'Schockfalle', stun: 'Betäubung', exhaust: 'Erschöpfung', elders: 'Ältere Drachen' },
};

// Best weapons tab: names of the moves (they describe the move, from the act handlers; not official names) and the
// Classic Controller inputs, as on MHTri-weakness
const MOVE_TERMS = {"it":{"mv":{"vslash":"Fendente","combo":"Colpo della combo","follow":"Colpo successivo","charged2":"Colpo caricato (2ª carica)","shield":"Colpo di scudo","second":"Secondo colpo","double":"Doppio colpo (per colpo)","spin":"Colpo rotante","single":"Colpo singolo","finish":"Colpo finale","rising":"Colpo ascendente","charge":"Colpo caricato","super1":"Carica liv. 3 da fermo (1° colpo)","chargem":"Colpo caricato in movimento","spinhit":"Carica liv. 3 in movimento (ogni giro)","spinend":"Carica liv. 3 in movimento (colpo finale)","afterspin":"Colpo dopo la rotazione","mid":"Affondo medio","high":"Affondo alto","sweep":"Spazzata","counter":"Contrattacco","thrust":"Affondo","spirit":"Lama spirito","spirit3":"Lama spirito 3","round":"Taglio rotante spirito","fade":"Taglio in ritirata","spiritx":"Lama spirito (colpo senza consumo)","three":"Colpo in tre fasi","morph":"Colpo con trasformazione","charged":"Colpo caricato"},"seq":{"h":" (tieni)","r":"rilascia","s":" + stick","b":" + stick indietro","m":"muovi lo stick"},"lv":" liv. {n}","hit":[""," (1° colpo)"," (2° colpo)"," (3° colpo)"],"land":"A terra","water":"Sott'acqua","keys":"Tasti del Classic Controller con gli attacchi sui tasti. Su un controller in stile PlayStation: X = △, A = ○, Y = □, B = ✕. Per le cariche, il livello dipende da quanto tieni premuto."},"en":{"mv":{"vslash":"Vertical slash","combo":"Combo hit","follow":"Follow-up strike","charged2":"Charged attack (2nd charge)","shield":"Shield bash","second":"Second strike","double":"Double strike (per hit)","spin":"Spinning slash","single":"Single strike","finish":"Finisher","rising":"Rising strike","charge":"Charged attack","super1":"Lv3 charge standing (1st hit)","chargem":"Charged attack while moving","spinhit":"Lv3 charge moving (per spin)","spinend":"Lv3 charge moving (finisher)","afterspin":"Strike after the spin","mid":"Mid thrust","high":"High thrust","sweep":"Sweep","counter":"Counter","thrust":"Thrust","spirit":"Spirit blade","spirit3":"Spirit blade 3","round":"Spirit roundslash","fade":"Fade slash","spiritx":"Spirit blade (no gauge cost)","three":"Three-stage strike","morph":"Morph strike","charged":"Charged strike"},"seq":{"h":" (hold)","r":"release","s":" + stick","b":" + stick back","m":"move the stick"},"lv":" lv {n}","hit":[""," (hit 1)"," (hit 2)"," (hit 3)"],"land":"On land","water":"Underwater","keys":"Classic Controller buttons, with attacks on the buttons. On a PlayStation-style pad: X = △, A = ○, Y = □, B = ✕. For charges, the level depends on how long you hold."},"fr":{"mv":{"vslash":"Coup vertical","combo":"Coup de combo","follow":"Coup enchaîné","charged2":"Coup chargé (2e charge)","shield":"Coup de bouclier","second":"Deuxième coup","double":"Double coup (par coup)","spin":"Coup tournoyant","single":"Coup simple","finish":"Coup final","rising":"Coup ascendant","charge":"Coup chargé","super1":"Charge niv. 3 à l'arrêt (1er coup)","chargem":"Coup chargé en mouvement","spinhit":"Charge niv. 3 en mouvement (par tour)","spinend":"Charge niv. 3 en mouvement (coup final)","afterspin":"Coup après la rotation","mid":"Estoc moyen","high":"Estoc haut","sweep":"Balayage","counter":"Contre-attaque","thrust":"Estoc","spirit":"Lame spirituelle","spirit3":"Lame spirituelle 3","round":"Coup circulaire spirituel","fade":"Coup en retrait","spiritx":"Lame spirituelle (sans jauge)","three":"Coup en trois temps","morph":"Coup de transformation","charged":"Coup chargé"},"seq":{"h":" (maintenir)","r":"relâcher","s":" + stick","b":" + stick arrière","m":"bouger le stick"},"lv":" niv. {n}","hit":[""," (1er coup)"," (2e coup)"," (3e coup)"],"land":"Sur terre","water":"Sous l'eau","keys":"Boutons de la Manette Classique, attaques sur les boutons. Sur une manette type PlayStation : X = △, A = ○, Y = □, B = ✕. Pour les charges, le niveau dépend de la durée de pression."},"es":{"mv":{"vslash":"Tajo vertical","combo":"Golpe de combo","follow":"Golpe siguiente","charged2":"Ataque cargado (2.ª carga)","shield":"Golpe de escudo","second":"Segundo golpe","double":"Golpe doble (por golpe)","spin":"Golpe giratorio","single":"Golpe simple","finish":"Golpe final","rising":"Golpe ascendente","charge":"Ataque cargado","super1":"Carga nv. 3 parado (1.er golpe)","chargem":"Ataque cargado en movimiento","spinhit":"Carga nv. 3 en movimiento (por giro)","spinend":"Carga nv. 3 en movimiento (golpe final)","afterspin":"Golpe tras el giro","mid":"Estocada media","high":"Estocada alta","sweep":"Barrido","counter":"Contraataque","thrust":"Estocada","spirit":"Hoja espiritual","spirit3":"Hoja espiritual 3","round":"Tajo giratorio espiritual","fade":"Tajo en retirada","spiritx":"Hoja espiritual (sin gasto)","three":"Golpe en tres fases","morph":"Golpe con transformación","charged":"Golpe cargado"},"seq":{"h":" (mantén)","r":"suelta","s":" + stick","b":" + stick atrás","m":"mueve el stick"},"lv":" nv. {n}","hit":[""," (1.º golpe)"," (2.º golpe)"," (3.º golpe)"],"land":"En tierra","water":"Bajo el agua","keys":"Botones del Mando Clásico, con los ataques en los botones. En un mando tipo PlayStation: X = △, A = ○, Y = □, B = ✕. En las cargas, el nivel depende de cuánto mantengas pulsado."},"de":{"mv":{"vslash":"Vertikalhieb","combo":"Kombo-Treffer","follow":"Folgeschlag","charged2":"Aufgeladener Angriff (2. Ladung)","shield":"Schildschlag","second":"Zweiter Schlag","double":"Doppelschlag (pro Treffer)","spin":"Drehhieb","single":"Einzelschlag","finish":"Abschlussschlag","rising":"Aufwärtsschlag","charge":"Aufgeladener Angriff","super1":"Ladung St. 3 im Stand (1. Treffer)","chargem":"Aufgeladener Angriff in Bewegung","spinhit":"Ladung St. 3 in Bewegung (pro Drehung)","spinend":"Ladung St. 3 in Bewegung (Abschluss)","afterspin":"Schlag nach der Drehung","mid":"Mittlerer Stich","high":"Hoher Stich","sweep":"Fegen","counter":"Konter","thrust":"Stich","spirit":"Geistklinge","spirit3":"Geistklinge 3","round":"Geist-Rundumhieb","fade":"Rückzugshieb","spiritx":"Geistklinge (ohne Verbrauch)","three":"Dreistufiger Schlag","morph":"Morph-Schlag","charged":"Aufgeladener Schlag"},"seq":{"h":" (halten)","r":"loslassen","s":" + Stick","b":" + Stick zurück","m":"Stick bewegen"},"lv":" St. {n}","hit":[""," (1. Treffer)"," (2. Treffer)"," (3. Treffer)"],"land":"An Land","water":"Unter Wasser","keys":"Tasten des Classic Controllers, Angriffe auf den Tasten. Auf einem PlayStation-Pad: X = △, A = ○, Y = □, B = ✕. Bei Ladungen hängt die Stufe davon ab, wie lange du hältst."}};

// ---------------------------------------------------------------- state & helpers
let lang = localStorage.getItem('mh3u-db-lang');
if (!LANGS.includes(lang)) lang = (navigator.language || 'en').slice(0, 2);
if (!LANGS.includes(lang)) lang = 'en';
// game terms: the Tri app's hand-written ones, with the names the 3U game itself uses where the cartridge has them
const gameTerms = l => Object.assign({}, GAME_TERMS[l], DB.g3u ? { ph: ['', ...DB.g3u.ph.map(o => o[l])], st: ['', ...DB.ailn[l]] } : {});
let G = gameTerms(lang);
const N = o => (o && typeof o === 'object') ? (o[lang] ?? o.en ?? Object.values(o)[0]) : (o ?? '');
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const fmt = n => n.toLocaleString('en-GB');
const sec = f => { const x = f / 30; return (Number.isInteger(x) ? x : +x.toFixed(1)).toLocaleString('en-GB') + ' ' + T.sec; };
const pct = p => (p >= 0.995 ? '≈100' : Math.round(p * 100)) + '%';
const href = (...p) => '#/' + p.map(encodeURIComponent).join('/');

const P = { // Material Design icon paths (Apache 2.0) + MDI sword
  menu: 'M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z',
  back: 'M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z',
  reset: 'M17.65 6.35A7.958 7.958 0 0 0 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08A5.99 5.99 0 0 1 12 18c-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z',
  filter: 'M10 18h4v-2h-4v2zM3 6v2h18V6H3zm3 7h12v-2H6v2z',
  edit: 'M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a.996.996 0 0 0 0-1.41l-2.34-2.34a.996.996 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z',
  search: 'M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z',
  close: 'M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z',
  chev: 'M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z',
  expand: 'M16.59 8.59L12 13.17 7.41 8.59 6 10l6 6 6-6z',
  sword: 'M6.92 5H5l9 9 1-.94m4.96 6.06l-.84.84a.996.996 0 0 1-1.41 0l-3.12-3.12-2.68 2.66-1.41-1.41 1.42-1.42L3 7.75V3h4.75l8.92 8.92 1.42-1.42 1.41 1.41-2.67 2.67 3.12 3.12c.4.4.4 1.02.01 1.41z',
  shield: 'M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z',
  bag: 'M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-6 0h-4V4h4v2z',
  gem: 'M6 3h12l4 6-10 12L2 9z',
  star: 'M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z',
  tune: 'M3 17v2h6v-2H3zM3 5v2h10V5H3zm10 16v-2h8v-2h-8v-2h-2v6h2zM7 9v2H3v2h4v2h2V9H7zm14 4v-2H11v2h10zm-6-4h2V7h4V5h-4V3h-2v6z',
  info: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z',
  gun: 'M7 5h14v4h-2v2h-3l-1 3h-3l-1 4H6l1-4H4v-3l3-2V5z',
  map: 'M20.5 3l-.16.03L15 5.1 9 3 3.36 4.9c-.21.07-.36.25-.36.48V20.5c0 .28.22.5.5.5l.16-.03L9 18.9l6 2.1 5.64-1.9c.21-.07.36-.25.36-.48V3.5c0-.28-.22-.5-.5-.5zM15 19l-6-2.11V5l6 2.11V19z',
  combo: 'M7 2v11h3v9l7-12h-4l4-8z',
  build: 'M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z',
  bookmark: 'M17 3H7c-1.1 0-1.99.9-1.99 2L5 21l7-3 7 3V5c0-1.1-.9-2-2-2z',
  bookmarkAdd: 'M17 3H7c-1.1 0-1.99.9-1.99 2L5 21l7-3 7 3V5c0-1.1-.9-2-2-2zm-2 8h-2v2h-2v-2H9V9h2V7h2v2h2v2z',
  add: 'M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z',
  download: 'M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z',
  check: 'M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z',
  uncheck: 'M19 5v14H5V5h14m0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z',
  award: 'M12 2l2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 14.4l-4.8 2.5.9-5.4-3.9-3.8 5.4-.8z M7 17.5V23l5-2.5 5 2.5v-5.5l-5 2.6z',
  del: 'M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z',
  quest: 'M19 3h-4.18C14.4 1.84 13.3 1 12 1c-1.3 0-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm2 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z',
};
const svg = (p, cls = '') => `<svg viewBox="0 0 24 24" class="${cls}" aria-hidden="true"><path d="${P[p]}"/></svg>`;

// item icons: cells of the in-game grayscale atlas tinted with the item color, as the game draws them
const ICON_CACHE = new Map();
const ATLAS = DB.itemIcons ? Object.assign(new Image(), { src: DB.itemIcons.atlas }) : null;
const BLANK = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
// col: item color index, or a CSS color string (equipment tinted by rarity)
function iconURL(ic, col) {
  const key = ic + ':' + col;
  if (ICON_CACHE.has(key)) return ICON_CACHE.get(key);
  if (!ATLAS || !ATLAS.complete || !ATLAS.naturalWidth) return null;
  const { cell: C, cols } = DB.itemIcons;
  const colors = typeof col === 'string' ? { [col]: col } : DB.itemIcons.colors;
  const cv = document.createElement('canvas'); cv.width = cv.height = C;
  const g = cv.getContext('2d');
  const sx = (ic % cols) * C, sy = Math.floor(ic / cols) * C;
  g.drawImage(ATLAS, sx, sy, C, C, 0, 0, C, C);
  g.globalCompositeOperation = 'multiply'; g.fillStyle = colors[col] || '#ffffff'; g.fillRect(0, 0, C, C);
  g.globalCompositeOperation = 'destination-in'; g.drawImage(ATLAS, sx, sy, C, C, 0, 0, C, C);
  const url = cv.toDataURL();
  ICON_CACHE.set(key, url);
  return url;
}
function paintIcons(root = document) {
  root.querySelectorAll('img[data-ic]').forEach(img => { const [a, b] = img.dataset.ic.split(':'); const u = iconURL(+a, b.startsWith('#') ? b : +b); if (u) { img.src = u; img.removeAttribute('data-ic'); } });
}
// equipment icons (cells of the same atlas) tinted with the MHGU Database rarity colors rare_1..rare_11
// the game's own table (decomp hud/layout.cpp equip_kind_icon_tex / weapon_type_icon_tex): atlas cell per equipment kind
const EQ_CELL = DB.itemIcons && DB.itemIcons.eq ? DB.itemIcons.eq : { GS: 82, LS: 83, SnS: 81, Hammer: 85, Lance: 84, SwAxe: 89, Frame: 96, Barrel: 97, Stock: 98, Helm: 90, Body: 91, Arm: 92, Waist: 93, Leg: 94, talisman: 40, light: 88, medium: 87, heavy: 86 };
const RARE = ['#757575', '#757575', '#B53BC6', '#FBD646', '#F287A2', '#57D284', '#90b0f8', '#FF3E56', '#9ACCFF', '#FF9A53', '#FF33FF', '#5834b8'];
const eqIcon = (kind, rar, cls = 'ic') => {
  if (!DB.itemIcons || EQ_CELL[kind] == null) return svg(KIND_ICON[kind] || 'shield', cls);
  const col = rar ? RARE[Math.min(11, rar)] : '#c8c8c8', u = iconURL(EQ_CELL[kind], col);
  return u ? `<img class="${cls}" src="${u}" alt="">` : `<img class="${cls}" src="${BLANK}" data-ic="${EQ_CELL[kind]}:${col}" alt="">`;
};
if (ATLAS) ATLAS.onload = () => paintIcons();
const itemIcon = (id, cls = 'ic') => {
  const it = DB.items[id];
  if (!it || it.ic == null) return `<svg viewBox="0 0 24 24" class="${cls}" aria-hidden="true"><path fill="#a0a0a0" d="${P.bag}"/></svg>`;
  const u = iconURL(it.ic, it.col);
  return u ? `<img class="${cls}" src="${u}" alt="">` : `<img class="${cls}" src="${BLANK}" data-ic="${it.ic}:${it.col}" alt="">`;
};
const KIND_ICON = { GS: 'sword', LS: 'sword', SnS: 'sword', DB: 'sword', Hammer: 'sword', HH: 'sword', Lance: 'sword', GL: 'sword', SwAxe: 'sword', LBG: 'gun', HBG: 'gun', Bow: 'gun', Frame: 'gun', Barrel: 'gun', Stock: 'gun' };
// game icons for things that have no item of their own: an item cell standing for them in the game (the Map, the
// Book of Combos, an objet for furnishings, the Rathalos Ruby's gem cell in white for skills), the game's own marks (the quest parchment)
// or a village menu glyph (tools/disc/menuicons.js)
const cellIcon = (ic, col, cls = 'ic') => { const u = iconURL(ic, col); return u ? `<img class="${cls}" src="${u}" alt="">` : `<img class="${cls}" src="${BLANK}" data-ic="${ic}:${col}" alt="">`; };
const MI = DB.menuicons || {};
// the Argosy's one-time unlocks: the game draws them with glyph 0x22 of the item icon sheet (the "?" cell 34) in white
// (uDrawIDGUI_drawGlyph(gui, 0x22, 0xFFFFFFFF) at 0x46ae20, 0x3f1a84, 0x475cdc, after the unlock name lookup 0x5fedf8)
const unlockIcon = (c = 'ic') => cellIcon(34, '#ffffff', c);
// MH3U ids: the Map (1010), the top Combo Book (Combo Book 5, 6), a Potion (9), the Aqualux Jewel (1108) as in the
// MHTri Database, the Rathalos Ruby's gem cell in white for skills (596), the Mystery Charm (37); the quest mark the game
// draws over a hunter's head in red, and the fleet and farm glyphs of the MHTri Database (tools/menuicons.py)
const GI = {
  map: c => itemIcon(1010, c), combo: c => itemIcon(6, c), item: c => itemIcon(9, c), quest: c => MI.quest ? `<img class="${c} px" src="${MI.quest}" alt="">` : svg('quest', c),
  decor: c => itemIcon(513, c), deco: c => itemIcon(1108, c), skill: c => cellIcon(DB.items[596].ic, 0, c),
  weapon: c => eqIcon('GS', 0, c), armor: c => eqIcon('Body', 0, c), asb: c => eqIcon('Helm', 0, c), bowgun: c => eqIcon('Frame', 0, c),
  talisman: c => itemIcon(37, c), award: c => DB.awards && DB.awards[22] ? awIcon(DB.awards[22], c) : svg('award', c),
  fleet: c => MI.fleet ? `<img class="${c} glyph" src="${MI.fleet}" alt="">` : svg('map', c),
  kitchen: c => itemIcon(1092, c),
  chacha: c => MI.shakalakaHeads ? `<img class="${c} px" src="${MI.shakalakaHeads}" alt="">` : MI.chachaHead ? `<img class="${c} px" src="${MI.chachaHead}" alt="">` : DB.chacha && DB.chacha.masks[0].pic ? `<img class="${c}" src="${DB.chacha.masks[0].pic}" alt="">` : itemIcon(1092, c),
  farm: c => MI.farm ? `<img class="${c} glyph" src="${MI.farm}" alt="">` : svg('bag', c),
  hr: c => MI.star ? `<img class="${c}" src="${MI.star}" alt="">` : svg('star', c),
};
const gi = (k, cls = 'ic') => GI[k](cls);
// a farm section shows its first good, as the farm menu lists them
const farmIcon = s => s.goods && s.goods.length && DB.items[s.goods[0][0]] ? itemIcon(s.goods[0][0]) : gi('farm');
const kindName = k => (DB.kinds[lang] || DB.kinds.it)[k];
const elName = i => DB.el[lang][i - 1];
const elIcon = i => DB.elicon[2 + i] ? `<img class="el-ic" src="${DB.elicon[2 + i]}" alt="">` : `<i class="el-dot el${i}"></i>`; // elicon 3..7 = fire..dragon
const AILK = [null, 'poison', 'para', 'sleep', 'blast'];
const ailIcon = st => DB.ailicon[AILK[st]] ? `<img src="${DB.ailicon[AILK[st]]}" alt="">` : `<i class="el-dot st${st}"></i>`;

// ---------------------------------------------------------------- indexes
const MON = Object.fromEntries(DB.monsters.map(m => [m.id, m]));
const G3 = DB.g3u ? Object.fromEntries(Object.entries(DB.g3u).map(([k, v]) => [k, v])) : {};
const gt = o => N(o);
const WEP = Object.fromEntries(DB.weapons.map(w => [w.id, w]));
const ARM = Object.fromEntries(DB.armor.map(a => [a.id, a]));
const SER = Object.fromEntries(DB.series.map(s => [s.id, s]));
const DEC = Object.fromEntries(DB.decos.map(d => [d.id, d]));
const ELDERS = [20, 24, 25];
// "used in": item id -> [{type, id, qty, how}]
const USED = {};
const addUse = (cr, type, id, how) => { if (cr) for (const [it, q] of Object.entries(cr)) (USED[it] = USED[it] || []).push({ type, id, q, how }); };
for (const w of DB.weapons) { addUse(w.cr, 'w', w.id, 'create'); addUse(w.up, 'w', w.id, 'upgrade'); }
for (const a of DB.armor) addUse(a.cr, 'a', a.id, 'create');
for (const d of DB.decos) addUse(d.cr, 'd', d.id, 'create');
const ARMOR_SER = {}; for (const s of DB.series) for (const p of s.p) ARMOR_SER[p] = s.id;

// ---------------------------------------------------------------- chrome: toolbar, drawer, tabs
const NAV = [
  ...(DB.monsters.length ? [['monsters', 'mon']] : []), ['weapons', 'g:weapon'], ['armor', 'g:armor'], ...(DB.quests ? [['quests', 'g:quest']] : []), ['items', 'g:item'], ...(DB.combos ? [['combos', 'g:combo']] : []), ...(DB.gathering ? [['locations', 'g:map']] : []), ['decos', 'g:deco'], ['skills', 'g:skill'], ['asb', 'g:asb'], ['setsearch', 'search'], ...(DB.charms || window.Charms3U ? [['talismans', 'g:talisman']] : []), ...(DB.decor ? [['decor', 'g:decor']] : []), ...(DB.fleet ? [['fleet', 'g:fleet']] : []), ...(DB.farm ? [['farm', 'g:farm']] : []), ...(DB.kitchen ? [['kitchen', 'g:kitchen']] : []), ...(DB.chacha ? [['chacha', 'g:chacha']] : []), ...(DB.shops ? [['shops', 'g:item']] : []), ...(DB.argosy ? [['argosy', 'g:fleet']] : []), ...(DB.moga ? [['moga', 'g:map']] : []), ...(DB.awards ? [['awards', 'g:award']] : []), ...(DB.game === 'mh3u' ? [] : [['bowgun', 'g:bowgun']]), ['wishlists', 'bookmark'],
  '-', ['settings', 'tune'], ['about', 'info'],
];
function drawerIcon(k) {
  if (k === 'mon') return MON[1] && MON[1].icon ? `<img src="${MON[1].icon}" alt="">` : svg('star');
  if (k.startsWith('g:')) return gi(k.slice(2), '');
  return svg(k);
}
function buildDrawer(active) {
  // the drawer's header: the app's name as a wordmark, as the MH4U Database drawer shows its logo (tools/wordmark.py)
  $('#drawer-head').innerHTML = `<svg role="img" aria-label="${T.app}" xmlns="http://www.w3.org/2000/svg" viewBox="5.0 0.0 504.0 188.9" fill="#fff"><path d="M9.435499515033948 115.87455544778533V0.0H41.549304881991596L87.89912706110573 75.64953119948271H71.0145489815713L116.04009052699645 0.0H148.1538958939541L148.48496605237634 115.87455544778533H112.89492402198513L112.5638538635629 53.63336566440349H118.19204655674103L87.40252182347237 105.44584545748465H70.18687358551568L38.073068218558035 53.63336566440349H45.025541545425156V115.87455544778533ZM239.03265438086 115.87455544778533V0.0H278.0989330746848V115.87455544778533ZM163.87972841901066 115.87455544778533V0.0H202.94600711283545V115.87455544778533ZM200.2974458454575 73.16650501131588V41.05269964435823H241.68121564823798V73.16650501131588ZM328.7526673132881 118.52311671516328Q316.83414161008733 118.52311671516328 304.5845457484643 115.87455544778533Q292.3349498868413 113.22599418040737 283.06498545101846 108.0944067248626L296.3077917879082 79.29130294212739Q303.75687035240867 83.59521500161657 311.9508567733592 85.66440349175559Q320.1448431943098 87.7335919818946 327.4283866795991 87.7335919818946Q334.049789848044 87.7335919818946 338.27093436792757 85.49886841254445Q342.4920788878112 83.26414484319432 342.4920788878112 78.79469770449401Q342.4920788878112 74.98739088263821 339.3469123827999 72.91820239249918Q336.2017458777886 70.84901390236017 328.7526673132881 70.84901390236017H313.3579049466538V46.84642741674749L343.3197542838668 16.38797284190106L346.79599094730037 29.465244099579692H289.02424830261884V0.0H375.43355965082446V24.002586485612667L345.4717103136114 54.4610410604591L326.7662463627546 43.866795990947296H337.0294212738442Q358.88005172971225 43.866795990947296 370.3019721952797 53.633365664403485Q381.7238926608471 63.39993533785968 381.7238926608471 78.79469770449401Q381.7238926608471 88.72680245716134 376.17846750727455 97.83123181377304Q370.63304235370197 106.93566117038475 358.96281926931783 112.72938894277402Q347.29259618493376 118.52311671516328 328.7526673132881 118.52311671516328ZM447.11024894924026 118.52311671516328Q420.4591011962496 118.52311671516328 405.56094406724867 104.12156482379567Q390.6627869382477 89.72001293242806 390.6627869382477 63.73100549628193V0.0H429.72906563207243V62.57225994180408Q429.72906563207243 75.81506627869382 434.529582929195 81.3604914322664Q439.33010022631754 86.905916585839 447.4413191076625 86.905916585839Q455.7180730682186 86.905916585839 460.43582282573556 81.3604914322664Q465.1535725832525 75.81506627869382 465.1535725832525 62.57225994180408V0.0H503.55771096023284V63.73100549628193Q503.55771096023284 89.72001293242806 488.65955383123185 104.12156482379567Q473.76139670223085 118.52311671516328 447.11024894924026 118.52311671516328Z"/><path d="M4.985309190297233 187.5263607575257V126.30326543808602H35.1595490263068Q45.392552101127436 126.30326543808602 53.176631363170486 130.0203819396234Q60.96071062521353 133.73749844116082 65.33378886231637 140.55950049104126Q69.7068670994192 147.38150254092167 69.7068670994192 156.91481309780585Q69.7068670994192 166.360662089948 65.33378886231637 173.22639492219946Q60.96071062521353 180.0921277544509 53.176631363170486 183.8092442559883Q45.392552101127436 187.5263607575257 35.1595490263068 187.5263607575257ZM25.626238469422617 171.43343284498727H34.28493337888623Q38.65801161598907 171.43343284498727 41.937820293816195 169.7716631148882Q45.21762897164332 168.10989338478913 47.05432183122652 164.830084706962Q48.891014690809705 161.55027602913486 48.891014690809705 156.91481309780585Q48.891014690809705 152.1918886017348 47.05432183122652 148.9558107062787Q45.21762897164332 145.7197328108226 41.937820293816195 144.05796308072354Q38.65801161598907 142.39619335062446 34.28493337888623 142.39619335062446H25.626238469422617ZM68.74478988725657 187.5263607575257 95.50802869832593 126.30326543808602H115.79911171848309L142.56235052955245 187.5263607575257H121.2217287324906L101.45541510078579 136.09896068919636H109.501879057055L89.73556542535019 187.5263607575257ZM84.6627946703109 176.8560498589948 89.9104885548343 161.98758385284515H118.07311240177657L123.32080628629996 176.8560498589948ZM157.34335497096004 187.5263607575257V142.3087317858824H139.4137341988384V126.30326543808602H195.91390502220702V142.3087317858824H177.9842842500854V187.5263607575257ZM192.765288691493 187.5263607575257 219.52852750256235 126.30326543808602H239.81961052271953L266.5828493337889 187.5263607575257H245.24222753672703L225.47591390502222 136.09896068919636H233.52237786129143L213.75606422958663 187.5263607575257ZM208.68329347454733 176.8560498589948 213.93098735907074 161.98758385284515H242.09361120601298L247.3413050905364 176.8560498589948ZM268.06969593440385 187.5263607575257V126.30326543808602H300.780321147933Q313.4622480355313 126.30326543808602 319.4970960027332 130.80753602230192Q325.5319439699351 135.31180660651785 325.5319439699351 142.3087317858824Q325.5319439699351 146.9441947172114 322.95182781004445 150.57384965400672Q320.37171165015377 154.20350459080208 315.4738640245986 156.30258214461145Q310.5760163990434 158.40165969842081 303.40416809019473 158.40165969842081L305.15339938503587 153.67873520234977Q312.32524769388453 153.67873520234977 317.5292107960369 155.69035119141705Q322.7331738981893 157.70196718048436 325.57567475230616 161.50654524676384Q328.418175606423 165.3111233130433 328.418175606423 170.64627876230875Q328.418175606423 178.60528115383593 321.8148274683977 183.0658209556808Q315.2114793303724 187.5263607575257 302.52955244277416 187.5263607575257ZM288.360778954561 173.09520257508635H300.780321147933Q304.19132217287324 173.09520257508635 305.89682268534335 171.87074066869755Q307.60232319781346 170.64627876230875 307.60232319781346 168.28481651427325Q307.60232319781346 165.9233542662377 305.89682268534335 164.6988923598489Q304.19132217287324 163.47443045346012 300.780321147933 163.47443045346012H286.9613939186881V149.83042635369927H297.98155107618726Q301.4800136658695 149.83042635369927 303.09805261359753 148.6496952296815Q304.7160915613256 147.46896410566373 304.7160915613256 145.2824249871123Q304.7160915613256 143.00842430381886 303.09805261359753 141.87142396217212Q301.4800136658695 140.73442362052538 297.98155107618726 140.73442362052538H288.360778954561ZM327.19371370003415 187.5263607575257 353.9569525111035 126.30326543808602H374.24803553126065L401.01127434233 187.5263607575257H379.6706525452682L359.9043389135634 136.09896068919636H367.9508028698326L348.18448923812775 187.5263607575257ZM343.11171848308845 176.8560498589948 348.35941236761187 161.98758385284515H376.52203621455413L381.76973009907755 176.8560498589948ZM425.3255893406218 188.92574579339862Q417.62897164332077 188.92574579339862 410.45712333447216 187.17651449855748Q403.2852750256235 185.42728320371634 398.6498120942945 182.62851313197052L405.2968910146908 167.5851239963368Q409.66996925179365 170.1215093738564 415.0488554834301 171.6520867568424Q420.4277417150666 173.1826641398284 425.5005124701059 173.1826641398284Q428.4742056713358 173.1826641398284 430.17970618380593 172.78908709848915Q431.88520669627604 172.3955100571499 432.67236077895456 171.6520867568424Q433.45951486163307 170.90866345653492 433.45951486163307 169.85912467963024Q433.45951486163307 168.1973549495312 431.6228220020499 167.23527773736856Q429.7861291424667 166.27320052520594 426.7687051588657 165.6172387896405Q423.75128117526475 164.96127705407508 420.1653570208404 164.2178537537676Q416.5794328664161 163.47443045346012 412.9497779296207 162.24996854707132Q409.3201229928254 161.02550664068252 406.30269900922445 159.0138906516152Q403.2852750256235 157.0022746625479 401.4485821660403 153.72246598472077Q399.6118893064571 150.44265730689366 399.6118893064571 145.54480968133848Q399.6118893064571 139.8598079731048 402.8042364195422 135.18061425940476Q405.99658353262726 130.50142054570472 412.3375469764263 127.70265047395891Q418.67851042022545 124.9038804022131 428.1243594123676 124.9038804022131Q434.3341305090536 124.9038804022131 440.3689784762555 126.21580387334396Q446.40382644345743 127.52772734447481 451.21421250427056 130.23903585147855L445.0044414075845 145.19496342237025Q440.45644004099756 142.9209627390768 436.21455415100786 141.78396239743006Q431.9726682610181 140.64696205578332 427.9494362828835 140.64696205578332Q424.97574308165355 140.64696205578332 423.2265117868124 141.17173144423566Q421.47728049197127 141.696500832688 420.7338571916638 142.57111648010857Q419.9904338913563 143.44573212752914 419.9904338913563 144.4952709044338Q419.9904338913563 146.06957906979082 421.8271267509395 146.98792549958242Q423.6638196105227 147.90627192937401 426.68124359412366 148.5185028825684Q429.6986675777246 149.1307338357628 433.32832251452 149.83042635369927Q436.9579774513153 150.53011887163572 440.5439016057396 151.75458077802452Q444.12982576016395 152.97904268441332 447.1472497437649 154.9906586734806Q450.1646737273659 157.0022746625479 452.0013665869491 160.238352558004Q453.83805944653227 163.47443045346012 453.83805944653227 168.28481651427325Q453.83805944653227 173.88235665776486 450.6457123334472 178.56155037146488Q447.4533652203621 183.24074408516492 441.156132558934 186.08324493928177Q434.8588998975059 188.92574579339862 425.3255893406218 188.92574579339862ZM458.12367611889306 187.5263607575257V126.30326543808602H507.8893064571233V141.87142396217212H478.4147591390502V171.9582022334396H509.02630679877007V187.5263607575257ZM477.0153741031773 163.9117382771704V149.04327227102075H504.303382302699V163.9117382771704Z"/></svg>`;
  $('#drawer-items').innerHTML = NAV.map(x => x === '-' ? '<li class="sep"></li>' :
    `<li><a href="#/${x[0]}" class="${x[0] === active ? 'on' : ''}"><span class="di">${drawerIcon(x[1])}</span>${T[x[0]]}</a></li>`).join('');
}
function openDrawer(open, fromBack) {
  const was = $('#drawer').classList.contains('open');
  if (open && !was) overlayPush('drawer');
  if (!open && was && !fromBack) overlayPop();
  $('#drawer').classList.toggle('open', open); $('#drawer').style.transform = ''; $('#scrim').style.opacity = '';
  $('#drawer').setAttribute('aria-hidden', String(!open));
  $('#scrim').hidden = !open;
}
$('#scrim').onclick = () => openDrawer(false);
// a drawer link replaces the drawer's history entry, so Back from the new page returns to the page under the drawer
$('#drawer-items').addEventListener('click', e => {
  const a = e.target.closest('a'); if (!a) return;
  e.preventDefault();
  $('#drawer').classList.remove('open'); $('#drawer').setAttribute('aria-hidden', 'true'); $('#scrim').hidden = true;
  const to = a.getAttribute('href');
  if (history.state && history.state.ov) { if (to === location.hash) history.back(); else { history.replaceState(null, '', to); onNav(); } }
  else location.hash = to;
});
$('#search-btn').innerHTML = svg('search');
$('#search-close').innerHTML = svg('back');
let isTop = true, curActive = '', startN = 0;
// Back with no page of this session behind it (the installed app reopens on the last page it showed, alone in its
// history) would do nothing, and an inner page has no menu button: go up to the page's section instead
function goBack() {
  const canBack = navN > startN || (!STANDALONE && history.length > 1);
  if (canBack) return history.back();
  navKind = 'back'; location.replace('#/' + (curActive || 'monsters'));
}
$('#nav-btn').onclick = () => isTop ? openDrawer(true) : goBack();
$('#search-btn').onclick = () => { location.hash = '#/search'; };
$('#search-close').onclick = () => goBack();
let searchTimer;
$('#search-input').addEventListener('input', () => { clearTimeout(searchTimer); searchTimer = setTimeout(() => renderSearch($('#search-input').value), 120); });

function chrome({ title, top = false, tabs = null, tab = null, base = '', active = '', action = null, fab = null }) {
  isTop = top; curActive = active;
  const ab = $('#act-btn');
  ab.hidden = !action;
  if (action) { ab.innerHTML = svg(action.icon); ab.setAttribute('aria-label', action.label || ''); ab.onclick = action.run; }
  const fb = $('#fab');
  fb.hidden = !fab;
  if (fab) { fb.innerHTML = svg(fab.icon); fb.onclick = fab.run; }
  $('#nav-btn').innerHTML = svg(top ? 'menu' : 'back');
  $('#tb-title').textContent = title;
  document.title = title === T.app ? T.app : `${title} · ${T.app}`;
  const tb = $('#tabs');
  if (tabs) {
    tb.hidden = false;
    tb.innerHTML = tabs.map(([k, label]) => `<button data-k="${k}" class="${k === tab ? 'on' : ''}">${esc(label)}</button>`).join('');
    tb.onclick = e => { const b = e.target.closest('button'); if (b) { navKind = 'tab'; location.replace(base + '/' + b.dataset.k); } };
    const on = tb.querySelector('.on'); if (on) on.scrollIntoView({ inline: 'center', block: 'nearest' });
  } else tb.hidden = true;
  $('#toolbar').classList.toggle('has-tabs', !!tabs);
  buildDrawer(active);
}

// ---------------------------------------------------------------- list cell builders
const row = ({ h, icon = '', nm, sub = '', val = '', large = false, cls = '', style = '' }) =>
  `<a class="li${large ? ' large' : ''}${cls ? ' ' + cls : ''}" ${h ? `href="${h}"` : ''} ${style ? `style="${style}"` : ''}>${icon}<div class="tx"><div class="nm">${nm}</div>${sub ? `<div class="sub">${sub}</div>` : ''}</div>${val ? `<div class="val">${val}</div>` : ''}</a>`;
const secH = (t, r = '', icon = '') => `<div class="sec">${icon}${esc(t)}${r ? `<span class="r">${r}</span>` : ''}</div>`;
const prop = (k, v) => `<div class="prop"><div class="k">${esc(k)}</div><div class="v">${v}</div></div>`;
const monIcon = m => m.icon ? `<img class="ic" src="${m.icon}" alt="">` : `<span class="ic mono">${esc(N(m.n)).slice(0, 2)}</span>`;
const rarCol = r => `var(--r${Math.min(11, Math.max(1, r || 1))})`;
// decoration slots drawn with the equipment screen's own marks (tools/disc/menuicons.js): `used` slots hold a jewel,
// then the empty ones, then one "no slot" mark per missing slot up to 3 (`none` false leaves those out)
const slotImg = k => `<img class="slot${k === 'slotNone' ? ' none' : ''}" src="${(DB.menuicons || {})[k]}" alt="">`;
const slotsTxt = (n, used = 0, none = true) => {
  if (!(DB.menuicons || {}).slot) return n ? '◯'.repeat(n) + (none ? '—'.repeat(3 - n) : '') : none ? '———' : '';
  return `<span class="slotimgs" title="${n}">` + slotImg('slotFull').repeat(Math.min(used, n)) + slotImg('slot').repeat(Math.max(0, n - used)) + (none ? slotImg('slotNone').repeat(3 - n) : '') + '</span>';
};
function matRows(cr) {
  if (!cr) return '';
  return Object.entries(cr).map(([id, q]) => {
    const it = DB.items[id];
    if (!id) return row({ icon: gi('item'), nm: `<i>${esc(T.nothingCaught)}</i>`, val: ch + '%', cls: 'dense' });
    return row({ h: href('item', id), icon: itemIcon(id), nm: esc(it ? N(it.n) : '#' + id), val: '×' + q });
  }).join('');
}
function sharpBar(sh, up) {
  // only the top color is stored: draw red..top as equal blocks, with the +1 color as a thin extension
  let h = '<span class="sharp">';
  for (let i = 0; i <= sh; i++) h += `<i style="width:${100 / 6}%;background:var(--sh${i})"></i>`;
  if (up > sh) h += `<i style="width:${100 / 12}%;background:var(--sh${up});opacity:.55"></i>`;
  return h + '</span>';
}
// real bar from the disc: segment lengths (red..white) out of 450 hits
function sharpSeg(seg) {
  return '<span class="sharp">' + seg.map((v, i) => v ? `<i style="width:${(v / 450 * 100).toFixed(2)}%;background:var(--sh${i})"></i>` : '').join('') + '</span>';
}
const wSharp = w => w.d && w.d.sharp ? sharpSeg(w.d.sharp) : w.s && !w.gun && !w.bow ? sharpBar(w.s.sh, w.s.sh1) : '';
function weaponSpecial(s, short = false) {
  if (!s) return '';
  const out = [];
  if (s.el) out.push(`${elIcon(s.el)}${short ? '' : esc(elName(s.el)) + ' '}${s.ehid ? '(' + s.ev + ')' : s.ev}`);
  if (s.el2) out.push(`${elIcon(s.el2)}${short ? '' : esc(elName(s.el2)) + ' '}${s.ehid2 ? '(' + s.ev2 + ')' : s.ev2}`);
  if (s.st) out.push(`${ailIcon(s.st)}${short ? '' : esc(G.st[s.st]) + ' '}${s.shid ? '(' + s.sv + ')' : s.sv}`);
  return out.join(' ');
}

// ---------------------------------------------------------------- views
const V = $('#view');
function render(html) { V.innerHTML = html; paintIcons(V); secRestore(); }

// collapsible section headers: a tap on a header hides what follows it up to the next header; the closed headers are
// remembered per kind of page (closing "Create" on one weapon closes it on every weapon)
const SEC_KEY = 'mh3u-db-closed';
const secClosed = (() => { try { return new Set(JSON.parse(localStorage.getItem(SEC_KEY)) || []); } catch { return new Set(); } })();
const secId = h => (location.hash.split('/')[1] || '') + '|' + [...h.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join('').trim();
const isSec = el => el.classList.contains('sec') && !el.classList.contains('mini');
function secSet(h, closed) {
  h.classList.toggle('closed', closed);
  for (let n = h.nextElementSibling; n && !isSec(n); n = n.nextElementSibling) n.classList.toggle('sec-hide', closed);
}
function secRestore() { if (secClosed.size) V.querySelectorAll('.sec:not(.mini)').forEach(h => { if (secClosed.has(secId(h))) secSet(h, true); }); }
V.addEventListener('click', e => {
  const h = e.target.closest('.sec');
  if (!h || !isSec(h) || e.target.closest('a, button, input, select, label')) return;
  const closed = !h.classList.contains('closed'), id = secId(h);
  secSet(h, closed);
  if (closed) secClosed.add(id); else secClosed.delete(id);
  localStorage.setItem(SEC_KEY, JSON.stringify([...secClosed]));
});

// ----- monsters
function viewMonsters(tab) {
  const hasSmall = DB.monsters.some(m => m.small);
  const tabs = hasSmall ? [['large', T.large], ['small', T.small]] : null;
  if (tab !== 'small') tab = 'large';
  chrome({ title: T.monsters, top: true, active: 'monsters', tabs, tab, base: '#/monsters' });
  const list = DB.monsters.filter(m => !!m.small === (tab === 'small'));
  render(`<div class="list">${list.map(m => row({ h: href('monster', m.id), icon: monIcon(m), nm: esc(N(m.n)), large: true })).join('')}</div>`);
}

function hpBlock(m) {
  const r = m.rankhp;
  const cells = [prop(T.hpBase, fmt(m.hp))];
  if (r) {
    const rng = a => a ? (a[0] === a[1] ? fmt(a[0]) : `${fmt(a[0])} – ${fmt(a[1])}`) : '';
    if (r.v) cells.push(prop(`${T.hp} ${T.hpVillage}`, rng(r.v)));
    if (r.lr) cells.push(prop(`${T.hp} ${T.lr}`, rng(r.lr)));
    if (r.vh) cells.push(prop(`${T.hp} ${T.hpVillage} ${T.hr}`, rng(r.vh)));
    if (r.hr) cells.push(prop(`${T.hp} ${T.hr}`, rng(r.hr)));
    if (r.g) cells.push(prop(`${T.hp} ${T.g}`, rng(r.g)));
  }
  if (m.rage) cells.push(prop(T.rageDur, sec(m.rage.dur)), prop(T.rageAtk, '×' + m.rage.atk), prop(T.rageDef, '×' + m.rage.def));
  return `<div class="props">${cells.join('')}</div>`;
}
function ailBlock(m) {
  if (DB.game === 'mh3u' && !m.ail) return '';
  const names = { poison: DB.ailn[lang][0], sleep: DB.game === 'mh3u' ? DB.ailn[lang][2] : DB.ailn[lang][1], para: DB.game === 'mh3u' ? DB.ailn[lang][1] : DB.ailn[lang][2], stun: G.stun, exhaust: G.exhaust };
  if (!m.ail || !Object.keys(m.ail).length) return secH(T.status) + `<div class="empty">${T.immune}</div>`;
  let h = `<div class="tbl"><table class="dmg"><thead><tr><th></th><th>${T.initial}</th><th>${T.increase}</th><th>${T.max}</th><th>${T.duration}</th><th>${T.decay}</th></tr></thead><tbody>`;
  for (const k of ['poison', 'sleep', 'para', 'stun', 'exhaust']) {
    const a = m.ail[k];
    const ic = DB.ailicon[k] ? `<img class="ic" src="${DB.ailicon[k]}" alt="">` : (k === 'poison' ? ailIcon(1) : k === 'sleep' ? ailIcon(3) : k === 'para' ? ailIcon(2) : '');
    if (!a) { h += `<tr><td>${ic}${esc(names[k])}</td><td colspan="5" class="lo">${T.immune}</td></tr>`; continue; }
    let dur = k === 'exhaust' ? '–' : sec(a.dur);
    if (k === 'poison' && a.per) { const ticks = Math.floor((a.dur - 1) / a.per) + 1; dur += `<br><small>${a.dmg * ticks} ${T.poisonDmg}</small>`; }
    h += `<tr><td>${ic}${esc(names[k])}</td><td>${a.lim}</td><td>+${a.step}</td><td>${a.max}</td><td>${dur}</td><td>−${a.dec_a}/${sec(a.dec_f)}</td></tr>`;
  }
  return secH(T.status) + h + '</tbody></table></div>';
}
function trapBlock(m) {
  const TR = m.traps;
  if (!TR || (!TR.pit && !TR.shock)) return '';
  const spec = { pit: { step: 300, floor: 240 }, shock: { step: 150, floor: 150 } };
  let h = `<div class="tbl"><table class="dmg"><thead><tr><th></th><th>${T.normal}</th><th>${T.enraged}</th><th>${T.tired}</th></tr></thead><tbody>`;
  for (const k of ['shock', 'pit']) {
    const r = TR[k]; if (!r) continue;
    const S = spec[k];
    const at = (b, n) => Math.max(S.floor, b - S.step * (n - 1));
    let n = 1; while (DB.game !== 'mh3u' && n < 6 && r.some(b => at(b, n) > S.floor)) n++;   // 3U: the shorter later traps (Tri's rule) are not checked in 3U's code
    for (let i = 1; i <= n; i++) {
      h += `<tr><td>${i === 1 ? `${itemIcon(DB.game === 'mh3u' ? (k === 'pit' ? 79 : 80) : k === 'pit' ? 3 : 4)}${esc(G[k])}` : `<span style="padding-left:26px"></span>`} ${DB.game === 'mh3u' ? '' : `<small>${T.attempt} ${i}${i === n ? '+' : ''}</small>`}</td>${r.map(b => `<td>${sec(at(b, i))}</td>`).join('')}</tr>`;
    }
  }
  return secH(T.traps) + h + '</tbody></table></div>';
}
function weakBlock(m) {
  if (!m.weak) return '';
  const r = a => a.map((v, i) => `${[T.lowR, T.highR, T.gR][i]} ${v}%`).join(' · ');
  return `<div class="props">${m.cap ? prop(T.capAt, r(m.cap)) : ''}${prop(T.weakAt, r(m.weak))}</div><div class="note">${T.weakNote}</div>`;
}
function breakBlock(m) {
  if (!m.breaks.length) return '';
  return secH(T.breaks) + '<div class="list">' + m.breaks.map(b =>
    row({ nm: esc(N(b.n)), val: `<small>${b.k === 'c' || b.k === 's' ? '✂ ' + T.sev : '✦ ' + T.brk}</small>`, cls: 'dense' })).join('') + '</div>';
}
function dmgBlock(m) {
  const hIc = (i, t) => DB.elicon[i] ? `<img src="${DB.elicon[i]}" alt="">` : i >= 3 ? elIcon(i - 2) : `<small>${esc(t.slice(0, 3))}</small>`;
  const head = `<tr><th>${T.part}</th>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => { const t = i < 3 ? [T.cut, T.impact, T.shot][i] : DB.el[lang][i - 3]; return `<th title="${esc(t)}">${hIc(i, t)}</th>`; }).join('')}<th title="${T.ko}">${DB.ailicon.stun ? `<img src="${DB.ailicon.stun}" alt="">` : `<small>${T.ko}</small>`}</th></tr>`;
  const cls = (v, i) => i < 3 ? (v >= 45 ? 'hi' : v >= 30 ? 'mid' : v < 20 ? 'lo' : '') : (v >= 25 ? 'hi' : v >= 15 ? 'mid' : v < 5 ? 'lo' : '');
  let body = '';
  for (const [zi, z] of m.zones.entries()) {
    const bk = m.breaks.find(b => N(b.n) === N(z.n));
    body += `<tr data-z="${zi}"><td>${esc(N(z.n))}${bk ? `<span class="mark">${bk.k === 'c' || bk.k === 's' ? '✂' : '✦'}</span>` : ''}</td>${z.v.map((v, i) => `<td class="${i < 8 ? cls(v, i) : ''}">${v}</td>`).join('')}</tr>`;
    if (z.alt) body += `<tr class="alt" data-z="${zi}"><td>↳ ${esc(N(m.altn))}</td>${z.alt.map(v => `<td>${v}</td>`).join('')}</tr>`;
  }
  let h = `<div class="tbl"><table class="dmg"><thead>${head}</thead><tbody>${body}</tbody></table></div>`;
  if (m.altn) h += `<div class="note">↳ <b>${esc(N(m.altn))}</b>: ${esc(N(m.altd))}</div>`;
  // elemental weakness summary (best zone per element), like the GHS "weakness" strip
  const best = [3, 4, 5, 6, 7].map(i => [i, Math.max(...m.zones.map(z => Math.max(z.v[i], z.alt ? z.alt[i] : 0)))]).sort((a, b) => b[1] - a[1]);
  const _f = 0;
  const fig = m.img && m.zmap ? `<div class="hero zfig"><div class="zwrap"><img src="${m.img}" alt=""><canvas class="zov" width="${m.zmap.w}" height="${m.zmap.h}"></canvas></div><div class="zsel">${T.tapPart}</div>${hiddenZones(m).length ? `<div class="note">${esc(T.hidParts(hiddenZones(m).map(z => N(m.zones[z].n)).join(', ')))}</div>` : ''}</div>` : '';
  h = fig + secH(T.element) + `<div class="props">${best.map(([i, v]) => prop(DB.el[lang][i - 3], `${DB.elicon[i] ? `<img src="${DB.elicon[i]}" alt="">` : elIcon(i - 2)}${v ? '★'.repeat(v >= 25 ? 3 : v >= 15 ? 2 : 1) : '✕'}`)).join('')}</div>` + secH(T.damage) + h;
  return h;
}
// Damage tab: tap a part on the render or a row of the table to light that part up (as on MHTri-weakness).
// m.zmap is the render's per-pixel zone map: run-length pairs (zone index or 255 for background, count).
function unpackZones(w, h, rle) {
  const b = atob(rle), px = new Uint8Array(w * h);
  for (let i = 0, k = 0; i < b.length; i += 2) { const n = b.charCodeAt(i + 1); px.fill(b.charCodeAt(i), k, k + n); k += n; }
  return px;
}
function zonePixels(m) { return m._zpx || (m._zpx = unpackZones(m.zmap.w, m.zmap.h, m.zmap.rle)); }
// zones hidden in the drawing (m.zmap.under): drawn striped over the part that covers them when selected
function hiddenPixels(m) { return m.zmap.under ? (m._zun || (m._zun = unpackZones(m.zmap.w, m.zmap.h, m.zmap.under))) : null; }
const hiddenZones = m => { const un = hiddenPixels(m); return un ? [...new Set(un)].filter(v => v !== 255) : []; };
function wireZones(m) {
  const cv = V.querySelector('canvas.zov'); if (!cv) return;
  const { w, h } = m.zmap, px = zonePixels(m), un = hiddenPixels(m), ctx = cv.getContext('2d'), lbl = V.querySelector('.zsel');
  const rows = [...V.querySelectorAll('table.dmg tr[data-z]')];
  let cur = null;
  const draw = z => {
    const img = ctx.createImageData(w, h), D = img.data;
    for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) {
      const v = px[i]; if (v === 255) continue;
      const o = i * 4, r = x < w - 1 ? px[i + 1] : 255, d = y < h - 1 ? px[i + w] : 255, l = x > 0 ? px[i - 1] : 255, u = y > 0 ? px[i - w] : 255;
      const edge = (r !== 255 && r !== v) || (d !== 255 && d !== v);
      if (z == null) { if (edge) { D[o] = D[o + 1] = D[o + 2] = 0; D[o + 3] = 70; } continue; }
      if (v !== z) {
        if (un && un[i] === z && (x + y) % 6 < 3) { D[o] = 0xff; D[o + 1] = 0x80; D[o + 2] = 0x00; D[o + 3] = 200; continue; }
        D[o] = D[o + 1] = D[o + 2] = 255; D[o + 3] = 185; continue;
      }
      const rim = r !== v || d !== v || l !== v || u !== v;
      if (rim) { D[o] = 0xff; D[o + 1] = 0x6f; D[o + 2] = 0x00; D[o + 3] = 255; } else { D[o] = 0xff; D[o + 1] = 0x98; D[o + 2] = 0x00; D[o + 3] = 70; }
    }
    ctx.putImageData(img, 0, 0);
  };
  const select = z => {
    cur = z === cur ? null : z;
    draw(cur);
    rows.forEach(tr => tr.classList.toggle('on', +tr.dataset.z === cur));
    lbl.textContent = cur == null ? T.tapPart : N(m.zones[cur].n);
    lbl.classList.toggle('on', cur != null);
  };
  cv.addEventListener('click', e => {
    const r = cv.getBoundingClientRect();
    const x = Math.floor((e.clientX - r.left) / r.width * w), y = Math.floor((e.clientY - r.top) / r.height * h);
    let v = px[y * w + x];
    if (v === 255 || v === undefined) { // a near miss on a thin part (tail tip, horn): take the closest zone pixel within a few pixels
      let best = 1e9; v = null;
      for (let dy = -6; dy <= 6; dy++) for (let dx = -6; dx <= 6; dx++) {
        const X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= w || Y >= h) continue;
        const q = px[Y * w + X], dd = dx * dx + dy * dy; if (q !== 255 && dd < best) { best = dd; v = q; }
      }
      if (v == null) { if (cur != null) select(cur); return; }
    }
    select(v);
    const tr = rows.find(t => +t.dataset.z === v); if (tr) tr.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  });
  rows.forEach(tr => tr.addEventListener('click', () => {
    select(+tr.dataset.z);
    if (cur != null) cv.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }));
  draw(null);
}
// ----- Best weapons tab: one hit of a chosen move with every weapon of a type against one part, ranked
// Formula of hit_damage_em (Pl/pl_hit.cpp), Pl_attack_set_sub and fn_80270018 (Pl/pl_act.cpp), em_damage_bonus_apply
// (enemy): numbers in DB.motions (tools/disc/motions.js) and DB.defScale / DB.angerDef (tools/disc/quests.js).
const BW_KEY = 'mh3u-db-bestw';
const bwDefault = () => ({ k: 'GS', mv: 0, zi: {}, alt: false, q: '', rage: false, up: false, awk: true, avg: true, draw: false, atk: 0, ce: 0, el: 0, hp: 0, fort: 0, charm: false, talon: false, drug: 0, seed: 0, sp: 0, ph: true, dcrit: false, pdraw: false, chal: 0, demon: false });
// MH3U: skill ids = activation rows (DB.actn), items by id
const bwLoad = () => { try { return Object.assign(bwDefault(), JSON.parse(localStorage.getItem(BW_KEY)) || {}); } catch { return bwDefault(); } };
// top sharpness colour of a weapon (segments red..purple from the disc, else the stored top colour)
const bwSharp = (w, up) => { const a = w.d && (up ? w.d.sharpUp : w.d.sharp); if (a) { let t = 0; a.forEach((v, i) => { if (v > 0) t = i; }); return t; } return up ? w.s.sh1 : w.s.sh; };
// the levels a quest may spawn the monster at (roll 1: ±2, roll 2: ±1) and their defense rates
function bwQuestDef(em, qs) {
  if (qs && qs.def != null) return { def: qs.def, lo: qs.def, hi: qs.def }; // MH3U: the quest monster's defense row
  const D = DB.defScale && DB.defScale[em]; if (!D || !qs) return null;
  const d = qs.roll === 1 ? [-2, -1, 0, 1, 2] : qs.roll === 2 ? [-1, 0, 1] : [0];
  const v = d.map(x => D[Math.min(60, Math.max(0, qs.lv + x))]);
  return { def: D[Math.min(60, Math.max(0, qs.lv))], lo: Math.min(...v), hi: Math.max(...v) };
}
const SHELLS = ['shell', 'shellc', 'burst', 'wfire'];
function bwHit(c, w, mvE, hz, def) {
  const M = DB.motions, C = M.classes[w.k], K = M.consts, s = w.s, tr = Math.trunc;
  const [name, lv, mv, , , blunt, ko0, withEl] = mvE;
  if (SHELLS.includes(name)) { // Gunlance shells (updateAttackMul 0x9ea3d0): fixed shell + fire damage, no hitzone
    const S = M.shell, ty = w.shell ? w.shell[0] : 0, sl = w.shell ? w.shell[1] - 1 : 0;
    let [p, f] = name === 'wfire' ? S.wf[sl] : S.tbl[sl * 3 + ty];
    const r = (name === 'shellc' ? S.charge[ty] : name === 'burst' ? S.burst[ty] : 1) * S.art[c.art || 0] * (c.fbomb ? S.art[1] : 1); // Felyne Bombardier x1.1 (0x9ea588)
    const shl = bwSharp(w, c.up);
    p *= r; f *= r;
    if (name !== 'wfire' && shl <= 1) { p *= 0.75; f *= 0.75; }   // red / orange sharpness: shells x0.75, not Wyvern's Fire (0x9ea5b0, sharpness pd5c+0xAF3)
    return { tot: (p + f) * def, p: p * def, e: f * def, ko: 0, sh: shl, elOn: true, el: 1 };
  }
  const sh = bwSharp(w, c.up);
  // MH3U true attack (0x907b24): items and skills added, x Fortify, x Adrenaline / Worrywart, + 0.9 and truncated,
  // cap 750; Demondrug +5 / Mega +7 (0x8ff7a4), Might Seed +10 / +25 (one slot, 0x8d5044); Challenger with the
  // monster enraged +10 / +25 (0x907d04)
  let a = w.d.raw + (c.charm ? 6 : 0) + (c.talon ? 9 : 0) + [0, 5, 7][c.drug] + [0, 10, 25][c.seed] + [0, 10, 15, 20, -5, -10, -15][c.atk]
    + (c.rage ? [0, 10, 25][c.chal || 0] : 0);
  if (c.fort) a *= K.fortify[c.fort];
  if (c.hp === 1) a *= K.adrenaline; else if (c.hp === 2) a *= K.worry;
  a = a <= 0 ? 1 : tr(a + 0.9);
  const rate = Math.max(1, Math.min(750, a)) / 100;
  // Pl_attack_set_sub: spirit gauge, power phial, then the critical
  let life = mv;
  if (w.k === 'LS' && c.sp) life = tr(life * K.spirit[c.sp]);
  if (w.k === 'DB' && c.demon && K.dbDemon) life = tr(life * K.dbDemon); // demon mode (0x919d74)
  const ph = w.k === 'SwAxe' && c.ph ? s.ph : 0;
  if (ph === 1) life = tr(life * K.phial);
  const gsCharge = w.k === 'GS' && (name === 'vslash' || name === 'charged2') ? lv : 0;
  let eb = tr((s.ev || 0) / 10);
  if (c.el === 1) eb = tr(eb * 1.2); else if (c.el === 2) eb = tr(eb * 0.85);
  if (ph === 2) eb = tr(eb * (K.phialEl || K.phial));
  if (w.k === 'SnS' && K.snsEl) eb = eb * K.snsEl;
  let el2On = false;
  if (w.k === 'DB' && s.el2) {
    // MH3U dual-element blades (0x919d74): every element field is asked for both slots, so the hit keeps the value of the
    // element later in the game's order (fire, water, thunder, dragon, ice); the blade (record +0x15) then picks one
    // element; the value is x0.7, truncated, run through the element skills again and x0.7 again
    const ord = { 1: 0, 2: 1, 3: 2, 5: 3, 4: 4 }, later = ord[s.el2] > ord[s.el] ? s.ev2 : s.ev, sk = c.el === 1 ? 1.2 : c.el === 2 ? 0.85 : 1;
    eb = tr(tr(tr(later / 10) * sk) * K.dbEl);
    eb = tr(eb * sk * K.dbEl);
    el2On = !mvE[8];
  } else if (w.k === 'DB' && K.dbEl) eb = eb * K.dbEl;     // MH3U: Dual Blades element x0.7
  if (gsCharge && K.gsEl) eb = eb * K.gsEl[gsCharge];       // MH3U: Great Sword charge level element rate
  const el = ph === 4 ? 5 : el2On ? s.el2 : s.el, elOn = !!el && (!(el2On ? s.ehid2 : s.ehid) || c.awk || ph === 2 || ph === 4);
  let aff = s.aff + [0, 10, 20, 30, -5, -10, -15][c.ce] + (c.rage ? [0, 10, 20][c.chal || 0] : 0) + (s.aff > 0 ? M.sharpAff[sh] : 0);
  const draw = c.draw && ko0 < 0; // the draw-attack records carry a negative stun value
  if (draw && c.dcrit) aff = 100;
  aff = Math.max(-100, Math.min(100, aff)); if (sh < 1 || !c.avg) aff = 0;
  // hit_part_rate_get: the larger of cut hitzone × cut rate and impact hitzone × impact rate (blunt-only moves 0 / 100,
  // Great Sword charges their charge rate)
  const cr = blunt ? 0 : (w.k === 'GS' && (name === 'vslash' || name === 'charged2') ? M.charge[lv] : C.cut), br = blunt ? 100 : C.blunt;
  const part = Math.max(cr / 100 * hz[0] / 100, br / 100 * hz[1] / 100);
  const cut = M.sharpRaw[sh] * part, e = elOn && withEl ? M.sharpEl[sh] * eb * hz[2 + el] / 100 : 0;
  const one = L => { const p = rate * L * cut, x = p + e; let t = x > 0 && x < 1 ? 1 : tr(x); if (t > 0) { t = tr(t * def); if (t < 1) t = 1; } return { p: p * def, t }; };
  const n = one(life), k = aff > 0 ? one(tr(life * K.crit)) : aff < 0 ? one(Math.max(1, tr(life * K.critNeg))) : n, pr = Math.abs(aff) / 100;
  const koV = ko0 > 0 ? ko0 : draw && c.pdraw ? -ko0 : 0;
  return { tot: n.t * (1 - pr) + k.t * pr, p: n.p * (1 - pr) + k.p * pr, e: e * def, ko: tr(koV * M.sharpSt[sh]), sh, elOn, el };
}
function viewBestWeapons(m) {
  const c = bwLoad(), M = DB.motions, MT = MOVE_TERMS[lang] || MOVE_TERMS.en;
  if (!M.classes[c.k]) c.k = 'GS';
  const moves = M.classes[c.k].moves; if (!moves[c.mv]) c.mv = 0;
  const zi = Math.min(c.zi[m.id] || 0, m.zones.length - 1), z = m.zones[zi];
  const useAlt = c.alt && m.altn && z.alt, hz = useAlt ? z.alt : z.v;
  // quests with this monster: value "<quest id>:<index in q.mons>"
  const qs = [];
  for (const q of (DB.quests || []).slice().sort((a, b) => 'vcae'.indexOf(a.reg) - 'vcae'.indexOf(b.reg) || a.rank - b.rank || a.star - b.star))
    q.mons.forEach((x, i) => { if (x.em === m.id) qs.push({ v: q.id + ':' + i, q, x }); });
  const qSel = qs.find(o => o.v === c.q), qd = qSel ? bwQuestDef(m.id, qSel.x) : null;
  const anger = (DB.angerDef || {})[m.id] || 1;
  const def = (qd ? qd.def : 1) * (c.rage ? anger : 1);
  const mvName = mvE => { const [n, lv, mv, uw, seq] = mvE;
    if (SHELLS.includes(n)) return T.bwShell[n];
    if (n === 'rec') return `${seq ? seq + ' — ' : ''}${T.bwRec(lv)}${uw ? ' · ' + MT.water : ''} (${mv})`;
    const nm = MT.mv[n] + (lv ? (n === 'spirit3' ? MT.hit[lv] : n === 'spirit' ? ' ' + lv : MT.lv.replace('{n}', lv)) : '');
    return `${seq.replace(/\{(\w)\}/g, (_, k) => MT.seq[k])} — ${nm}${uw ? ' · ' + MT.water : ''} (${mv})`; };
  const f2 = v => v.toLocaleString(lang, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const f1 = v => (Math.round(v * 10) / 10).toLocaleString(lang, { maximumFractionDigits: 1 });
  const opt = (v, l, cur) => `<option value="${esc(String(v))}" ${String(cur) === String(v) ? 'selected' : ''}>${esc(l)}</option>`;
  const selRow = (key, label, opts, icon = svg('filter')) => `<label class="li dense"><span class="ic">${icon}</span><div class="tx"><div class="nm">${esc(label)}</div></div><select class="bg-sel" data-bw="${key}">${opts.map(([v, l]) => opt(v, l, c[key])).join('')}</select></label>`;
  const chk = (key, label) => `<label class="li dense"><span class="ic">${svg('filter')}</span><div class="tx"><div class="nm">${esc(label)}</div></div><input type="checkbox" data-bw="${key}" ${c[key] ? 'checked' : ''}></label>`;
  const A = i => esc(N(Object.fromEntries(LANGS.map(l => [l, (DB.actn[l] || DB.actn.en)[i]]))));
  const I = id => DB.items[id] ? N(DB.items[id].n) : '#' + id;
  const hasDraw = moves[c.mv][6] < 0, isShell = SHELLS.includes(moves[c.mv][0]);
  let h = '<div class="chips">' + m.zones.map((x, i) => `<button data-bwz="${i}" class="${i === zi ? 'on' : ''}">${esc(N(x.n))}</button>`).join('') + '</div>'
    + `<div class="note">${[[T.cut, hz[0]], [T.impact, hz[1]], ...[1, 2, 3, 4, 5].map(i => [elName(i), hz[2 + i]]), [T.ko, hz[8]]].map(([k, v]) => `${esc(k)} <b>${v}</b>`).join(' · ')}</div>`
    + '<div class="list asb">'
    + (m.altn && m.zones.some(x => x.alt) ? chk('alt', T.bwAlt(N(m.altn))) : '')
    + selRow('k', T.weapon, WF_KINDS.filter(k => M.classes[k]).map(k => [k, kindName(k)]), eqIcon(c.k, 6))
    + selRow('mv', T.bwMove, moves.map((x, i) => [i, mvName(x)]))
    + (c.k === 'LS' ? selRow('sp', T.bwSpirit, T.bwSpiritN.map((n, i) => [i, n])) : '')
    + (c.k === 'SwAxe' ? chk('ph', T.bwPhial) : '')
    + (c.k === 'DB' ? chk('demon', T.bwDemon) : '')
    + (hasDraw ? chk('draw', T.bwDraw) : '')
    + `<label class="li dense"><span class="ic">${gi('quest')}</span><div class="tx"><div class="nm">${esc(T.bwQuest)}</div></div><select class="bg-sel" data-bw="q">${opt('', T.bwNoQuest, c.q)}${qs.map(o => opt(o.v, `${qRank(o.q)} ${stars(o.q.star)} ${N(o.q.n)}`, c.q)).join('')}</select></label>`
    + chk('rage', T.bwRage + (anger !== 1 ? ` (×${f2(anger)})` : ''))
    + (isShell ? '' : chk('up', A(23)) + chk('awk', A(203)) + chk('avg', T.bwAvg))
    + '</div>' + secH(T.bwSkills) + '<div class="list asb">'
    + (isShell ? '' : ''
    + selRow('atk', T.bwAtkSkill, [[0, T.bwNone], ...[75, 76, 77, 78, 79, 80].map((id, i) => [i + 1, N(Object.fromEntries(LANGS.map(l => [l, (DB.actn[l] || DB.actn.en)[id]])))])])
    + selRow('ce', T.bwCrit, [[0, T.bwNone], ...[25, 26, 27, 28, 29, 30].map((id, i) => [i + 1, N(Object.fromEntries(LANGS.map(l => [l, (DB.actn[l] || DB.actn.en)[id]])))])])
    + selRow('el', T.bwElSkill, [[0, T.bwNone], [1, N(Object.fromEntries(LANGS.map(l => [l, (DB.actn[l] || DB.actn.en)[66]])))], [2, N(Object.fromEntries(LANGS.map(l => [l, (DB.actn[l] || DB.actn.en)[67]])))]])
    + selRow('hp', T.bwHealth, [[0, T.bwNone], [1, N(Object.fromEntries(LANGS.map(l => [l, (DB.actn[l] || DB.actn.en)[166]])))], [2, N(Object.fromEntries(LANGS.map(l => [l, (DB.actn[l] || DB.actn.en)[167]])))]])
    + selRow('chal', A(249).replace(/ \+1$/, ''), [[0, T.bwNone], [1, A(249) + ' (' + T.bwRage + ': +10, +10 %)'], [2, A(250) + ' (' + T.bwRage + ': +25, +20 %)']])
    + selRow('fort', A(204), [[0, T.bwNone], [1, `1 · ×${f2(DB.motions.consts.fortify[1])}`], [2, `2 · ×${f2(DB.motions.consts.fortify[2])}`]]))
    + (c.k === 'GL' ? selRow('art', A(215).replace(/ .*/, ''), [[0, T.bwNone], [1, A(215) + ' (×1.1)'], [2, A(216) + ' (×1.2)']]) : '')
    + (isShell && DB.kitchen ? chk('fbomb', N(DB.kitchen.skills.find(x => x.id === 0x2b).n) + ' (×1.1)') : '')
    + (hasDraw ? chk('dcrit', A(185)) + chk('pdraw', A(201)) : '')
    + '</div>' + (isShell ? '' : secH(T.bwItems) + '<div class="list asb">'
    + chk('charm', I(41) + ' (+6)') + chk('talon', I(42) + ' (+9)')
    + selRow('drug', I(17), [[0, T.bwNone], [1, I(17) + ' (+5)'], [2, I(18) + ' (+7)']], itemIcon(17))
    + selRow('seed', I(197), [[0, T.bwNone], [1, I(197) + ' (+10)'], [2, I(19) + ' (+25)']], itemIcon(197))
    + '</div>');
  const ws = DB.weapons.filter(w => w.k === c.k && w.s && w.d && w.d.raw);
  const res = ws.map(w => ({ w, r: bwHit(c, w, moves[c.mv], hz, def) })).sort((a, b) => b.r.tot - a.r.tot || b.r.p - a.r.p);
  const max = Math.max(1e-9, ...res.map(x => x.r.p + x.r.e));
  const defTxt = qd ? (qd.lo !== qd.hi ? `×${f2(qd.lo)}–${f2(qd.hi)} (${T.level} ${qSel.x.lv}: ×${f2(qd.def)})` : `×${f2(qd.def)}`) : '×' + f2(1);
  h += secH(T.bwRes, `${esc(T.bwDef)} ${defTxt}${c.rage && anger !== 1 ? ' · ' + esc(T.bwRage) + ' ×' + f2(anger) : ''}`)
    + '<div class="list">' + res.map(({ w, r }, i) => {
      const bar = `<span class="dmgbar"><i style="width:${(r.p / max * 100).toFixed(1)}%"></i><i class="e" style="width:${(r.e / max * 100).toFixed(1)}%;background:var(--el${r.el})"></i></span>`;
      const sub = `${sharpSeg(c.up ? w.d.sharpUp : w.d.sharp)} ${bar} <small>${esc(T.bwPhys)} ${f1(r.p)}${r.e ? ` + ${esc(T.bwEl)} ${f1(r.e)}` : ''}${r.ko ? ` · ${esc(T.bwKo)} ${r.ko}` : ''}</small>`;
      return row({ h: href('weapon', w.id), icon: wIcon(w), nm: `<span class="rk">${i + 1}</span>${esc(N(w.n))}`, sub, val: f1(r.tot) });
    }).join('') + '</div>'
    + `<div class="note">${esc(MT.keys)}</div><div class="note">${esc(T.bwNote)}</div>`;
  render(h);
  function redo() { const y = window.scrollY; route(); window.scrollTo(0, y); }
  const save = () => { localStorage.setItem(BW_KEY, JSON.stringify(c)); redo(); };
  V.querySelectorAll('[data-bwz]').forEach(b => b.onclick = () => { c.zi[m.id] = +b.dataset.bwz; save(); });
  V.querySelectorAll('[data-bw]').forEach(el => el.onchange = () => {
    const k = el.dataset.bw;
    c[k] = el.type === 'checkbox' ? el.checked : ['k', 'q'].includes(k) ? el.value : +el.value;
    if (k === 'k') c.mv = 0;
    save();
  });
}
// GHS-style rank tab: one section per way of getting items, rows = item, ×count, chance
// quest rewards (norm): the game draws a number below the sum of the row weights (quest_lot_pick in
// quest/quest_entry.cpp), so a row's chance is its weight over that sum, not the weight, when a table does not add up to 100
function lotRows(lot, norm = false) {
  const sum = norm ? lot.reduce((a, r) => a + r[2], 0) : 100;
  return lot.map(([id, n, w]) => {
    const ch = sum && sum !== 100 ? Math.round(w / sum * 1000) / 10 : w;
    const it = DB.items[id];
    if (id === 0) return row({ nm: esc(T.nothing), val: ch + '%', cls: 'dense' });  // the game's empty draw
    return row({ h: href('item', id), icon: itemIcon(id), nm: esc(it ? N(it.n) : '#' + id) + (n > 1 ? ` <small class="cnt">×${n}</small>` : ''), val: ch + '%', cls: 'dense' });
  }).join('');
}
function monRewards(m, rank) {
  const R = m.rew[rank];
  let h = '';
  R.carve.forEach((c, i) => {
    const label = c.k === 0 ? T.carveBody : (c.k === 1 && R.tail) ? T.carveTail : T.carveOther;
    h += secH(label, c.n > 1 ? `${c.n} ${T.carves}` : `1 ${T.carve1}`) + lotRows(c.lot);
  });
  if (R.shiny) h += secH(T.shiny) + lotRows(R.shiny);
  if (R.capture) h += secH(T.capture) + lotRows(R.capture);
  R.breaks.forEach((b, i) => { h += secH(`${T.breakOf} ${b.zn ? N(b.zn) : T.part + ' ' + b.part}`) + lotRows(b.lot); });
  if (R.reward) h += secH(T.questReward) + lotRows(R.reward);
  return `<div class="list">${h}</div>`;
}
function monMaterials(m, rank) {
  const ids = Object.entries(DB.items).filter(([, it]) => it.r === rank && (it.mon.includes(m.id))).sort((a, b) => (b[1].p ?? 0) - (a[1].p ?? 0));
  if (!ids.length) return `<div class="empty">${T.noData}</div>`;
  return `<div class="note">${T.chanceNote}</div><div class="list">${ids.map(([id, it]) => row({ h: href('item', id), icon: itemIcon(id), nm: esc(N(it.n)), val: it.p != null ? pct(it.p) : '' })).join('')}</div>`;
}
function viewMonster(id, tab) {
  const m = MON[id]; if (!m) return notFound();
  const hasLR = m.rew ? !!m.rew.lr : Object.values(DB.items).some(it => it.r === 'LR' && it.mon.includes(m.id));
  const hasHR = m.rew ? !!m.rew.hr : Object.values(DB.items).some(it => it.r === 'HR' && it.mon.includes(m.id));
  const tabs = m.small ? [['summary', T.summary]] : [['summary', T.summary], ['damage', T.damage]].concat(DB.motions ? [['best', T.bestW]] : []);
  if (hasLR) tabs.push(['lr', T.lr]);
  if (hasHR) tabs.push(['hr', T.hr]);
  if (m.rew && m.rew.g) tabs.push(['g', T.g]);
  const mq = (DB.quests || []).filter(q => q.mons.some(x => x.em === m.id));
  if (mq.length) tabs.push(['quests', T.quests]);
  if (mwDrop(m.id) || mwPay(m.id)) tabs.push(['moga', T.mw]);
  if (!tabs.some(t => t[0] === tab)) tab = 'summary';
  if (tab === 'moga') { chrome({ title: N(m.n), tabs, tab, base: href('monster', id), active: 'monsters' }); return render(mwBlock(m)); }
  if (tab === 'quests') {
    chrome({ title: N(m.n), tabs, tab, base: href('monster', id), active: 'monsters' });
    let h = '';
    for (const reg of ['v', 'c', 'a', 'e']) {
      const qs = mq.filter(q => q.reg === reg).sort((a, b) => a.rank - b.rank || a.star - b.star);
      if (!qs.length) continue;
      h += secH(qRegion(qs[0]), qs.length) + qs.map(q => { const s = q.mons.find(x => x.em === m.id);
        return row({ h: href('quest', q.id), icon: questIcon(q), nm: esc(N(q.n)), sub: `${esc(qRank(q))} ${stars(q.star)} · ${esc(mapName(q.map))}`, val: (s.hpr ? fmt(s.hpr[0]) + '–' + fmt(s.hpr[1]) : s.hp != null ? fmt(s.hp) : hpRange(m.id, s.lv, s.roll)) + `<small>${T.hp}</small>` }); }).join('');
    }
    return render('<div class="list">' + h + '</div>');
  }
  chrome({ title: N(m.n), tabs, tab, base: href('monster', id), active: 'monsters' });
  if (tab === 'summary') render(`<div class="titlebar">${monIcon(m)}<div><div class="nm">${esc(N(m.n))}</div></div></div>`
    + (m.img ? `<div class="hero"><img src="${m.img}" alt=""></div>` : '') + (m.eco ? `<div class="desc">${esc(N(m.eco))}</div>` : '') + (m.small ? '' : hpBlock(m) + ailBlock(m)) + trapBlock(m) + weakBlock(m) + breakBlock(m));
  else if (tab === 'damage') { render(dmgBlock(m)); wireZones(m); }
  else if (tab === 'best') viewBestWeapons(m);
  else render(m.rew ? monRewards(m, tab) : monMaterials(m, tab === 'lr' ? 'LR' : 'HR'));
}

// ----- weapons
const W_KINDS = ['GS', 'LS', 'SnS', 'DB', 'Hammer', 'HH', 'Lance', 'GL', 'SwAxe', 'LBG', 'HBG', 'Bow'];
function viewWeapons() {
  chrome({ title: T.weapons, top: true, active: 'weapons', action: { icon: 'filter', label: T.wFilter, run: () => { location.hash = '#/wfilter'; } } });
  render(`<div class="grid">${W_KINDS.map(k => `<a href="${href('weapons', k)}">${eqIcon(k, 6, 'gi')}<span>${esc(kindName(k))}</span><small>${DB.weapons.filter(w => w.k === k).length}</small></a>`).join('')}</div>`);
}
function weaponRowInfo(w) {
  const sl = w.d && w.d.slots != null ? ` <span class="slots">${slotsTxt(w.d.slots)}</span>` : '';
  if (w.s) return `<span class="atk">${w.s.atk}</span> ${weaponSpecial(w.s, true)} ${wSharp(w)}${sl}`;
  if (w.d && w.d.wt != null) return `${w.d.atk ? `<span class="atk">${w.d.atk}</span> · ` : ''}${T.weight} ${w.d.wt}${w.cap != null ? ` · ${T.capacity} ${w.cap}` : ''}`;
  if (w.cap != null) return `${T.capacity} ${w.cap}`;
  return '';
}
const wIcon = w => eqIcon(w.k, w.d && w.d.rar);
// Tree rows with guide lines. A single upgrade stays in its parent's column (drawn as a straight line)
// only when nothing else follows at that depth; branches indent. A weapon with two parents is drawn under
// the first and shown again, dimmed, as a link under the second, so every row hangs from its real parent.
const TREE_STEP = 20, treeX = c => 30 + c * TREE_STEP;
const tg = (cls, c, w) => `<i class="tg ${cls}" style="left:${treeX(c)}px${w ? `;width:${w}px` : ''}"></i>`;
function viewWeaponTree(kind) {
  if (!W_KINDS.includes(kind)) return notFound();
  chrome({ title: kindName(kind), active: 'weapons', action: WF_KINDS.includes(kind) ? { icon: 'filter', label: T.wFilter, run: () => { location.hash = href('wfilter', kind); } } : null });
  const list = DB.weapons.filter(w => w.k === kind);
  const seen = new Set(); let h = '';
  const guides = (open, inc, d, kids) => [...open].map(c => tg('v', c)).join('')
    + (inc ? tg(inc.last ? 't' : 'v', inc.col) + (inc.col < d ? tg('e', inc.col, treeX(d) - 14 - treeX(inc.col)) : '') : '')
    + (kids ? tg('b', d) : '');
  const walk = (w, d, open, inc) => {
    seen.add(w.id);
    const kids = (w.c || []).filter(c => WEP[c]);
    h += row({ h: href('weapon', w.id), icon: guides(open, inc, d, kids.length) + wIcon(w), nm: esc(N(w.n)), sub: weaponRowInfo(w), style: `--d:${d}` });
    const straight = kids.length === 1 && !seen.has(kids[0]) && (!inc || inc.last);
    kids.forEach((c, i) => {
      const last = i === kids.length - 1, kd = straight ? d : d + 1, sub = last ? open : new Set([...open, d]);
      if (seen.has(c)) {
        const k = WEP[c], others = k.p.filter(p => p !== w.id && WEP[p]).map(p => esc(N(WEP[p].n))).join(', ');
        h += row({ h: href('weapon', c), icon: guides(open, { col: d, last }, kd, 0) + wIcon(k), nm: esc(N(k.n)), cls: 'ref',
          sub: `${T.alsoFrom} ${others}`, style: `--d:${kd}` });
      } else walk(WEP[c], kd, sub, { col: d, last });
    });
  };
  for (const w of list.filter(w => !w.p || !w.p.length)) walk(w, 0, new Set(), null);
  for (const w of list) if (!seen.has(w.id)) walk(w, 0, new Set(), null); // anything not reachable from a root
  render(`<div class="list tree">${h}</div>`);
}
// weapon filter, reached only from the Weapons section (its toolbar button): blademaster weapons by type, element or
// status (hidden ones optional), phial, attack, affinity, slots, sharpness (with or without Sharpness +1) and rarity
const WF_KEY = 'mh3u-db-wfilter';
const WF_KINDS = ['GS', 'LS', 'SnS', 'DB', 'Hammer', 'HH', 'Lance', 'GL', 'SwAxe'];
const wfDefault = () => ({ k: 'all', el: 'any', hid: true, ph: 0, atk: 0, aff: -100, sl: 0, sh: 0, up: false, rar: 1, sort: 'atk' });
const wfLoad = () => { try { return Object.assign(wfDefault(), JSON.parse(localStorage.getItem(WF_KEY)) || {}); } catch { return wfDefault(); } };
function wfMatch(f, w) {
  const s = w.s, d = w.d || {};
  if (!s || !WF_KINDS.includes(w.k) || (f.k !== 'all' && w.k !== f.k)) return false;
  const el = s.el && (f.hid || !s.ehid) ? s.el : 0, st = s.st && (f.hid || !s.shid) ? s.st : 0;
  if (f.el === 'none' ? el || st : f.el[0] === 'e' ? el !== +f.el.slice(1) : f.el[0] === 's' ? st !== +f.el.slice(1) : false) return false;
  if (f.ph && (w.k !== 'SwAxe' || s.ph !== f.ph)) return false;
  return s.atk >= f.atk && s.aff >= f.aff && (d.slots || 0) >= f.sl && (f.up ? s.sh1 : s.sh) >= f.sh && (d.rar || 1) >= f.rar;
}
const wfVal = (f, w) => { const s = w.s; return f.el[0] === 's' ? s.sv : f.el[0] === 'e' ? s.ev : (s.el ? s.ev : s.st ? s.sv : 0); };
function viewWeaponFilter(kind) {
  const f = wfLoad();
  // opened from a weapon tree: start on that type, then drop it from the address so changing the type sticks
  if (kind) {
    if (WF_KINDS.includes(kind) && kind !== f.k) { f.k = kind; if (kind !== 'SwAxe') f.ph = 0; localStorage.setItem(WF_KEY, JSON.stringify(f)); }
    history.replaceState(history.state, '', '#/wfilter');
  }
  chrome({ title: T.wFilter, active: 'weapons', action: { icon: 'reset', label: T.reset, run: () => { const d = wfDefault(); if (WF_KINDS.includes(f.k)) d.k = f.k; localStorage.setItem(WF_KEY, JSON.stringify(d)); redo(); } } });
  const opt = (v, l, cur) => `<option value="${v}" ${String(cur) === String(v) ? 'selected' : ''}>${esc(l)}</option>`;
  const selRow = (key, label, opts, icon = svg('filter')) => `<label class="li dense"><span class="ic">${icon}</span><div class="tx"><div class="nm">${esc(label)}</div></div><select class="bg-sel" data-wf="${key}">${opts.map(([v, l]) => opt(v, l, f[key])).join('')}</select></label>`;
  const numRow = (key, label, step, min, max, show = v => v) => `<div class="li dense"><span class="ic">${svg('filter')}</span><div class="tx"><div class="nm">${esc(label)}</div></div><div class="qty"><button data-wn="${key}:${-step}:${min}:${max}">−</button><b>${show(f[key])}</b><button data-wn="${key}:${step}:${min}:${max}">+</button></div></div>`;
  const chk = (key, label) => `<label class="li dense"><span class="ic">${svg('filter')}</span><div class="tx"><div class="nm">${esc(label)}</div></div><input type="checkbox" data-wf="${key}" ${f[key] ? 'checked' : ''}></label>`;
  const all = DB.weapons.filter(w => w.s && WF_KINDS.includes(w.k));
  const maxRar = Math.max(1, ...all.map(w => (w.d && w.d.rar) || 1));
  let h = '<div class="list asb">'
    + selRow('k', T.weapon, [['all', T.allKinds], ...WF_KINDS.map(k => [k, kindName(k)])], eqIcon(f.k === 'all' ? 'GS' : f.k, 6))
    + selRow('el', `${T.element} / ${T.status}`, [['any', T.anyEl], ['none', T.noEl], ...[1, 2, 3, 4, 5].map(i => ['e' + i, elName(i)]), ...[1, 2, 3].map(i => ['s' + i, G.st[i]])])
    + chk('hid', T.withHidden)
    + (f.k === 'SwAxe' ? selRow('ph', T.phial, [[0, T.anyPhial], ...[1, 2, 3, 4].map(i => [i, G.ph[i]])]) : '')
    + numRow('atk', T.minAttack, 50, 0, 2000)
    + numRow('aff', T.minAffinity, 5, -100, 100, v => v <= -100 ? T.anyEl : (v > 0 ? '+' : '') + v + '%')
    + numRow('sl', T.minSlots, 1, 0, 3)
    + selRow('sh', T.minSharp, G.sh.map((n, i) => [i, n]))
    + chk('up', T.withSharpUp)
    + numRow('rar', T.minRarity, 1, 1, maxRar)
    + selRow('sort', T.sortBy, [['atk', T.attack], ['aff', T.affinity], ['ev', T.elValue], ['sl', T.slots], ['sh', T.sharpness], ['rar', T.rarity]])
    + '</div>';
  const key = { atk: w => w.s.atk, aff: w => w.s.aff, ev: w => wfVal(f, w), sl: w => (w.d && w.d.slots) || 0, sh: w => f.up ? w.s.sh1 : w.s.sh, rar: w => (w.d && w.d.rar) || 1 }[f.sort] || (w => w.s.atk);
  const res = all.filter(w => wfMatch(f, w)).sort((a, b) => key(b) - key(a) || b.s.atk - a.s.atk || WF_KINDS.indexOf(a.k) - WF_KINDS.indexOf(b.k));
  h += secH(T.results, res.length) + (res.length ? '<div class="list">' + res.map(w => row({ h: href('weapon', w.id), icon: wIcon(w), nm: esc(N(w.n)), sub: (f.k === 'all' ? esc(kindName(w.k)) + ' · ' : '') + weaponRowInfo(w) })).join('') + '</div>' : `<div class="empty">${T.noResults}</div>`);
  render(h);
  function redo() { const y = window.scrollY; route(); window.scrollTo(0, y); }
  const save = () => { localStorage.setItem(WF_KEY, JSON.stringify(f)); redo(); };
  V.querySelectorAll('[data-wf]').forEach(el => el.onchange = () => {
    const k = el.dataset.wf;
    f[k] = el.type === 'checkbox' ? el.checked : ['ph', 'sh'].includes(k) ? +el.value : el.value;
    if (k === 'k' && f.k !== 'SwAxe') f.ph = 0;
    save();
  });
  V.querySelectorAll('[data-wn]').forEach(b => b.onclick = () => { const [k, st, mn, mx] = b.dataset.wn.split(':'); f[k] = Math.max(+mn, Math.min(+mx, f[k] + +st)); save(); });
}
// ----- 3U weapon blocks: bow charges / arc shot / coatings, bowgun reload, recoil, deviation and ammo
// note colours per note set (+0x15): code.bin table 0xba5454, in the game's note order X, A, X+A (tools/hhnotes.py)
const HH_NOTES = DB.hhNotes || null;
const NOTE_RGB = { white: '#f4f4f4', purple: '#a24bd6', red: '#e2393b', blue: '#3a6ee8', green: '#3cb043', yellow: '#f2d22e', sky: '#5fcdf2', orange: '#f08a24' };
const hhNotes = n => (HH_NOTES[n] || []).map(c => `<span class="note-dot" title="${c}" style="background:${NOTE_RGB[c] || '#888'}"></span>`).join('') + `<small class="src"> ${T.hhSrc}</small>`;
// songs a horn can play: every note colour of the song is one of the horn's three (tools/hhsongs.py, code.bin 0xba54ea)
function hhSongs(set) {
  const have = new Set(HH_NOTES[set] || []);
  const L = DB.hhSongs.filter(x => x.n && x.notes.every(c => have.has(c)));
  const dot = c => `<span class="note-dot" title="${c}" style="background:${NOTE_RGB[c] || '#888'}"></span>`;
  return secH(T.hhSongs, L.length) + '<div class="list">' + L.map(x => row({ nm: x.notes.map(dot).join('') + ' ' + esc(N(x.n)),
    sub: (x.heal ? esc(T.hhHeal.replace('%a', x.heal[0]).replace('%b', x.heal[1]).replace('%t', x.big ? N(x.big) : '')) + ' · ' : '') + (x.again ? esc(T.hhAgain) + ': ' + esc(N(x.again)) + ' · ' : '') + (x.dur.some(v => v) ? `${x.dur[0]} s / ${x.dur[1]} s · ${esc(T.hhMaestro)} ${x.dur[2]} s / ${x.dur[3]} s` : esc(T.hhInstant)), cls: 'dense' })).join('')
    + `</div><div class="note">${T.hhSongsNote}</div>`;
}
function bowBlock(w) {
  const b = w.bow;
  let h = '<div class="props">' + prop(N(G3.arcShot), esc(N(G3.arc[b.arc]))) + '</div>';
  h += secH(N(G3.charges)) + '<div class="list">' + b.charges.map(([t, lv], i) => row({ nm: `${i + 1}. ${esc(N(G3.charge[t][lv - 1]))}`, cls: 'dense' })).join('') + '</div>';
  const co = b.coat.filter(it => DB.items[it]);
  if (co.length) h += secH(N(G3.coatings), co.length) + '<div class="list">' + co.map(it => row({ h: href('item', it), icon: itemIcon(it), nm: iName(it), cls: 'dense' })).join('') + '</div>';
  return h;
}
function gunBlock(w) {
  const g = w.gun, dev = g.dev ? `${N(G3.devDir[Math.ceil(g.dev / 2) - 1])} (${N(G3.devLv[(g.dev + 1) % 2])})` : N(G3.devNone);
  let h = '<div class="props">' + prop(N(G3.reload), esc(N(G3.reloadT[g.reload]))) + prop(N(G3.recoil), esc(N(G3.recoilT[g.recoil]))) + prop(N(G3.deviation), esc(dev)) + '</div>';
  const am = Object.entries(g.ammo).filter(([it]) => DB.items[it]);
  h += secH(N(G3.ammo), am.length) + '<div class="list">' + am.map(([it, n]) => row({ h: href('item', it), icon: itemIcon(it), nm: iName(it), val: n || '–', cls: 'dense' })).join('') + '</div>';
  return h;
}
function viewWeapon(id) {
  const w = WEP[id]; if (!w) return notFound();
  chrome({ title: N(w.n), active: 'weapons', action: wlAction('w', w.id) });
  let h = `<div class="titlebar">${wIcon(w)}<div><div class="nm">${esc(N(w.n))}</div><div class="sub">${esc(kindName(w.k))}</div></div></div>`;
  const s = w.s;
  if (s) {
    h += `<div class="props">${prop(T.attack, s.atk)}${prop(T.affinity, (s.aff > 0 ? '+' : '') + s.aff + '%')}`
      + (s.el ? prop(T.element, `${elIcon(s.el)}${esc(elName(s.el))} ${s.ev}${s.ehid ? `<small>&nbsp;${T.hidden}</small>` : ''}`) : '')
      + (s.el2 ? prop(T.element, `${elIcon(s.el2)}${esc(elName(s.el2))} ${s.ev2}${s.ehid2 ? `<small>&nbsp;${T.hidden}</small>` : ''}`) : '')
      + (s.st ? prop(T.status, `${ailIcon(s.st)}${esc(G.st[s.st])} ${s.sv}${s.shid ? `<small>&nbsp;${T.hidden}</small>` : ''}`) : '')
      + (!s.el && !s.st && !w.gun ? prop(T.element, T.none) : '')
      + (w.k === 'SwAxe' && s.ph ? prop(T.phial, esc(G.ph[s.ph])) : '')
      + (w.shell ? prop(T.shelling, `${esc(N(G3.shell[w.shell[0]]).replace(/[()]/g, ''))} ${esc(N(G3.shotLv))} ${w.shell[1]}`) : '')
      + (w.notes != null && HH_NOTES ? prop(N(G3.notes), hhNotes(w.notes)) : '')
      + (w.d && w.d.sharp || w.bow || w.gun ? '' : prop(T.sharpness, `${sharpBar(s.sh, s.sh1)} <small>${esc(G.sh[s.sh])}${s.sh1 > s.sh ? ` → ${esc(G.sh[s.sh1])} ${T.sharpUp}` : ''}</small>`))
      + '</div>';
    if (w.notes != null && HH_NOTES && DB.hhSongs) h += hhSongs(w.notes);
  }
  const d = w.d;
  if (d) {
    h += '<div class="props">' + prop(T.rarity, d.rar ?? '–') + (d.dfn ? prop(T.defense, '+' + d.dfn) : '')
      + (d.slots != null ? prop(T.slots, `<span class="slots">${slotsTxt(d.slots)}</span>`) : '')
      + (d.wt != null ? (d.atk ? prop(T.attack, d.atk) : '') + prop(T.weight, d.wt) + (d.rel ? prop(T.reload, d.rel) : '') + (d.rng ? prop(T.range, d.rng.toFixed(1)) : '')
        + (d.rec != null ? prop(T.recoil, d.rec) : '') + (d.aff ? prop(T.affinity, (d.aff > 0 ? '+' : '') + d.aff + '%') : '')
        + (d.dev != null ? prop(T.deviation, d.dev ? `${T.devDir[Math.ceil(d.dev / 2)]} (${T.devLv[(d.dev + 1) % 2]})` : T.none) : '')
        + (d.devRed ? prop(T.deviation, '−' + d.devRed) : '') : '')
      + (d.price ? prop(T.buy, fmt(d.price) + 'z') : '') + '</div>';
    if (d.sharp) h += secH(T.sharpness) + `<div class="sharpbox"><div>${sharpSeg(d.sharp)}</div><div>${sharpSeg(d.sharpUp)} <small>${T.sharpUp}</small></div></div>`;
    if (d.ammo) {
      const am = Object.entries(d.ammo).filter(([sk]) => DB.items[53 + +sk]);
      h += secH(T.ammo, am.length) + `<div class="note">${w.k === 'Frame' ? T.ammoFrame : T.ammoPart}</div><div class="list">`
        + am.map(([sk, n]) => row({ h: href('item', 53 + +sk), icon: itemIcon(53 + +sk), nm: esc(N(DB.items[53 + +sk].n)), val: (w.k === 'Frame' ? '' : '+') + n, cls: 'dense' })).join('') + '</div>';
    }
  }
  if (w.bow) h += bowBlock(w);
  if (w.gun) h += gunBlock(w);
  if (w.cap != null) h += `<div class="props">${prop(T.capacity, w.cap)}</div>`;
  if (w.p && w.p.length) h += secH(T.upgradesFrom) + '<div class="list">' + w.p.map(p => WEP[p] ? row({ h: href('weapon', p), icon: wIcon(WEP[p]), nm: esc(N(WEP[p].n)), sub: weaponRowInfo(WEP[p]) }) : '').join('') + '</div>';
  if (w.cr && Object.keys(w.cr).length) h += secH(T.create) + '<div class="list">' + matRows(w.cr) + '</div>';
  const shard = CH ? Object.entries(CH.shards).flatMap(([it, l]) => l.filter(([k, n]) => `${k}:${n}` === w.id).map(x => [it, x[3]])) : [];
  if (shard.length) h += secH(T.shardFrom) + '<div class="list">' + shard.map(([it, c]) => row({ h: href('item', it), icon: itemIcon(it), nm: iName(it), val: talPct(c), cls: 'dense' })).join('') + '</div>';
  else if (!(w.cr && Object.keys(w.cr).length) && !(w.p && w.p.length) && !w.lv) h += `<div class="note">${T.noRecipe}</div>`;
  if (w.up) h += secH(T.upgrade) + '<div class="list">' + matRows(w.up) + '</div>';
  if (w.lv) w.lv.forEach((cr, i) => { if (i > 0) h += secH(`${T.level} ${i + 1}`) + '<div class="list">' + matRows(cr) + '</div>'; });
  if (w.shop && SH) h += shopBlockFor([['outfitter', w.shop[0], 0], ['armory', w.shop[1], 1]]);
  h += awBlock(w.id);
  if (w.c && w.c.length) h += secH(T.upgradesTo) + '<div class="list">' + w.c.map(c => WEP[c] ? row({ h: href('weapon', c), icon: wIcon(WEP[c]), nm: esc(N(WEP[c].n)), sub: weaponRowInfo(WEP[c]) }) : '').join('') + '</div>';
  render(h);
}

// ----- armor
const ARMOR_PARTS = ['Helm', 'Body', 'Arm', 'Waist', 'Leg'];
const clsName = c => c === 'b' ? T.blade : c === 'g' ? T.gun : T.bothCls;
function viewArmor(tab) {
  const tabs = [['b', T.blade], ['g', T.gun]];
  if (!tabs.some(t => t[0] === tab)) tab = 'b';
  chrome({ title: T.armor, top: true, tabs, tab, base: '#/armor', active: 'armor' });
  const sets = DB.series.filter(s => s.cl === tab || s.cl === 'bg');
  let h = '';
  for (const rank of ['lr', 'hr', 'g']) {
    const rs = sets.filter(s => ARM[s.p[0]] && ARM[s.p[0]].rank === rank);
    if (!rs.length) continue;
    h += secH(T[rank], rs.length);
    h += rs.map(s => {
      const ps = s.p.map(p => ARM[p]).filter(Boolean);
      const rar = Math.max(...ps.map(p => p.rar));
      const def = ps.reduce((a, p) => a + p.df, 0);
      return `<div class="grp"><a class="li" data-exp>${eqIcon('Body', rar)}<div class="tx"><div class="nm" style="color:${rar > 1 ? 'inherit' : 'inherit'}">${esc(N(s.n))}</div><div class="sub">${T.rarity} ${rar} · ${T.defense} ${def} · ${ps.length} ${T.pieces}</div></div>${svg('expand', 'exp')}</a><div class="kids">`
        + ps.map(p => row({ h: href('armor-piece', p.id), icon: eqIcon(p.k, p.rar), nm: esc(N(p.n)), sub: esc(N(DB.terms[p.k])), val: `${p.df}<small class="slots">${slotsTxt(p.sl)}</small>` })).join('') + '</div></div>';
    }).join('');
  }
  render(h);
  V.querySelectorAll('[data-exp]').forEach(a => a.onclick = () => a.parentNode.classList.toggle('open'));
}
function skillList(sk) {
  return sk.map(([t, p]) => row({ h: href('skill', t), nm: esc(DB.skills[lang][t]), val: `<span class="pts ${p < 0 ? 'neg' : 'pos'}">${p > 0 ? '+' : ''}${p}</span>`, cls: 'dense' })).join('');
}
function viewArmorPiece(id) {
  const a = ARM[id]; if (!a) return notFound();
  chrome({ title: N(a.n), active: 'armor', action: wlAction('a', a.id) });
  const s = SER[ARMOR_SER[id]];
  let h = `<div class="titlebar">${eqIcon(a.k, a.rar)}<div><div class="nm">${esc(N(a.n))}</div><div class="sub">${esc(N(DB.terms[a.k]))}<span class="badge ${a.rank}">${a.rank.toUpperCase()}</span></div></div></div>`;
  h += `<div class="props">${prop(T.defense, a.dfMax ? `${a.df} → ${a.dfMax} <small>(Lv ${a.maxLv})</small>` : a.df)}${prop(T.slots, `<span class="slots">${slotsTxt(a.sl)}</span>`)}${prop(T.rarity, a.rar)}`
    + prop(T.class, esc(clsName(a.cl === 'bg' ? '' : a.cl))) + prop(T.gender, a.sx === 'm' ? T.male : a.sx === 'f' ? T.female : T.both) + (a.price ? prop(T.buy, fmt(a.price) + 'z') : '') + '</div>'
    + (a.res ? '<div class="props">' + a.res.map((v, i) => prop(elName(i + 1), `${elIcon(i + 1)}${(v > 0 ? '+' : '') + v}`)).join('') + '</div>' : '');
  if (a.sk && a.sk.length) h += secH(T.skills) + '<div class="list">' + skillList(a.sk) + '</div>';
  if (a.cr) h += secH(T.create) + '<div class="list">' + matRows(a.cr) + '</div>';
  if (s) h += secH(`${T.set}: ${N(s.n)}`) + '<div class="list">' + s.p.filter(p => p !== id && ARM[p]).map(p => row({ h: href('armor-piece', p), icon: eqIcon(ARM[p].k, ARM[p].rar), nm: esc(N(ARM[p].n)), sub: esc(N(DB.terms[ARM[p].k])), val: ARM[p].df })).join('') + '</div>';
  if (a.shop && SH) h += shopBlockFor([['outfitter', a.shop[0], 0], ['armory', a.shop[1], 1]]);
  h += awBlock(a.id);
  render(h);
}

// ----- decorations
const decoIcon = (d, cls = 'ic') => DB.items[d.it] ? itemIcon(d.it, cls) : svg('gem', cls);
function viewDecos() {
  chrome({ title: T.decos, top: true, active: 'decos' });
  const ds = [...DB.decos].sort((a, b) => N(a.n).localeCompare(N(b.n), lang));
  render('<div class="list">' + ds.map(d => row({ h: href('deco', d.id), icon: decoIcon(d), nm: esc(N(d.n)),
    sub: d.sk.map(([t, p]) => `${esc(DB.skills[lang][t])} ${p > 0 ? '+' : ''}${p}`).join(', '), val: `<span class="slots">${slotsTxt(d.sz)}</span>` })).join('') + '</div>');
}
function viewDeco(id) {
  const d = DEC[id]; if (!d) return notFound();
  chrome({ title: N(d.n), active: 'decos', action: wlAction('d', d.id) });
  let h = `<div class="titlebar">${decoIcon(d)}<div><div class="nm">${esc(N(d.n))}</div></div></div>`;
  h += `<div class="props">${prop(T.slots, `<span class="slots">${slotsTxt(d.sz)}</span>`)}</div>`;
  h += secH(T.skills) + '<div class="list">' + skillList(d.sk) + '</div>';
  if (d.cr) h += secH(T.create) + '<div class="list">' + matRows(d.cr) + '</div>';
  render(h);
}

// ----- skills
// the game's own texts (MH3U Skill_Exp / Skill_Type_Exp, MHTri data00 block 4 tables 394 / 393): what each activation
// does and what the tree is about, shown as a card on the tree's page
const SKT = DB.skilltext || DB;
const actD = i => (SKT.actd && SKT.actd[lang] && SKT.actd[lang][i]) || '';
const treeD = t => (SKT.treed && SKT.treed[lang] && SKT.treed[lang][t]) || '';
const skCard = t => `<div class="sk-card">${treeD(t) ? `<div class="sk-d">${esc(treeD(t))}</div>` : ''}<div class="sk-how">${T.skHow}</div></div>`;
const treeName = t => DB.skills[lang][t];
function viewSkills() {
  chrome({ title: T.skills, top: true, active: 'skills' });
  const ids = DB.skills[lang].map((n, i) => i).filter(i => i > 0 && DB.acts.some(a => a[0] === i)).sort((a, b) => treeName(a).localeCompare(treeName(b), lang));
  render('<div class="list">' + ids.map(t => row({ h: href('skill', t), nm: esc(treeName(t)),
    sub: DB.acts.filter(a => a[0] === t && a[1] > 0).map(a => esc(DB.actn[lang][a[2]])).join(', ') })).join('') + '</div>');
}
function viewSkill(t) {
  t = +t; if (!treeName(t)) return notFound();
  const tabs = [['act', T.activations], ['armor', T.armorPieces], ['decos', T.decos]];
  chrome({ title: treeName(t), active: 'skills', tabs, tab: route.tab || 'act', base: href('skill', t) });
  const tab = tabs.some(x => x[0] === route.tab) ? route.tab : 'act';
  if (tab === 'act') {
    const acts = DB.acts.filter(a => a[0] === t).sort((a, b) => b[1] - a[1]);
    render(skCard(t) + (acts.length ? '<div class="list">' + acts.map(a => row({ nm: esc(DB.actn[lang][a[2]]), sub: esc(actD(a[2])) + (T.skEff && T.skEff[a[2]] ? `<span class="sk-eff">${esc(T.skEff[a[2]])}</span>` : ''), val: `<span class="pts ${a[1] < 0 ? 'neg' : 'pos'}">${a[1] > 0 ? '+' : ''}${a[1]}</span>` })).join('') + '</div>' : `<div class="empty">${t === 1 ? T.torsoNote : T.noData}</div>`));
  } else if (tab === 'armor') {
    const ps = DB.armor.map(a => [a, (a.sk.find(s => s[0] === t) || [])[1]]).filter(x => x[1]).sort((a, b) => b[1] - a[1]);
    render(ps.length ? '<div class="list">' + ps.map(([a, p]) => row({ h: href('armor-piece', a.id), icon: eqIcon(a.k, a.rar), nm: esc(N(a.n)), sub: esc(N(DB.terms[a.k])) + ' · ' + a.rank.toUpperCase(), val: `<span class="pts ${p < 0 ? 'neg' : 'pos'}">${p > 0 ? '+' : ''}${p}</span>` })).join('') + '</div>' : `<div class="empty">${T.noData}</div>`);
  } else {
    const ds = DB.decos.map(d => [d, (d.sk.find(s => s[0] === t) || [])[1]]).filter(x => x[1]).sort((a, b) => b[1] - a[1]);
    render(ds.length ? '<div class="list">' + ds.map(([d, p]) => row({ h: href('deco', d.id), icon: decoIcon(d), nm: esc(N(d.n)), sub: `<span class="slots">${slotsTxt(d.sz)}</span>`, val: `<span class="pts ${p < 0 ? 'neg' : 'pos'}">${p > 0 ? '+' : ''}${p}</span>` })).join('') + '</div>' : `<div class="empty">${T.noData}</div>`);
  }
}

// ----- items
const I_GROUPS = ['m', 'gen', 'oth', 'ammo', 'coin'];
const RK_ORD = ['LR', 'HR', 'G'];
function viewItems(tab) {
  if (!I_GROUPS.includes(tab)) tab = 'm';
  chrome({ title: T.items, top: true, tabs: I_GROUPS.map(g => [g, T['g_' + g]]), tab, base: '#/items', active: 'items' });
  const list = Object.entries(DB.items).filter(([, it]) => it.g === tab);
  let h = '';
  if (tab === 'm') {
    // grouped by monster like the in-game material lists
    for (const m of DB.monsters) {
      const own = list.filter(([, it]) => it.mon.length === 1 && it.mon[0] === m.id);
      if (!own.length) continue;
      h += secH(N(m.n), '', monIcon(m)) + own.sort((a, b) => RK_ORD.indexOf(a[1].r) - RK_ORD.indexOf(b[1].r) || (a[1].rar || 0) - (b[1].rar || 0)).map(([id, it]) => itemRow(id, it)).join('');
    }
    const shared = list.filter(([, it]) => it.mon.length !== 1);
    if (shared.length) h += secH(T.other) + shared.map(([id, it]) => itemRow(id, it)).join('');
  } else h = list.sort((a, b) => N(a[1].n).localeCompare(N(b[1].n), lang)).map(([id, it]) => itemRow(id, it)).join('');
  render('<div class="list">' + h + '</div>');
}
const itemRow = (id, it) => row({ h: href('item', id), icon: itemIcon(id), nm: esc(N(it.n)) + (it.r ? `<span class="badge ${it.r.toLowerCase()}">${it.r}</span>` : '') });
function shop3uBlock(id) {
  const S = DB.shops; if (!S || !S.village) return '';
  const cond = c => { const k = (S.conds[c] || []).filter(q => QST[q]); return c === 0 || c === 49 ? T.condStart : k.length ? `${T.condAfter}: ${k.map(q => N(QST[q].n)).join(', ')}${evTxt(c)}` : `${T.storyPhase} ${c}`; };
  const rows = [['village', T.shopVillage, S.village], ['city', T.city, S.port]].flatMap(([t, n, l]) => l.filter(([it]) => it === +id).map(([, c]) => row({ h: '#/shops/' + t, icon: gi('item'), nm: esc(n), sub: esc(cond(c)), cls: 'dense' })));
  return rows.length ? secH(T.shops, rows.length) + '<div class="list">' + rows.join('') + '</div>' : '';
}
function viewItem(id) {
  const it = DB.items[id]; if (!it) return notFound();
  chrome({ title: N(it.n), active: 'items' });
  let h = `<div class="titlebar">${itemIcon(id)}<div><div class="nm">${esc(N(it.n))}</div><div class="sub">${esc(T['g_' + it.g] || '')}${it.r ? `<span class="badge ${it.r.toLowerCase()}">${it.r}</span>` : ''}</div></div></div>`;
  if (it.d && N(it.d)) h += `<div class="desc">${esc(N(it.d))}</div>`;
  if (it.rar != null) h += `<div class="props">${prop(T.rarity, it.rar)}${prop(T.carry, it.max)}${prop(T.buy, it.buy ? fmt(it.buy) + 'z' : '–')}${prop(T.sell, fmt(it.sell) + 'z')}${it.vbuy ? prop(T.vbuy, fmt(it.vbuy) + ' ' + T.resUnit) : ''}</div>`;
  if (+id >= 53 && +id <= 94 && DB.shots && DB.shots[+id - 53]) h += secH(T.shot) + `<div class="desc">${esc(shotText(+id - 53))}</div><div class="note">${T.shotNote}</div>`;
  if (it.src && it.src.length) {
    // monster sources like the GHS item "Monster" tab: monster, rank, method, chance
    const how = s => s === 'carve0' ? T.carveBody : s === 'carve1' ? T.carveTail : s.startsWith('carve') ? T.carveOther : T[{ shiny: 'shiny', capture: 'capture', break: 'breakSrc', reward: 'questReward' }[s]];
    const best = {};
    for (const [mid, rk, s, ch] of it.src) { const k = mid + rk + s; if (!best[k] || best[k][3] < ch) best[k] = [mid, rk, s, ch]; }
    const rows = Object.values(best).sort((a, b) => (a[1] > b[1]) - (a[1] < b[1]) || b[3] - a[3]);
    h += secH(T.source) + '<div class="list">' + rows.map(([mid, rk, s, ch]) => row({ h: href('monster', mid, rk), icon: monIcon(MON[mid]), nm: esc(N(MON[mid].n)),
      sub: `<span class="badge ${rk}">${rk.toUpperCase()}</span> ${esc(how(s))}`, val: ch + '%' })).join('') + '</div>';
  } else if (it.mon.length || it.p != null) {
    h += secH(T.source) + '<div class="list">' + it.mon.map(mid => row({ h: href('monster', mid, it.r === 'HR' ? 'hr' : 'lr'), icon: monIcon(MON[mid]), nm: esc(N(MON[mid].n)), val: it.p != null ? pct(it.p) : '' })).join('') + '</div>';
    if (it.p != null) h += `<div class="note">${T.chanceNote}</div>`;
  }
  const cmb = (DB.combos || []).filter(c => c.r === +id || c.a === +id || c.b === +id);
  if (cmb.length) h += secH(T.combos, cmb.length) + '<div class="list">' + cmb.map(comboRow).join('') + '</div>';
  if (it.gsrc && it.gsrc.length) {
    const setOf = (map, k) => (DB.gathering.find(x => x.map === map) || { sets: [] }).sets.find(x => x.k === k) || { k };
    h += secH(T.gathering, it.gsrc.length) + '<div class="list">' + it.gsrc.sort((a, b) => b[3] - a[3]).map(([map, k, a, w, n]) =>
      row({ h: href('location', map, k), icon: gi('map'), nm: `${esc(locName(map))} · ${areaName(a, map)}`, sub: `${esc(setName(setOf(map, k)))} · ${n} ${n > 1 ? T.points : T.point.toLowerCase()}`, val: w + '%' })).join('') + '</div>';
  }
  h += awBlock(+id);
  if (it.shop && SH) h += shopBlockFor(it.shop);
  h += argosyBlockFor(it) + mwBlockFor(it) + specialBlockFor(it, id);
  if (it.farmsrc && it.farmsrc.length && DB.farm) h += secH(T.farm) + '<div class="list">' + it.farmsrc.map(([i, p]) => row({ h: href('farm', i), icon: farmIcon(DB.farm.sections[i]), nm: esc(N(DB.farm.sections[i].n)), val: `${fmt(p)}<small>${T.resources}</small>`, cls: 'dense' })).join('') + '</div>';
  if (it.fsrc && it.fsrc.length && DB.fleet) h += secH(T.fleet, it.fsrc.length) + '<div class="list">' + it.fsrc.slice().sort((a, b) => b[1] - a[1]).map(([v, ch]) => { const x = DB.fleet.voyages.find(y => y.id === v); return x ? row({ h: href('fleet', x.kind), icon: gi('fleet'), nm: esc(N(x.n)), sub: `${x.days} ${T.days}`, val: ch + '%', cls: 'dense' }) : ''; }).join('') + '</div>';
  if (it.qsrc && it.qsrc.length) {
    const qs = it.qsrc.filter(([qid]) => QST[qid]).sort((a, b) => (b[2] ?? -1) - (a[2] ?? -1));
    h += secH(T.questReward, qs.length) + '<div class="list">' + qs.slice(0, 60).map(([qid, r, ch]) => { const q = QST[qid];
      return row({ h: href('quest', qid), icon: questIcon(q), nm: esc(N(q.n)), sub: `${esc(qRegion(q))} · ${esc(qRank(q))} ${stars(q.star)}${r === 3 ? ' · ' + T.mainRewards2 : r ? ' · ' + T.subquest : ''}`, val: ch == null ? `<small>${T.evNoChance}</small>` : ch + '%' }); }).join('') + '</div>';
  }
  if (it.supsrc && it.supsrc.length) {
    const qs = it.supsrc.filter(([qid]) => QST[qid]);
    h += secH(T.supplyIn, qs.length) + (qs.length > 30 ? `<div class="note">${T.supMany(qs.length)}</div>` : '<div class="list">' + qs.map(([qid, n, late]) => { const q = QST[qid];
      return row({ h: href('quest', qid), icon: questIcon(q), nm: esc(N(q.n)), sub: `${esc(qRegion(q))} · ${esc(qRank(q))} ${stars(q.star)}${late ? ' · ' + T.supDrop : ''}`, val: '×' + n, cls: 'dense' }); }).join('') + '</div>');
  }
  const deco = DB.decos.find(d => d.it === +id);
  if (deco) h += secH(T.forged) + '<div class="list">' + row({ h: href('deco', deco.id), icon: decoIcon(deco), nm: esc(N(deco.n)),
    sub: Object.entries(deco.cr || {}).map(([m, q]) => `${iName(m)} ×${q}`).join(', '), cls: 'dense' }) + '</div>';
  const uses = USED[id] || [];
  if (uses.length) {
    const groups = { w: T.weapons, a: T.armor, d: T.decos };
    for (const g of ['w', 'a', 'd']) {
      const us = uses.filter(u => u.type === g);
      if (!us.length) continue;
      h += secH(`${T.usedIn}: ${groups[g]}`, us.length) + '<div class="list">' + us.map(u => {
        const o = g === 'w' ? WEP[u.id] : g === 'a' ? ARM[u.id] : DEC[u.id];
        const sub = g === 'w' ? `${esc(kindName(o.k))} · ${u.how === 'create' ? T.create : T.upgrade}` : g === 'a' ? esc(N(DB.terms[o.k])) + ' · ' + (o.rank ? o.rank.toUpperCase() : o.hr ? 'HR' : 'LR') : '';
        return row({ h: href(g === 'w' ? 'weapon' : g === 'a' ? 'armor-piece' : 'deco', u.id), icon: g === 'w' ? wIcon(o) : g === 'a' ? eqIcon(o.k, o.rar) : decoIcon(o), nm: esc(N(o.n)), sub, val: '×' + u.q });
      }).join('') + '</div>';
    }
  }
  h += shop3uBlock(id);
  render(h);
}

// shot values (bowgun shell attack records, kinds 0-29): damage per hit, element / status and their value
const SHOT_EL = { fire: 1, water: 2, thunder: 3, ice: 4, dragon: 5 };
function shotBits(o) {
  const bits = [];
  if (o.heal != null) bits.push(`${T.heal} ${o.heal}`); else if (o.dmg != null) bits.push(`${T.shotDmg} ${o.dmg}` + (o.fixed ? ` (${T.shotFixed})` : ''));
  if (o.hits) bits.push(`${o.hits} ${T.hits}`);
  if (o.pellets) bits.push(`${o.pellets} ${T.pellets}`);
  for (const k of Object.keys(SHOT_EL)) if (o[k] != null) bits.push(`${elName(SHOT_EL[k])} ${o[k]}`);
  for (const k of ['poison', 'para', 'sleep', 'tranq']) if (o[k] != null) bits.push(`${T.shotSt[k]} ${o[k]}`);
  if (o.ko) bits.push(`${o.sh === 40 ? T.exhaustV : T.stunV} ${o.ko}`);
  if (o.band) bits.push(`${T.shotBand} ×${o.band.join(' / ×')}`);
  return bits;
}
function shotText(kind) {
  const o = DB.shots && DB.shots[kind]; if (!o) return '';
  if (o.buff) return T.shotBuff;
  if (o.sub) return `${T.subLand}: ${shotBits(o.sub.land).join(' · ')}. ${T.subWater}: ${shotBits(o.sub.water).join(' · ')}`;
  const bits = shotBits(o);
  const blast = b => [`${b.dmg} (${T.shotFixed})`, ...shotBits({ ...b, dmg: null })].join(', ');
  if (o.bomblets) bits.push(`${o.bomblets} ${T.bomblets}, ${T.blast.toLowerCase()} ${blast(o.blast)}`);
  else if (o.blast) bits.push(`${T.blast} (${T.fuse} ${o.fuse} ${T.frames}): ${blast(o.blast)}`);
  if (o.slice) bits.push(`${T.cutHit} (${T.fuse} ${o.fuse} ${T.frames}): ${o.slice.dmg}`);
  return bits.join(' · ');
}// ----- quests
const QST = Object.fromEntries((DB.quests || []).map(q => [q.id, q]));
const mapName = i => DB.maps ? N(DB.maps[i]) : '';
const stars = n => '★'.repeat(n);
const qRank = q => DB.game === 'mh3u' ? (q.reg === 'a' ? T.arena : q.rank === 2 ? T.g : q.rank === 1 ? T.hr : q.rank === 0 ? T.lr : T.special) : q.reg === 'a' || q.rank === 2 ? T.arena : q.rank === 1 ? T.hr : T.lr;
const qRegion = q => q.reg === 'v' ? T.village : q.reg === 'c' ? T.city : q.reg === 'e' ? (q.kind === 'arena' ? T.onlineArena : T.eventQ) : T.arena;
// quest kind from the first objective (tools/quests.py +0x130: low byte 2 = deliver, bit 7 of the low byte = capture,
// else slay / hunt / repel): the game's quest mark in red (kill), yellow (capture) or green (gather / deliver)
const qKind = q => { const k = ((q.obj || [])[0] || [0])[0] & 0xff; return k === 2 ? 'gather' : k & 0x80 ? 'capture' : 'kill'; };
const Q_MARK = { kill: 'questKill', capture: 'questCap', gather: 'questGather' };
const qMark = q => MI[Q_MARK[qKind(q)]] ? `<img class="ic px" src="${MI[Q_MARK[qKind(q)]]}" alt="" title="${esc(T['qk_' + qKind(q)])}">` : gi('quest');
// the quest icon: its mark, then the large monsters of the quest side by side (none: the first goal, a small
// monster to slay or the item to deliver; tools/disc/quests.js tgt, Bnahabra 37-39 are colour variants of 36)
const questIcon = q => {
  let side = q.mons.filter(m => MON[m.em]).map(m => monIcon(MON[m.em]));
  if (!side.length) { const o = (q.obj || [])[0], t = q.tgt || (!o ? {} : qKind(q) === 'gather' ? { it: o[1] } : { em: o[1] }), em = t.em >= 37 && t.em <= 39 ? 36 : t.em;
    if (em && MON[em]) side = [monIcon(MON[em])]; else if (t.it && DB.items[t.it]) side = [itemIcon(t.it)]; }
  return `<span class="qic">${qMark(q)}${side.join('')}</span>`;
};
function hpRange(em, lv, roll) {
  const m = MON[em], sc = DB.hpScale && DB.hpScale[em];
  if (!m || !sc) return '';
  const d = roll === 1 ? [-2, -1, 0, 1, 2] : roll === 2 ? [-1, 0, 1] : [0];
  const hp = d.map(x => Math.floor(Math.fround(m.hp * sc[Math.min(60, Math.max(0, lv + x))])));
  const lo = Math.min(...hp), hi = Math.max(...hp);
  return lo === hi ? fmt(lo) : `${fmt(lo)} – ${fmt(hi)}`;
}
const qBadge = q => q.urgent ? `<span class="badge urgent">${T.urgentQ}</span>` : q.key ? `<span class="badge key">${T.keyQ}</span>` : '';
const questRow = (q, extra = '') => row({ h: href('quest', q.id), icon: questIcon(q), nm: esc(N(q.n)) + qBadge(q), sub: `${esc(mapName(q.map))} · ${esc(N(q.goal))}${extra}` });
function viewQuests(tab) {
  const tabs = [['v', T.village], ['c', T.city], ['a', T.arena]].concat(DB.quests.some(q => q.reg === 'e') ? [['e', T.events]] : []);
  if (!tabs.some(t => t[0] === tab)) tab = 'v';
  chrome({ title: T.quests, top: true, tabs, tab, base: '#/quests', active: 'quests' });
  const qs = DB.quests.filter(q => q.reg === tab).sort((a, b) => (a.kind === 'arena') - (b.kind === 'arena') || a.rank - b.rank || a.star - b.star || String(a.id).localeCompare(String(b.id), 'en', { numeric: true }));
  let h = tab === 'e' ? `<div class="note">${T.evNote}</div>` : '', last = '';
  for (const q of qs) {
    const key = `${q.kind || ''}:${q.rank}:${q.star}`;
    if (key !== last) { h += secH(`${tab === 'e' ? qRegion(q) + ' · ' : ''}${tab === 'v' ? '' : qRank(q) + ' '}${stars(q.star)}`); last = key; }
    h += questRow(q);
  }
  render('<div class="list">' + h + '</div>');
}
function viewQuest(id) {
  const q = QST[id]; if (!q) return notFound();
  chrome({ title: N(q.n), active: 'quests' });
  let h = `<div class="titlebar">${questIcon(q)}<div><div class="nm">${esc(N(q.n))}</div><div class="sub">${esc(qRegion(q))} · ${esc(qRank(q))} <span class="stars">${stars(q.star)}</span></div></div></div>`;
  h += secH(T.goal) + `<div class="desc">${esc(N(q.goal))}</div>`;
  if (q.cond) h += secH(T.conditions) + `<div class="desc">${esc(N(q.cond))}</div>`;
  h += `<div class="props">${prop(T.rewardZ, fmt(q.reward) + 'z')}${prop(T.fee, fmt(q.fee) + 'z')}${prop(T.time, q.time + ' ' + T.minutes)}${prop(T.location, esc(mapName(q.map)))}`
    + (q.hrp ? prop(T.hrp, fmt(q.hrp)) : '') + (q.ko ? prop(T.faint, '−' + fmt(q.ko) + 'z') : '') + prop(T.client, esc(N(q.client))) + '</div>';
  if (q.urgent) {
    const u = q.urgent, req = (u.anyOf ? u.keys.filter(k => !u.anyOf.includes(k)) : u.keys);
    h += secH(T.unlockedBy) + '<div class="list">'
      + (u.hr ? row({ icon: gi('hr'), nm: T.hrNeeded.replace('%d', u.hr), cls: 'dense' }) : '')
      + req.map(k => QST[k] ? questRow(QST[k]) : '').join('')
      + (u.anyOf ? `<div class="sec mini">${esc(T.anyOf.replace('%d', u.anyN).replace('%n', u.anyOf.length))}</div>` + u.anyOf.map(k => QST[k] ? questRow(QST[k]) : '').join('') : '')
      + '</div>' + (u.event ? `<div class="note">${T.storyEvent}</div>` : '');
  }
  if (q.key && QST[q.key]) h += secH(T.keyFor) + '<div class="list">' + questRow(QST[q.key]) + '</div>';  if (N(q.fail)) h += `<div class="note">${T.failCond}: ${esc(N(q.fail))}</div>`;
  if (N(q.desc)) h += `<div class="desc">${esc(N(q.desc))}</div>`;
  if (q.mons.length) h += secH(T.monsters) + '<div class="list">' + q.mons.map(m => MON[m.em] ? row({ h: href('monster', m.em), icon: monIcon(MON[m.em]), nm: esc(N(MON[m.em].n)) + (m.n > 1 ? ` <small class="cnt">×${m.n}</small>` : ''),
    sub: `${T.level} ${m.lv}` + (m.atk ? ` · ${T.attack} ×${m.atk}` : '') + (m.def ? ` · ${T.defense} ×${m.def}` : ''), val: (m.hpr ? fmt(m.hpr[0]) + '–' + fmt(m.hpr[1]) : m.hp != null ? fmt(m.hp) : hpRange(m.em, m.lv, m.roll)) + `<small>${T.hp}</small>` }) : '').join('') + '</div>';
  const lot = l => q.est ? l.map(([id, n]) => row({ h: href('item', id), icon: itemIcon(id), nm: iName(id) + (n > 1 ? ` <small class="cnt">×${n}</small>` : ''), cls: 'dense' })).join('') : lotRows(l, true);
  if (q.restr) h += `<div class="props">${prop(T.evRestr, esc(q.restr))}</div>`;
  if (q.rows[0].length) h += secH(T.mainRewards) + '<div class="list">' + lot(q.rows[0]) + '</div>';
  if (q.rows2 && q.rows2.length) h += secH(T.mainRewards2) + '<div class="list">' + lot(q.rows2) + '</div>';
  [['subA', 1, 0], ['subB', 2, 1]].forEach(([k, r, i]) => {
    if (!q[k]) return;
    h += secH(`${T.subquest}: ${N(q[k])}`, q.subRw[i] ? fmt(q.subRw[i]) + 'z' : '') + (q.rows[r].length ? '<div class="list">' + lot(q.rows[r]) + '</div>' : '');
  });
  if (q.sup) for (const late of [0, 1]) { const l = q.sup.filter(x => x[2] === late); if (!l.length) continue;
    h += secH(late ? T.supDrop : T.supply, l.length) + '<div class="list">' + l.map(([it, n]) => row({ h: href('item', it), icon: itemIcon(it), nm: iName(it) + (n > 1 ? ` <small class="cnt">×${n}</small>` : ''), cls: 'dense' })).join('') + '</div>'; }
  if (q.sup) h += `<div class="note">${T.supNote}</div>`;
  if (q.reg === 'e') h += `<div class="note">${T.evQuestNote(q.src, DB.eventSource ? DB.eventSource.url : '')}</div>`;
  render(h);
}

// ----- combining
const comboQty = c => c.min === c.max ? '×' + c.min : '×' + c.min + '–' + c.max;
const iName = id => esc(DB.items[id] ? N(DB.items[id].n) : '#' + id);
const comboNo = c => c.n ? `<span class="cno">No. ${String(c.n).padStart(3, '0')}</span> ` : '';
// recipe flags (+7) that make a combination always succeed (0x57b23c): skill activations (DB.actn) and Felyne skills
const COMBO_100 = [[2, [68], []], [4, [186], []], [8, [], [0x2a]], [16, [206, 248], [0x2d, 0x15]], [32, [219], []]];
const combo100 = c => { const n = []; for (const [b, sk, fe] of COMBO_100) if (c.flags & b) {
    sk.forEach(i => n.push(N(Object.fromEntries(LANGS.map(l => [l, (DB.actn[l] || DB.actn.en)[i]])))));
    fe.forEach(i => { const f = DB.kitchen && DB.kitchen.skills.find(x => x.id === i); if (f) n.push(N(f.n)); }); }
  return n; };
const comboRow = c => { const a = combo100(c); return row({ h: href('item', c.r), icon: itemIcon(c.r), nm: comboNo(c) + iName(c.r) + ` <small class="cnt">${comboQty(c)}</small>`,
  sub: `${iName(c.a)} + ${iName(c.b)}` + (a.length ? `<br><small>${esc(T.combo100)}: ${esc(a.join(', '))}</small>` : ''), val: c.rate + '%' }); };
function viewCombos() {
  chrome({ title: T.combos, top: true, active: 'combos' });
  // DB.combos is in the order of the in-game combination list (lb_combo_pair_tbl)
  render(`<div class="note">${T.comboNote}</div><div class="list">` + DB.combos.map(comboRow).join('') + '</div>');
}

// ----- locations (gathering points per map, area and rank)
const setName = s => s.k === 'lr' ? T.lr : s.k === 'hr' ? T.hr : s.k === 'g' ? T.g : s.k === 'free' ? `${N(s.n)} · ${T.lr}` : s.k === 'free2' ? `${N(s.n)} · ${T.hr}` : N(s.n);
const GT_ICON = DB.game === 'mh3u' ? { mine: 157, bug: 160 } : { mine: 34, bug: 37 }; // Old Pickaxe, Old Bug Net
const ptCount = s => s.areas.reduce((n, a) => n + a.pts.filter(p => !p.bait).length, 0);
const areaName = (a, map) => a === 0 && map <= 7 ? T.camp : `${T.area} ${a}`;
// hunting grounds use the quest map names; arenas carry their own (two Land Arena stages: the stage number tells them apart)
function locName(map) {
  const g = DB.gathering.find(x => x.map === +map), nm = x => x.n ? N(x.n) : mapName(x.map);
  if (!g) return mapName(map);
  const dup = DB.gathering.some(x => x !== g && nm(x) === nm(g));
  return nm(g) + (dup ? ` (${g.stage || map})` : '');
}
function viewLocations() {
  chrome({ title: T.locations, top: true, active: 'locations' });
  render('<div class="list">' + DB.gathering.map(g => row({ h: href('location', g.map), icon: gi('map'), nm: esc(locName(g.map)),
    sub: g.sets.map(s => `${esc(setName(s))} ${ptCount(s)}`).join(' · ') + ` ${T.points}` })).join('') + '</div>');
}
function ptHead(pt) {
  const ic = pt.bait && DB.items[pt.bait] ? pt.bait : GT_ICON[pt.t] != null && DB.items[GT_ICON[pt.t]] ? GT_ICON[pt.t] : pt.lot[0][0];
  const bits = [T.gt[pt.t]];
  if (pt.bait) bits.push(T.withBait.replace('%s', DB.items[pt.bait] ? N(DB.items[pt.bait].n) : '#' + pt.bait));
  if (pt.g) bits.push(`${pt.g} ${T.gathers}`);
  if (pt.rnd) bits.push(pt.rnd > 1 ? T.rndSpot.replace('%d', pt.rnd) : T.rndOne);
  if (pt.pc != null && pt.pc < 100) bits.push(`${pt.pc}% ${T.ptChance}`);
  if (pt.rare) bits.push(T.rare);
  return `<div class="sec mini">${itemIcon(ic)}${esc(bits.join(' · '))}</div>`;
}
function viewLocation(map, tab) {
  const g = DB.gathering.find(x => x.map === +map); if (!g) return notFound();
  const s = g.sets.find(x => x.k === tab) || g.sets[0];
  const tabs = g.sets.length > 1 ? g.sets.map(x => [x.k, setName(x)]) : null;
  chrome({ title: locName(g.map), tabs, tab: s.k, base: href('location', map), active: 'locations' });
  render(`<div class="note">${T.gatherNote}</div>` + s.areas.map(({ a, pts }) =>
    `<div id="area-${a}">` + secH(areaName(a, g.map), ((n) => n + ' ' + (n === 1 ? T.point.toLowerCase() : T.points))(pts.filter(p => !p.bait).length)) + '<div class="list">' + pts.map(pt => ptHead(pt) + lotRows(pt.lot)).join('') + '</div></div>').join(''));
}
// ----- armor set builder (GHS "Armor Set Builder")
const ASB_KEY = 'mh3u-db-asb';
const asbLoad = () => { try { return JSON.parse(localStorage.getItem(ASB_KEY)) || []; } catch { return []; } };
const asbSave = l => localStorage.setItem(ASB_KEY, JSON.stringify(l));
const asbGet = id => asbLoad().find(x => x.id === +id);
const asbPut = s => { const l = asbLoad(); l[l.findIndex(x => x.id === s.id)] = s; asbSave(l); };
const ASB_KEYS = ['wpn', 'Helm', 'Body', 'Arm', 'Waist', 'Leg', 'tal'];
const asbSlots = (s, k) => k === 'wpn' ? s.wslots : k === 'tal' ? s.tal.slots : (s.parts[k] && ARM[s.parts[k]] ? ARM[s.parts[k]].sl : 0);
const asbUsed = (s, k) => (s.decos[k] || []).reduce((a, d) => a + (DEC[d] ? DEC[d].sz : 0), 0);
// skill points: armor + decorations + talisman; Torso Up (tree 1) pieces repeat the chest's points (with its decorations)
function asbPoints(s) {
  const pts = {}, add = (t, p) => { pts[t] = (pts[t] || 0) + p; };
  const keyPts = k => {
    const out = [];
    if (ARM[s.parts[k]]) out.push(...ARM[s.parts[k]].sk);
    for (const d of s.decos[k] || []) if (DEC[d]) out.push(...DEC[d].sk);
    return out;
  };
  let torso = 0;
  for (const k of ASB_KEYS) {
    if (k === 'Body') continue;
    for (const [t, p] of keyPts(k)) { if (t === 1) torso++; else add(t, p); }
  }
  for (const [t, p] of s.tal.sk) if (t) { if (t === 1) torso++; else add(t, p); }
  for (const [t, p] of keyPts('Body')) if (t !== 1) add(t, p * (1 + torso));
  return pts;
}
function asbActive(t, p) {
  const acts = DB.acts.filter(a => a[0] === t);
  const pos = acts.filter(a => a[1] > 0 && p >= a[1]).sort((a, b) => b[1] - a[1])[0];
  const neg = acts.filter(a => a[1] < 0 && p <= a[1]).sort((a, b) => a[1] - b[1])[0];
  return pos || neg || null;
}
function asbNew() {
  dialog(T.newSet, `<input id="asb-name" value="${esc(T.set)} ${asbLoad().length + 1}"><div class="list" style="margin-top:12px">`
    + [['b', T.blade], ['g', T.gun]].map(([c, l], i) => `<label class="li"><input type="radio" name="asb-cls" value="${c}" ${i ? '' : 'checked'} style="margin-right:16px">${esc(l)}</label>`).join('') + '</div>',
  [[T.cancel, () => {}], ['OK', () => {
    const l = asbLoad();
    const s = { id: Date.now(), name: $('#asb-name').value.trim() || T.set, cls: document.querySelector('input[name=asb-cls]:checked').value,
      parts: {}, wslots: 0, decos: {}, tal: { sk: [[0, 0], [0, 0]], slots: 0 } };
    l.push(s); asbSave(l); return href('asb', s.id);
  }]]);
}
function viewAsbList() {
  chrome({ title: T.asb, top: true, active: 'asb', fab: { icon: 'add', run: asbNew } });
  const l = asbLoad();
  render(l.length ? '<div class="list">' + l.map(s => {
    const df = ['Helm', 'Body', 'Arm', 'Waist', 'Leg'].reduce((a, k) => a + (ARM[s.parts[k]] ? ARM[s.parts[k]].df : 0), 0);
    return row({ h: href('asb', s.id), icon: eqIcon('Body', Math.max(1, ...Object.values(s.parts).map(p => ARM[p] ? ARM[p].rar : 1))), nm: esc(s.name), sub: `${s.cls === 'g' ? T.gun : T.blade} · ${T.defense} ${df}` });
  }).join('') + '</div>' : `<div class="empty">${T.asbEmpty}</div>`);
}
function viewAsb(id, tab) {
  const s = asbGet(id); if (!s) return notFound();
  const tabs = [['equip', T.equipment], ['summary', T.summary]];
  if (!tabs.some(x => x[0] === tab)) tab = 'equip';
  chrome({ title: s.name, tabs, tab, base: href('asb', id), active: 'asb',
    action: { icon: 'del', label: T.del, run: () => dialog(T.del + '?', esc(s.name), [[T.cancel, () => {}], ['OK', () => { asbSave(asbLoad().filter(x => x.id !== s.id)); return { replace: '#/asb' }; }]]) } });
  if (tab === 'summary') {
    const pts = asbPoints(s);
    const df = ['Helm', 'Body', 'Arm', 'Waist', 'Leg'].reduce((a, k) => a + (ARM[s.parts[k]] ? ARM[s.parts[k]].df : 0), 0);
    const trees = Object.entries(pts).filter(([, p]) => p).sort((a, b) => Math.abs(b[1]) - Math.abs(a[1]));
    const active = trees.map(([t, p]) => [t, asbActive(+t, p)]).filter(x => x[1]);
    let h = `<div class="props">${prop(T.defense, df)}${prop(T.skills, active.length)}</div>`;
    h += secH(T.activations) + '<div class="list">' + (active.length ? active.map(([t, a]) => row({ h: href('skill', t), nm: esc(DB.actn[lang][a[2]]), sub: esc(DB.skills[lang][t]), val: `<span class="pts ${a[1] < 0 ? 'neg' : 'pos'}">${a[1] > 0 ? '+' : ''}${a[1]}</span>`, cls: 'dense' })).join('') : `<div class="empty">${T.none}</div>`) + '</div>';
    h += secH(T.points.charAt(0).toUpperCase() + T.points.slice(1)) + '<div class="list">' + trees.map(([t, p]) => row({ h: href('skill', t), nm: esc(DB.skills[lang][t]), val: `<span class="pts ${p < 0 ? 'neg' : 'pos'}">${p > 0 ? '+' : ''}${p}</span>`, cls: 'dense' })).join('') + '</div>';
    h += `<div class="note">${T.torsoNote}</div>`;
    return render(h);
  }
  let h = '';
  const decoRows = k => {
    const free = asbSlots(s, k) - asbUsed(s, k);
    let r = (s.decos[k] || []).map((d, i) => DEC[d] ? `<div class="li dense sub-li">${decoIcon(DEC[d])}<div class="tx"><div class="nm">${esc(N(DEC[d].n))}</div><div class="sub">${DEC[d].sk.map(([t, p]) => `${esc(DB.skills[lang][t])} ${p > 0 ? '+' : ''}${p}`).join(', ')}</div></div><button class="xbtn" data-rm="${k}:${i}">${svg('close')}</button></div>` : '').join('');
    if (free > 0) r += `<a class="li dense sub-li add" href="${href('asb-deco', s.id, k)}">${svg('add', 'ic')}<div class="tx"><div class="nm">${T.addDeco}</div><div class="sub">${T.freeSlots}: ${slotsTxt(free, 0, false)}</div></div></a>`;
    return r;
  };
  // weapon slots
  h += secH(T.weapon) + `<div class="li">${gi('weapon')}<div class="tx"><div class="nm">${T.slots}</div><div class="sub slots">${slotsTxt(s.wslots, asbUsed(s, 'wpn'))}</div></div><div class="qty"><button data-ws="-1">−</button><b>${s.wslots}</b><button data-ws="1">+</button></div></div>` + decoRows('wpn');
  h += secH(T.armor);
  for (const k of ['Helm', 'Body', 'Arm', 'Waist', 'Leg']) {
    const a = ARM[s.parts[k]];
    h += a ? `<div class="li"><a href="${href('asb-pick', s.id, k)}" style="display:contents">${eqIcon(a.k, a.rar)}<div class="tx"><div class="nm">${esc(N(a.n))}</div><div class="sub">${T.defense} ${a.df} · <span class="slots">${slotsTxt(a.sl, asbUsed(s, k))}</span> · ${a.sk.map(([t, p]) => `${esc(DB.skills[lang][t])} ${p > 0 ? '+' : ''}${p}`).join(', ')}</div></div></a><button class="xbtn" data-rp="${k}">${svg('close')}</button></div>`
      : `<a class="li" href="${href('asb-pick', s.id, k)}">${eqIcon(k, 1)}<div class="tx"><div class="nm" style="color:var(--text2)">${esc(N(DB.terms[k]))}</div><div class="sub">${T.choose}</div></div></a>`;
    if (a) h += decoRows(k);
  }
  // talisman
  const ts = s.tal;
  h += secH(T.talisman) + `<a class="li" id="tal-edit">${eqIcon('talisman', 5)}<div class="tx"><div class="nm">${T.talisman}</div><div class="sub">${talText(ts)} · <span class="slots">${slotsTxt(ts.slots)}</span></div>${!ts.sk.some(x => x[0]) && !ts.slots ? '' : talismanPossible(ts) ? (CH ? `<div class="sub">${talOrigins(ts).map(([it, c]) => `${esc(DB.items[it] ? N(DB.items[it].n) : it)} ${talPct(c)}`).join(' · ')}</div>` : '') : `<div class="sub" style="color:var(--accent)">⚠ ${T.notObtainable}</div>`}</div></a>` + decoRows('tal');
  render('<div class="list asb">' + h + '</div>');
  const redo = () => { asbPut(s); const y = window.scrollY; route(); window.scrollTo(0, y); };
  V.querySelectorAll('[data-ws]').forEach(b => b.onclick = () => { s.wslots = Math.max(0, Math.min(3, s.wslots + +b.dataset.ws)); trimDecos(s, 'wpn'); redo(); });
  V.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { const [k, i] = b.dataset.rm.split(':'); s.decos[k].splice(+i, 1); redo(); });
  V.querySelectorAll('[data-rp]').forEach(b => b.onclick = () => { delete s.parts[b.dataset.rp]; delete s.decos[b.dataset.rp]; redo(); });
  $('#tal-edit').onclick = () => talDialog(T.talisman, ts, t => { Object.assign(ts, t); delete ts.src; trimDecos(s, 'tal'); redo(); }, true);
}
function trimDecos(s, k) { const d = s.decos[k] || []; while (d.length && asbUsed(s, k) > asbSlots(s, k)) d.pop(); }
function viewAsbPick(id, part) {
  const s = asbGet(id); if (!s || !ARMOR_PARTS.includes(part)) return notFound();
  chrome({ title: N(DB.terms[part]), active: 'asb' });
  const ok = a => a.k === part && (a.cl === 'bg' || a.cl === s.cls);
  let h = '';
  for (const hr of [false, true]) {
    const l = DB.armor.filter(a => ok(a) && a.hr === hr).sort((a, b) => a.rar - b.rar || a.df - b.df);
    if (!l.length) continue;
    h += secH(hr ? T.hr : T.lr, l.length) + l.map(a => `<a class="li" data-pick="${a.id}">${eqIcon(a.k, a.rar)}<div class="tx"><div class="nm">${esc(N(a.n))}</div><div class="sub">${a.sk.map(([t, p]) => `${esc(DB.skills[lang][t])} ${p > 0 ? '+' : ''}${p}`).join(', ')}</div></div><div class="val">${a.df}<small class="slots">${slotsTxt(a.sl)}</small></div></a>`).join('');
  }
  render('<div class="list">' + h + '</div>');
  V.querySelectorAll('[data-pick]').forEach(a => a.onclick = () => { s.parts[part] = a.dataset.pick; trimDecos(s, part); asbPut(s); history.back(); });
}
function viewAsbDeco(id, key) {
  const s = asbGet(id); if (!s || !ASB_KEYS.includes(key)) return notFound();
  const free = asbSlots(s, key) - asbUsed(s, key);
  chrome({ title: T.addDeco, active: 'asb' });
  const l = DB.decos.filter(d => d.sz <= free).sort((a, b) => N(a.n).localeCompare(N(b.n), lang));
  render('<div class="list">' + l.map(d => `<a class="li" data-deco="${d.id}">${decoIcon(d)}<div class="tx"><div class="nm">${esc(N(d.n))}</div><div class="sub">${d.sk.map(([t, p]) => `${esc(DB.skills[lang][t])} ${p > 0 ? '+' : ''}${p}`).join(', ')}</div></div><div class="val"><span class="slots">${slotsTxt(d.sz)}</span></div></a>`).join('') + '</div>');
  V.querySelectorAll('[data-deco]').forEach(a => a.onclick = () => { (s.decos[key] = s.decos[key] || []).push(a.dataset.deco); asbPut(s); history.back(); });
}

// ----- bowgun builder: frame + barrel + stock combined as the game does (decomp Pl/pl_act.cpp, menu/menu_infomation.cpp)
const BG_KEY = 'mh3u-db-bowguns';
const bgLoad = () => { try { return JSON.parse(localStorage.getItem(BG_KEY)) || []; } catch { return []; } };
const bgSave = l => localStorage.setItem(BG_KEY, JSON.stringify(l));
const bgGet = id => bgLoad().find(x => x.id === +id);
const bgPut = s => { const l = bgLoad(); l[l.findIndex(x => x.id === s.id)] = s; bgSave(l); };
const BG_PARTS = ['Frame', 'Barrel', 'Stock'];
const BG_DEV_RATING = [0, 10, 20, 10, 20, 10, 20, 0], BG_DEV_DIR = [0, 1, 1, 2, 2, 3, 3, 0], BG_BARREL_DEV = [0, 5, 15, -6, -16, 0, 0, 0];
// a frame has one level per non-zero step of its growth row (gun_level_bonus_tbl), plus level 1; the matscalculator
// 'cap' field and mh3-data's max attack agree (7 levels for most frames, 4 for the monster ones)
const bgLevels = w => { const g = w && w.d && w.d.grow; if (!g) return 1; let n = g.length; while (n && !g[n - 1]) n--; return n + 1; };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
// skills that change bowgun stats (activation ids; effects from the decomp: fn_80270018 attack, fn_80274174 affinity,
// pl_gun_reload_get, pl_gun_recoil_get, gun_recoil_level_get deviation, pl_gun_clip_get rounds per load)
const BG_SKILLS = [[0x4A, 0x4B, 0x4C, 0x4D, 0x4E, 0x4F], [0x19, 0x1A, 0x1B, 0x1C, 0x1D, 0x1E], [0x27, 0x28, 0x29, 0x2A, 0x2B, 0x2C],
  [0x2D, 0x2E, 0x2F, 0x30, 0x31, 0x32], [0xAB, 0xAC, 0xAD], [0x36], [0x37, 0x38], [0x39, 0x3A], [0x3B, 0x3C], [0x3D, 0x3E], [0xAA],
  // shot damage skills (read by the shot set-up in quest_data.rso, RSO 0x253BC): Normal / Pierce / Pellet S Up, Status Atk, Element Atk
  [0x33], [0x34], [0x35], [0x3F, 0x40], [0x41, 0x42]];
const BG_FX = {
  0x4A: { atk: 10 }, 0x4B: { atk: 15 }, 0x4C: { atk: 20 }, 0x4D: { atk: -5 }, 0x4E: { atk: -10 }, 0x4F: { atk: -15 },
  0x19: { aff: 10 }, 0x1A: { aff: 20 }, 0x1B: { aff: 30 }, 0x1C: { aff: -5 }, 0x1D: { aff: -10 }, 0x1E: { aff: -15 },
  0x27: { rel: 2 }, 0x28: { rel: 3 }, 0x29: { rel: 4 }, 0x2A: { rel: -1 }, 0x2B: { rel: -2 }, 0x2C: { rel: -3 },
  0x2D: { rec: 2 }, 0x2E: { rec: 3 }, 0x2F: { rec: 4 }, 0x30: { rec: -1 }, 0x31: { rec: -2 }, 0x32: { rec: -3 },
  0xAB: { dev: -1 }, 0xAC: { dev: -2 }, 0xAD: { dev: 1 },
  0x36: { clip: [[0, 1, 2], 3] }, 0x37: { clip: [[3], 2] }, 0x38: { clip: [[4, 5], 2] }, 0x39: { clip: [[6], 2] }, 0x3A: { clip: [[7, 8], 2] },
  0x3B: { clip: [[9], 1] }, 0x3C: { clip: [[10, 11], 1] }, 0x3D: { clip: [[12], 1] }, 0x3E: { clip: [[13, 14], 1] }, 0xAA: { load: 1 },
};
const actTree = a => (DB.acts.find(x => x[2] === a) || [])[0];
function bgStats(s) {
  const [f, b, k] = BG_PARTS.map(p => WEP[s[p]] && WEP[s[p]].d ? WEP[s[p]].d : null);
  if (!f) return null;
  const fx = Object.values(s.sk || {}).filter(a => BG_FX[a]).map(a => BG_FX[a]);
  const add = key => fx.reduce((a, e) => a + (typeof e[key] === 'number' ? e[key] : 0), 0);
  const lv = clamp(s.lv || 1, 1, bgLevels(WEP[s.Frame]));
  const raw = f.base + f.grow.slice(0, lv - 1).reduce((a, x) => a + x, 0) + (b ? b.base : 0); // equip_gun_level_bonus_get
  const parts = [f, b, k].filter(Boolean);
  const sum = key => parts.reduce((a, d) => a + (d[key] || 0), 0);
  const wt = sum('wt');
  const rating = BG_DEV_RATING[f.dev] - (b ? BG_BARREL_DEV[b.devRed] : 0); // gun_recoil_level_get
  let devLv = rating <= 5 ? 0 : rating < 16 ? 1 : 2;
  const devFx = add('dev');
  devLv = devFx === -2 ? 0 : clamp(devLv + devFx, 0, 2);
  const ammo = {}, base = {};
  for (const d of parts) for (const [sh, n] of Object.entries(d.ammo || {})) ammo[sh] = (ammo[sh] || 0) + n;
  for (const sh in ammo) base[sh] = ammo[sh];
  for (const e of fx) if (e.clip) for (const sh of e.clip[0]) if (ammo[sh]) ammo[sh] += e.clip[1];
  if (add('load')) for (const sh in ammo) if (ammo[sh]) ammo[sh] += 1;
  return {
    lv, atk: Math.round((raw + add('atk')) * 1.2), tatk: raw + add('atk'), aff: sum('aff') + add('aff'), wt, cls: wt >= 71 ? 'heavy' : wt <= 29 ? 'light' : 'medium',
    reload: clamp(f.rel + (k ? k.rel : 0) + add('rel') + 3, 0, 9), recoil: clamp((f.rec || 1) + (k ? k.rec : 0) + add('rec'), 0, 6),
    rng: f.rng * (b ? b.rng : 1), dev: devLv ? [BG_DEV_DIR[f.dev] || 3, devLv] : null,
    slots: Math.min(3, sum('slots')), price: sum('price'), ammo, base,
  };
}
function bgNew() {
  dialog(T.newBowgun, `<input id="bg-name" value="${esc(T.bowgun)} ${bgLoad().length + 1}">`, [[T.cancel, () => {}], ['OK', () => {
    const l = bgLoad(), s = { id: Date.now(), name: $('#bg-name').value.trim() || T.bowgun, lv: 1 };
    l.push(s); bgSave(l); return href('bowgun', s.id);
  }]]);
}
function viewBowgunList() {
  chrome({ title: T.bowguns, top: true, active: 'bowgun', fab: { icon: 'add', run: bgNew } });
  const l = bgLoad();
  render(l.length ? '<div class="list">' + l.map(s => {
    const st = bgStats(s), f = WEP[s.Frame];
    return row({ h: href('bowgun', s.id), icon: eqIcon(st ? st.cls : 'Frame', f && f.d ? f.d.rar : 1), nm: esc(s.name),
      sub: st ? `${T[st.cls]} · ${T.attack} ${st.atk}` : T.choose });
  }).join('') + '</div>' : `<div class="empty">${T.bgEmpty}</div>`);
}
function viewBowgun(id) {
  const s = bgGet(id); if (!s) return notFound();
  chrome({ title: s.name, active: 'bowgun',
    action: { icon: 'del', label: T.del, run: () => dialog(T.del + '?', esc(s.name), [[T.cancel, () => {}], ['OK', () => { bgSave(bgLoad().filter(x => x.id !== s.id)); return { replace: '#/bowgun' }; }]]) } });
  let h = '<div class="list asb">';
  for (const p of BG_PARTS) {
    const w = WEP[s[p]];
    if (w) {
      const n = bgLevels(w);
      h += `<div class="li"><a href="${href('bowgun-pick', s.id, p)}" style="display:contents">${wIcon(w)}<div class="tx"><div class="nm">${esc(N(w.n))}</div><div class="sub">${esc(kindName(p))} · ${weaponRowInfo(w)}</div></div></a>`
        + (p === 'Frame' && n > 1 ? `<div class="qty"><button data-lv="-1">−</button><b>${T.lvShort}${clamp(s.lv || 1, 1, n)}</b><button data-lv="1">+</button></div>` : '')
        + `<button class="xbtn" data-rp="${p}">${svg('close')}</button></div>`;
    } else h += `<a class="li" href="${href('bowgun-pick', s.id, p)}">${eqIcon(p, 1)}<div class="tx"><div class="nm" style="color:var(--text2)">${esc(kindName(p))}</div><div class="sub">${T.choose}</div></div></a>`;
  }
  h += '</div>';
  s.sk = s.sk || {};
  h += secH(T.skills) + '<div class="list">' + BG_SKILLS.map(acts => {
    const t = actTree(acts[0]); if (t == null) return '';
    const cur = s.sk[t] || 0;
    return `<label class="li dense"><div class="tx"><div class="nm">${esc(DB.skills[lang][t])}</div></div>`
      + `<select data-sk="${t}" class="bg-sel"><option value="0">—</option>${acts.map(a => `<option value="${a}" ${cur === a ? 'selected' : ''}>${esc(DB.actn[lang][a])}</option>`).join('')}</select></label>`;
  }).join('') + '</div>';
  s.cat = s.cat || {};
  if (DB.felyne) h += secH(T.felyne) + '<div class="list">' + Object.keys(DB.felyne).map(k => `<label class="li dense"><div class="tx"><div class="nm">${esc(N(DB.felyne[k]))}</div></div><input type="checkbox" data-cat="${k}" ${s.cat[k] ? 'checked' : ''}></label>`).join('') + '</div>';
  const st = bgStats(s);
  if (st) {
    h += secH(T.summary) + '<div class="props">' + prop(T.attack, st.atk) + prop(T.affinity, (st.aff > 0 ? '+' : '') + st.aff + '%')
      + prop(T.weight, `${st.wt} <small>${T[st.cls]}</small>`) + prop(T.reload, esc(N(DB.gunText.reload[st.reload]))) + prop(T.recoil, esc(N(DB.gunText.recoil[st.recoil])))
      + prop(T.range, st.rng.toFixed(2)) + prop(T.deviation, st.dev ? `${T.devDir[st.dev[0]]} (${T.devLv[st.dev[1] - 1]})` : T.none)
      + prop(T.slots, `<span class="slots">${slotsTxt(st.slots)}</span>`) + prop(T.buy, fmt(st.price) + 'z') + '</div>';
    const am = Object.entries(st.ammo).filter(([sh, n]) => n > 0 && DB.items[53 + +sh]).sort((a, b) => a[0] - b[0]);
    h += secH(T.ammo, am.length) + '<div class="list">' + am.map(([sh, n]) => row({ h: href('item', 53 + +sh), icon: itemIcon(53 + +sh), nm: esc(N(DB.items[53 + +sh].n)), sub: esc(shotText(+sh)), val: n !== st.base[sh] ? `<b class="up">${n}</b><small>${st.base[sh]} + ${n - st.base[sh]}</small>` : n, cls: 'dense' })).join('') + '</div>';
    h += `<div class="note">${T.bowgunNote}</div>`;
    h += bgDamageBlock(s, st);
  } else h += `<div class="empty">${T.bgPickFrame}</div>`;
  render(h);
  V.querySelectorAll('[data-cat]').forEach(el => el.onchange = () => { if (el.checked) s.cat[el.dataset.cat] = 1; else delete s.cat[el.dataset.cat]; redo(); });
  V.querySelectorAll('[data-calc]').forEach(el => el.onchange = () => { s.calc = s.calc || {}; s.calc[el.dataset.calc] = el.type === 'checkbox' ? +el.checked : +el.value; redo(); });
  const redo = () => { bgPut(s); const y = window.scrollY; route(); window.scrollTo(0, y); };
  V.querySelectorAll('[data-lv]').forEach(b => b.onclick = () => { s.lv = clamp((s.lv || 1) + +b.dataset.lv, 1, bgLevels(WEP[s.Frame])); redo(); });
  V.querySelectorAll('[data-sk]').forEach(el => el.onchange = () => { const v = +el.value; if (v) s.sk[el.dataset.sk] = v; else delete s.sk[el.dataset.sk]; redo(); });
  V.querySelectorAll('[data-rp]').forEach(b => b.onclick = () => { delete s[b.dataset.rp]; if (b.dataset.rp === 'Frame') s.lv = 1; redo(); });
}
// ---- shot damage against a monster's hitzones, as the shot set-up (quest_data.rso RSO 0x2559C) and hit_damage_em do
const EL_IDX = { fire: 3, water: 4, thunder: 5, ice: 6, dragon: 7 }; // zone value index of each element
const clamp8 = x => { x = Math.trunc(x); return x < 1 ? 1 : x > 255 ? 255 : x; };
const shotDealer = o => o && !o.buff && o.heal == null && (o.dmg > 0 || o.blast || o.sub);
function shotHit(s, st, k, o, v, band) {
  const has = a => Object.values(s.sk || {}).includes(a), cat = s.cat || {};
  let f = st.tatk / 100;
  const wyv = k >= 39 && k <= 41;
  if (cat.temper && !wyv && !o.isSlice) f *= 1.05;
  if (k <= 2) { if (has(0x33)) f *= 1.1; if (cat.sharp) f *= 1.1; }
  else if (k <= 5) { if (has(0x34)) f *= 1.1; }
  else if (k <= 8 && has(0x35)) f *= 1.3;
  const bf = o.band ? (o.band[Math.min(band, o.band.length - 1)] ?? 0) : 1;
  f *= bf;
  const elk = Object.keys(EL_IDX).find(e => o[e] != null);
  let ev = elk ? o[elk] : 0;
  const es = has(0x41) ? 1.2 : has(0x42) ? 0.85 : 1;
  if (o.band && ev) ev = clamp8(ev * bf);
  else if (k >= 15 && k <= 18) ev = clamp8(ev * f * es);
  else if (k === 19) ev = clamp8(ev * es);
  const el = elk ? ev * v[EL_IDX[elk]] / 100 : 0;
  const hz = o.fixed ? 1 : v[2] / 100;
  const one = m => { const L = o.dmg ? clamp8(o.dmg * f * m) : 0, x = L * hz + el; return { raw: L * hz, hit: x > 0 && x < 1 ? 1 : Math.trunc(x) }; };
  const n = one(1), aff = Math.max(-100, Math.min(100, st.aff)), q = aff > 0 ? one(1.25) : aff < 0 ? one(0.5) : n, p = Math.abs(aff) / 100;
  return { raw: n.raw * (1 - p) + q.raw * p, el, hit: n.hit * (1 - p) + q.hit * p };
}
function shotDamage(s, st, k, v, band, uw) {
  let o = DB.shots[k];
  if (o.sub) o = o.sub[uw ? 'water' : 'land'];
  const a = shotHit(s, st, k, o, v, band);
  let shot = a.hit * (o.hits || o.pellets || 1);
  if (o.blast) { // Crag S blast / Clust S bomblets: fixed damage plus fire through the fire hitzone; Felyne Bombardier x1.5 on Crag only
    const fb = o.bomblets ? 1 : (s.cat || {}).bomb ? 1.5 : 1;
    const fire = o.blast.fire ? Math.min(255, Math.trunc(o.blast.fire * fb)) * v[EL_IDX.fire] / 100 : 0;
    shot += Math.trunc(Math.trunc(o.blast.dmg * fb) + fire) * (o.bomblets || 1);
  }
  if (o.slice) shot += shotHit(s, st, k, { ...o.slice, isSlice: 1 }, v, band).hit;
  return { ...a, shot };
}
function bgDamageBlock(s, st) {
  const am = Object.keys(st.ammo).map(Number).filter(k => st.ammo[k] > 0 && shotDealer(DB.shots[k])).sort((a, b) => a - b);
  if (!am.length) return secH(T.dmgCalc) + `<div class="empty">${T.dmgNoAmmo}</div>`;
  const c = s.calc || {}, mons = DB.monsters.filter(m => !m.small && m.zones.length);
  const mon = MON[c.mon] && !MON[c.mon].small ? MON[c.mon] : mons[0], k = am.includes(c.am) ? c.am : am[0];
  const o = DB.shots[k], bands = (o.sub ? o.sub[c.uw ? 'water' : 'land'] : o).band;
  const band = bands ? Math.min(c.band || 0, bands.length - 1) : 0;
  const sel = (key, opts, cur) => `<select class="bg-sel" data-calc="${key}">${opts.map(([v, t]) => `<option value="${v}" ${v === cur ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select>`;
  let h = secH(T.dmgCalc) + '<div class="list">'
    + `<label class="li dense"><div class="tx"><div class="nm">${T.dmgMon}</div></div>${sel('mon', mons.map(m => [m.id, N(m.n)]), mon.id)}</label>`
    + `<label class="li dense"><div class="tx"><div class="nm">${T.dmgAmmo}</div></div>${sel('am', am.map(x => [x, N(DB.items[53 + x].n)]), k)}</label>`
    + (bands ? `<label class="li dense"><div class="tx"><div class="nm">${T.dmgBand}</div></div>${sel('band', bands.map((f, i) => [i, `${T.bandN(i + 1)} ×${f}`]), band)}</label>` : '')
    + (o.sub ? `<label class="li dense"><div class="tx"><div class="nm">${T.dmgUw}</div></div><input type="checkbox" data-calc="uw" ${c.uw ? 'checked' : ''}></label>` : '')
    + '</div>';
  const f1 = x => (Math.round(x * 10) / 10).toString();
  let body = '';
  for (const z of mon.zones) {
    const r = shotDamage(s, st, k, z.v, band, c.uw);
    body += `<tr><td>${esc(N(z.n))}</td><td>${f1(r.raw)}</td><td>${f1(r.el)}</td><td><b>${f1(r.hit)}</b></td><td>${f1(r.shot)}</td></tr>`;
    if (z.alt) { const q = shotDamage(s, st, k, z.alt, band, c.uw); body += `<tr class="alt"><td>↳ ${esc(N(mon.altn))}</td><td>${f1(q.raw)}</td><td>${f1(q.el)}</td><td>${f1(q.hit)}</td><td>${f1(q.shot)}</td></tr>`; }
  }
  h += `<div class="tbl"><table class="dmg"><thead><tr><th>${T.dmgZone}</th><th>${T.dmgRaw}</th><th>${T.dmgEl}</th><th>${T.dmgHit}</th><th>${T.dmgShot}</th></tr></thead><tbody>${body}</tbody></table></div>`;
  return h + `<div class="note">${T.dmgNote}</div>`;
}
function viewBowgunPick(id, part) {
  const s = bgGet(id); if (!s || !BG_PARTS.includes(part)) return notFound();
  chrome({ title: kindName(part), active: 'bowgun' });
  const l = DB.weapons.filter(w => w.k === part && w.d).sort((a, b) => (a.d.rar - b.d.rar) || (+a.id.split(':')[1] - +b.id.split(':')[1]));
  render('<div class="list">' + l.map(w => `<a class="li" data-pick="${w.id}">${wIcon(w)}<div class="tx"><div class="nm">${esc(N(w.n))}</div><div class="sub">${weaponRowInfo(w)}</div></div>${w.id === s[part] ? `<div class="val">✓</div>` : ''}</a>`).join('') + '</div>');
  V.querySelectorAll('[data-pick]').forEach(a => a.onclick = () => { s[part] = a.dataset.pick; if (part === 'Frame') s.lv = bgLevels(WEP[s.Frame]); bgPut(s); history.back(); });
}

// ----- talismans (charms and shards, from MHTri-charms): what each one can really turn into
// 3U: the talismans come from the game's routine run in charms3u.js on the chosen charm table (or all 12 full ones)
const CT_KEY = 'mh3u-db-ctable';
let ctable = localStorage.getItem(CT_KEY) || 'all';
const CH = window.Charms3U ? {
  names: window.Charms3U.names, shards: {},
  get charms() { return window.Charms3U.results(ctable === 'all' ? 'all' : +ctable).charms; },
  get loop() { return window.Charms3U.results(ctable === 'all' ? 'all' : +ctable).loop; },
} : DB.charms;
const ctLabel = t => t === 'all' ? T.ctAll : `${T.ctOne} ${+t + 1} (${fmt(window.Charms3U.cycles[+t].length)})`;
function ctableRow() {
  if (!window.Charms3U) return '';
  const opts = ['all', ...window.Charms3U.cycles.map((c, i) => String(i))];
  return `<label class="li dense"><span class="ic">${svg('tune')}</span><div class="tx"><div class="nm">${esc(T.ctable)}</div></div><select class="bg-sel" id="ctable">${opts.map(o => `<option value="${o}" ${o === String(ctable) ? 'selected' : ''}>${esc(ctLabel(o))}</option>`).join('')}</select></label>`;
}
function wireCtable() { const e = $('#ctable'); if (e) e.onchange = () => { ctable = e.value; localStorage.setItem(CT_KEY, ctable); route(); }; }
const talName = id => CH && CH.names[id] ? N(CH.names[id]) : '#' + id;
const talSkills = r => [[r[2], r[3]], [r[4], r[5]]].filter(x => x[0]).map(([t, p]) => `${esc(DB.skills[lang][t])} ${p > 0 ? '+' : ''}${p}`).join(', ');
const talPct = c => { const p = c / CH.loop * 100; return (p >= 1 ? p.toFixed(1) : p.toFixed(2)) + '%'; };
const TAL_RAR = [0, 1, 2, 3, 4, 5, 6, 7];
// a talisman as the Armor Set Builder stores it ({sk: [[t, p], [t, p]], slots}) can come out of some charm?
// a talisman's skills as a key: the order of the two skills does not matter
const talKey = sk => sk.filter(x => x[0] && x[1]).map(x => x.join(':')).sort().join(',');
// the charms that can give this talisman: [[charm item, share of the loop]]
function talOrigins(tal) {
  if (!CH) return [];
  const want = talKey(tal.sk);
  return Object.entries(CH.charms).map(([it, l]) => [it, l.filter(r => r[1] === tal.slots && talKey([[r[2], r[3]], [r[4], r[5]]]) === want).reduce((a, r) => a + r[6], 0)]).filter(x => x[1]);
}
const talismanPossible = tal => !CH || talOrigins(tal).length > 0;
const talText = tal => tal.sk.filter(x => x[0]).map(([t, p]) => `${esc(DB.skills[lang][t])} ${p > 0 ? '+' : ''}${p}`).join(', ') || T.none;
// the talismans the player owns (saved in the browser): { id, sk: [[tree, points], [tree, points]], slots }
const MT_KEY = 'mh3u-db-mytal';
const mtLoad = () => { try { return JSON.parse(localStorage.getItem(MT_KEY)) || []; } catch { return []; } };
const mtSave = l => localStorage.setItem(MT_KEY, JSON.stringify(l));
// talisman editor shared by My talismans, the Armor Set Builder and the Armor Set Search; `pick` offers the saved ones.
// Torso Up (tree 1) is left out: no charm can give it.
function talDialog(title, tal, onOk, pick = false) {
  const trees = DB.skills[lang].map((n, i) => [i, n]).filter(([i]) => i > 1 && DB.acts.some(a => a[0] === i)).sort((a, b) => a[1].localeCompare(b[1], lang));
  const mine = pick ? mtLoad() : [];
  const sel = i => `<div style="display:flex;gap:8px;margin:8px 0"><select id="tds${i}" style="flex:1;font:inherit"><option value="0">—</option>${trees.map(([t, n]) => `<option value="${t}" ${tal.sk[i][0] === t ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select><input id="tdp${i}" type="number" min="-10" max="14" value="${tal.sk[i][1]}" style="width:64px"></div>`;
  const top = mine.length ? `<select id="tdmine" style="width:100%;font:inherit;margin-bottom:4px"><option value="">${esc(T.fromMine)}…</option>${mine.map((m, i) => `<option value="${i}">${talText(m)} · ${esc(T.slots)} ${m.slots}</option>`).join('')}</select>` : '';
  dialog(title, top + sel(0) + sel(1) + `<div style="display:flex;align-items:center;gap:8px;margin-top:8px">${T.slots}<input id="tdsl" type="number" min="0" max="3" value="${tal.slots}" style="width:64px"></div>`, [[T.cancel, () => {}], ['OK', () => onOk({
    sk: [0, 1].map(i => { const t = +$('#tds' + i).value; return t ? [t, Math.max(-10, Math.min(14, Math.trunc(+$('#tdp' + i).value || 0)))] : [0, 0]; }),
    slots: Math.max(0, Math.min(3, Math.trunc(+$('#tdsl').value || 0))) })]]);
  const m = $('#tdmine');
  if (m) m.onchange = () => { const t = mine[+m.value]; if (!t || m.value === '') return; [0, 1].forEach(i => { $('#tds' + i).value = t.sk[i][0]; $('#tdp' + i).value = t.sk[i][1]; }); $('#tdsl').value = t.slots; };
}
function viewMyTalismans(tabs) {
  const add = () => talDialog(T.addTalisman, { sk: [[0, 0], [0, 0]], slots: 0 }, t => { const l = mtLoad(); l.push(Object.assign({ id: Date.now() }, t)); mtSave(l); route(); });
  chrome({ title: T.talismans, top: true, tabs, tab: 'mine', base: '#/talismans', active: 'talismans', fab: { icon: 'add', run: add } });
  const l = mtLoad();
  if (!l.length) return render(`<div class="empty">${T.myTalEmpty}</div>`);
  let h = `<div class="note">${T.myTalNote}</div><div class="list asb">${ctableRow()}`;
  if (window.Charms3U) { const ok = window.Charms3U.tablesFor(l); h += `<div class="li dense"><span class="ic">${svg('info')}</span><div class="tx"><div class="nm">${esc(T.ctFit)}</div><div class="sub">${ok.length ? ok.map(i => ctLabel(String(i))).join(', ') : esc(T.ctNone)}</div></div></div>`; }
  h += l.map((m, i) => {
    const o = talOrigins(m);
    const from = o.length ? o.map(([it, c]) => `${esc(DB.items[it] ? N(DB.items[it].n) : it)} ${talPct(c)}`).join(' · ') : `<span style="color:var(--accent)">⚠ ${T.notObtainable}</span>`;
    return `<div class="li">${eqIcon('talisman', 5)}<div class="tx"><div class="nm">${talText(m)}</div><div class="sub"><span class="slots">${slotsTxt(m.slots)}</span></div><div class="sub">${from}</div></div>`
      + `<button class="xbtn" data-ed="${i}" aria-label="${esc(T.editTalisman)}">${svg('edit')}</button><button class="xbtn" data-del="${i}" aria-label="${esc(T.del)}">${svg('close')}</button></div>`;
  }).join('') + '</div>';
  render(h);
  wireCtable();
  V.querySelectorAll('[data-ed]').forEach(b => b.onclick = () => { const i = +b.dataset.ed; talDialog(T.editTalisman, l[i], t => { Object.assign(l[i], t); mtSave(l); route(); }); });
  V.querySelectorAll('[data-del]').forEach(b => b.onclick = () => { const i = +b.dataset.del; dialog(T.del + '?', talText(l[i]), [[T.cancel, () => {}], ['OK', () => { l.splice(i, 1); mtSave(l); route(); }]]); });
}
function viewTalismans(tab, tree) {
  if (!CH) return notFound();
  const items = Object.keys(CH.charms);
  const tabs = [...items.map(i => [i, DB.items[i] ? N(DB.items[i].n) : i]), ...(Object.keys(CH.shards).length ? [['shards', T.shards]] : []), ['mine', T.myTalismans]];
  if (!tabs.some(t => t[0] === tab)) tab = items[0];
  if (tab === 'mine') return viewMyTalismans(tabs);
  if (tree != null && tab !== 'shards') return viewTalismanSkill(tab, +tree);
  chrome({ title: T.talismans, top: true, tabs, tab, base: '#/talismans', active: 'talismans' });
  let h = `<div class="note">${T.charmNote}</div><div class="list asb">${ctableRow()}</div>`;
  if (tab === 'shards') {
    for (const [item, l] of Object.entries(CH.shards)) {
      h += secH(DB.items[item] ? N(DB.items[item].n) : item) + '<div class="list">' + l.map(([k, id, w, c]) => {
        const wp = WEP[`${k}:${id}`];
        return wp ? row({ h: href('weapon', wp.id), icon: wIcon(wp), nm: esc(N(wp.n)), sub: esc(kindName(k)), val: talPct(c), cls: 'dense' }) : '';
      }).join('') + '</div>';
    }
    return render(h);
  }
  const l = CH.charms[tab];
  const bySlots = [0, 1, 2, 3].map(s => l.filter(r => r[1] === s).reduce((a, r) => a + r[6], 0));
  h += '<div class="props">' + prop(T.outcomes, fmt(l.length)) + bySlots.map((c, s) => c ? `<div class="prop"><div class="k">${esc(T.slots)} ${slotsTxt(s)}</div><div class="v">${talPct(c)}</div></div>` : '').join('') + '</div>';
  const best = {};
  for (const r of l) for (const [t, p] of [[r[2], r[3]], [r[4], r[5]]]) if (t && p > 0) best[t] = Math.max(best[t] || 0, p);
  const trees = Object.keys(best).map(Number).sort((a, b) => DB.skills[lang][a].localeCompare(DB.skills[lang][b], lang));
  h += secH(T.skills, trees.length) + '<div class="list">' + trees.map(t => row({ h: href('talismans', tab, t), nm: esc(DB.skills[lang][t]), val: '+' + best[t], cls: 'dense' })).join('') + '</div>';
  render(h); wireCtable();
}
function viewTalismanSkill(item, t) {
  const l = CH.charms[item].filter(r => (r[2] === t && r[3] > 0) || (r[4] === t && r[5] > 0));
  const pts = r => r[2] === t ? r[3] : r[5];
  l.sort((a, b) => pts(b) - pts(a) || b[1] - a[1] || b[6] - a[6]);
  chrome({ title: `${DB.skills[lang][t]} · ${DB.items[item] ? N(DB.items[item].n) : item}`, active: 'talismans' });
  const total = l.reduce((a, r) => a + r[6], 0);
  render(`<div class="note">${T.charmNote}</div><div class="props">${prop(T.outcomes, fmt(l.length))}${prop(T.anySkill, talPct(total))}</div><div class="list">`
    + l.slice(0, 300).map(r => row({ icon: eqIcon('talisman', r[0]), nm: esc(talName(r[0])) + ` <span class="slots">${slotsTxt(r[1])}</span>`, sub: talSkills(r), val: talPct(r[6]), cls: 'dense' })).join('') + '</div>');
}

// ----- Decor Center (village research, from MHTri-furnishings)
function viewDecor(tab) {
  const D = DB.decor; if (!D) return notFound();
  const tabs = D.genres.map((g, i) => [String(i), N(g)]).concat([['offers', T.offers]]);
  if (!tabs.some(t => t[0] === tab)) tab = '0';
  chrome({ title: T.decor, top: true, tabs, tab, base: '#/decor', active: 'decor' });
  if (tab === 'offers') {
    const [lo, hi] = D.delta;
    return render(`<div class="note">${T.offersNote.replace('%b', D.bonus)}</div><div class="list">` + D.goods.map(g => row({
      icon: itemIcon(g.items[0][0]), nm: g.items.map(([id, n]) => `${iName(id)} <small class="cnt">×${n}</small>`).join(' + '),
      sub: `${T.points.charAt(0).toUpperCase() + T.points.slice(1)} ${g.pts + lo} – ${g.pts + hi}`, val: g.pts, cls: 'dense' })).join('') + '</div>');
  }
  render(`<div class="note">${T.decorNote}</div><div class="list">` + D.furn[+tab].map(id => row({ h: href('item', id), icon: itemIcon(id), nm: iName(id), sub: '100 ' + T.points })).join('') + '</div>');
}

// ----- fishing fleet (village voyages)
// ----- shops by progress (tools/disc/shops.js)
const SH = DB.shops;
const shopNpc = npc => SH && SH.shops && SH.shops.find(x => x.npc === npc);
const evTxt = c => DB.shops && DB.shops.ev && DB.shops.ev.includes(c) ? ' ' + T.condEvent : '';
function condText(c) {
  if (DB.shops && DB.shops.village) { // MH3U: story phase -> key quests (tools/shops.py)
    const k = (DB.shops.conds[c] || []).filter(q => QST[q]);
    return !c || c === 49 ? T.condStart : k.length ? `${T.condAfter}: ${k.map(q => N(QST[q].n)).join(', ')}${evTxt(c)}` : `${T.storyPhase} ${c}`;
  }
  if (!SH) return '';
  const o = SH.conds[c];
  if (!c || !o) return T.condStart;
  if (c === 28) return T.condCityStart;
  if (o.city) return T.condCityEarly;
  const qn = ids => ids.map(id => QST[id] ? N(QST[id].n) : '#' + id).join(' + ');
  let t;
  if (o.q) t = o.any ? T.condAnyOf(o.any, o.q.map(id => QST[id] ? N(QST[id].n) : '#' + id).join(', ')) : `${T.condAfter}: ${qn(o.q)}`;
  else { // a story scene: name the last quest condition before it
    let p = c - 1; while (p > 0 && !(SH.conds[p] && SH.conds[p].q)) p--;
    t = p > 0 ? `${T.condStory} (${T.condAfter.toLowerCase()} ${qn(SH.conds[p].q)})` : T.condStoryEarly(c);
  }
  if (o.q && o.story) t += ` + ${T.condStory.toLowerCase()}`;
  if (o.hr) t += ` · HR ${o.hr}`;
  return t;
}
const condRank = c => { const o = SH && SH.conds[c]; if (!o || !o.q) return ''; const q = QST[o.q[o.q.length - 1]]; return q ? `${qRank(q)} ${stars(q.star)}` : ''; };
// rows grouped by condition, in the order the conditions unlock
function condGroups(rows, rowHtml) {
  const by = new Map();
  for (const r of rows) { const c = r.c; if (!by.has(c)) by.set(c, []); by.get(c).push(r); }
  return [...by.keys()].sort((a, b) => a - b).map(c => secH(condText(c), condRank(c)) + '<div class="list">' + by.get(c).map(rowHtml).join('') + '</div>').join('');
}
const shopItemRow = r => row({ h: href('item', r.id), icon: itemIcon(r.id), nm: iName(r.id), val: DB.items[r.id] && DB.items[r.id].buy ? fmt(DB.items[r.id].buy) + 'z' : '', cls: 'dense' });
const eqRow = r => { const x = r.w ? WEP[r.id] : ARM[r.id]; if (!x) return '';
  return row({ h: href(r.w ? 'weapon' : 'armor-piece', r.id), icon: r.w ? wIcon(x) : eqIcon(x.k, x.rar), nm: esc(N(x.n)), sub: esc(r.w ? kindName(x.k) : N(DB.terms[x.k])), cls: 'dense' }); };
function eqShopRows(online) {
  const out = [];
  for (const [k, rows] of Object.entries(SH.eqw)) for (const [id, off, on] of rows) out.push({ id: `${k}:${id}`, w: 1, c: online ? on : off });
  for (const [k, rows] of Object.entries(SH.eqa)) for (const [id, off, on] of rows) out.push({ id: `${k}:${id}`, c: online ? on : off });
  return out;
}
function viewShops3u(tab) {
  const S = DB.shops, tabs = [['village', T.shopVillage], ['city', T.city], ...(S.rot ? [['rot', S.rot.npc ? N(S.rot.npc) : T.shopRot]] : []), ...(S.commodities ? [['argosy', T.argosyCom]] : [])];
  if (!tabs.some(t => t[0] === tab)) tab = 'village';
  chrome({ title: T.shops, top: true, tabs, tab, base: '#/shops', active: 'shops' });
  if (tab === 'rot') {
    const R = S.rot, seg = (cuts, flag) => cuts.map(([a, b, L]) => secH(`${flag ? T.rotFlag : T.rotNoFlag} · ${a}–${b - 1}`, R.lists[L - 2].length)
      + '<div class="list">' + R.lists[L - 2].map(it => row({ h: href('item', it), icon: itemIcon(it), nm: iName(it), val: DB.items[it] && DB.items[it].buy ? fmt(DB.items[it].buy) + 'z' : '', cls: 'dense' })).join('') + '</div>').join('');
    return render(`<div class="note">${T.rotNote.replace('%p', esc(R.flagPhase != null ? condText(R.flagPhase) : ''))}</div>` + seg(R.cuts, false) + seg(R.cutsFlag, true));
  }
  const list = tab === 'village' ? S.village : tab === 'argosy' ? S.commodities.map(([it, v, c]) => [it, c]) : S.port, groups = new Map();
  const comVal = tab === 'argosy' ? Object.fromEntries(S.commodities.map(([it, v]) => [it, v])) : null;
  for (const [it, c] of list) { if (!groups.has(c)) groups.set(c, []); groups.get(c).push(it); }
  let h = `<div class="note">${T.shops3uNote}</div>`;
  for (const [c, its] of [...groups].sort((a, b) => a[0] - b[0])) {
    const keys = (S.conds[c] || []).filter(k => QST[k]);
    h += secH(c === 0 || c === 49 ? T.condStart : keys.length ? `${T.condAfter}: ${keys.map(k => N(QST[k].n)).join(', ')}${evTxt(c)}` : `${T.storyPhase} ${c}`, its.length)
      + '<div class="list">' + its.map(it => row({ h: href('item', it), icon: itemIcon(it), nm: iName(it), val: comVal ? fmt(comVal[it]) + `<small>${T.resUnit}</small>` : DB.items[it] && DB.items[it].buy ? fmt(DB.items[it].buy) + 'z' : '', cls: 'dense' })).join('') + '</div>';
  }
  render((tab === 'argosy' ? `<div class="note">${T.argosyComNote}</div>` : '') + h);
}
function viewShops(tab) {
  if (DB.shops && DB.shops.village) return viewShops3u(tab);
  if (!SH) return notFound();
  const tabs = [['village', T.shopVillage], ['city', T.shopCity], ['hunt', T.shopHunt]];
  if (!tabs.some(t => t[0] === tab)) tab = 'village';
  chrome({ title: T.shops, top: true, tabs, tab, base: '#/shops', active: 'shops' });
  if (tab === 'hunt') {
    const H = SH.huntPay, mn = id => MON[id] ? N(MON[id].n) : '#' + id, mi = id => MON[id] && MON[id].icon ? `<img class="ic" src="${MON[id].icon}" alt="">` : '';
    return render(`<div class="note">${T.huntNote}</div>` + secH(T.large) + '<div class="list">'
      + H.large.map(([id, a, b]) => row({ h: href('monster', id, 'moga'), icon: mi(id), nm: esc(mn(id)), sub: `${T.hunted} ${fmt(a)} · ${T.captured} ${fmt(b)}`, val: fmt(b) + `<small>${T.resUnit}</small>` })).join('') + '</div>'
      + secH(T.small) + '<div class="list">' + H.small.map(([id, z, c]) => row({ h: href('monster', id, 'moga'), icon: mi(id), nm: esc(mn(id)), sub: c ? esc(condText(c)) : '', val: `${fmt(z)}<small>${T.resUnit} ${T.perKill}</small>`, cls: 'dense' })).join('') + '</div>');
  }
  const shopBlock = (sh, online) => secH(N(sh.n), String(sh.items.length + (sh.net ? sh.net.length : 0))) + condGroups(sh.items.map(([id, c]) => ({ id, c })), shopItemRow)
    + (sh.net && sh.net.length ? secH(`${N(sh.n)} · ${T.onlineExtra}`) + '<div class="list">' + sh.net.map(([id]) => shopItemRow({ id })).join('') + '</div>' : '');
  let h = `<div class="note">${T.shopsNote}</div>`;
  if (tab === 'village') h += shopBlock(shopNpc(5)) + secH(N(SH.npcNames.outfitter)) + condGroups(eqShopRows(false), eqRow);
  else h += [50, 39, 41].map(n => shopBlock(shopNpc(n))).join('') + secH(N(SH.npcNames.armory)) + condGroups(eqShopRows(true), eqRow);
  render(h);
}
// ----- Moga Woods drops and the Argosy (tools/disc/argosy.js)
const AR = DB.argosy;
const MW_ALIAS = { 37: 36, 38: 36, 39: 36 }; // the four Bnahabra colours share one table and one page
const mwDrop = em => AR && AR.drops && AR.drops.find(d => d.em === em);
const mogaOf = em => DB.moga && (DB.moga.large.find(e => e.em === em) || DB.moga.small.find(e => e.em === em));
const mwPay = em => DB.moga ? mogaOf(em) : SH && SH.huntPay && (SH.huntPay.large.find(r => r[0] === em) || SH.huntPay.small.find(r => r[0] === em));
const mwHow = (large, k) => large ? (k ? `${T.mwCaptured} · ${T.rolls(4)}` : `${T.mwHunted} · ${T.rolls(2)}`) : (k ? `${T.mwVariant} · ${T.rolls(1)}` : `${T.mwKilled} · ${T.rolls(1)}`);
function mwBlock(m) {
  if (DB.moga) {
    const e = mogaOf(m.id), r = (nm, v) => row({ h: '#/moga/' + (e.pt != null ? 'small' : 'large'), icon: gi('item'), nm: esc(nm), val: fmt(v) + `<small>${T.resUnit}</small>`, cls: 'dense' });
    return `<div class="note">${T.mogaNote}</div>` + secH(T.mwPay) + '<div class="list">' + (e.pt != null ? r(T.perKill, e.pt) : r(T.hunted, e.lo) + r(T.captured, e.hi)) + '</div>'
      + `<div class="desc">${esc(N(e.d))}</div>`;
  }
  const d = mwDrop(m.id), p = mwPay(m.id);
  let h = `<div class="note">${T.mwNote}</div>`;
  if (p) h += secH(T.mwPay) + '<div class="list">' + (d && d.large
    ? row({ h: '#/shops/hunt', icon: gi('item'), nm: esc(T.hunted), val: fmt(p[1]) + `<small>${T.resUnit}</small>`, cls: 'dense' }) + row({ h: '#/shops/hunt', icon: gi('item'), nm: esc(T.captured), val: fmt(p[2]) + `<small>${T.resUnit}</small>`, cls: 'dense' })
    : row({ h: '#/shops/hunt', icon: gi('item'), nm: esc(T.perKill), sub: p[2] ? esc(condText(p[2])) : '', val: fmt(p[1]) + `<small>${T.resUnit}</small>`, cls: 'dense' })) + '</div>';
  if (d) for (const [k, list] of [[0, d.row], [1, d.alt || []]]) if (list.length)
    h += secH(mwHow(d.large, k)) + '<div class="list">' + list.map(([it, ch]) => row({ h: href('item', it), icon: itemIcon(it), nm: iName(it), val: ch + '%', cls: 'dense' })).join('') + '</div>';
  return h;
}
function mwBlockFor(it) {
  if (!it.mw || !AR) return '';
  const seen = new Set(), rows = [];
  for (const [em0, k, ch] of it.mw) { const em = MW_ALIAS[em0] || em0, key = em + ':' + k; if (seen.has(key) || !MON[em]) continue; seen.add(key); rows.push([em, k, ch]); }
  rows.sort((a, b) => b[2] - a[2]);
  return secH(T.mw, rows.length) + '<div class="list">' + rows.map(([em, k, ch]) => { const d = mwDrop(em);
    return row({ h: href('monster', em, 'moga'), icon: monIcon(MON[em]), nm: esc(N(MON[em].n)), sub: esc(mwHow(d && d.large, k)), val: ch + '%' }); }).join('') + '</div>';
}
const argPrice = (k, p) => fmt(p) + '<small>pt</small>';
function argosyBlockFor(it) {
  if (!AR || !(it.arg || it.argpay || it.argrare)) return '';
  let h = secH(T.argosy);
  if (it.arg) h += '<div class="list">' + it.arg.map(([land, k, price, c, n]) => row({ h: '#/argosy/' + (k ? 'rare' : 'trade'), icon: gi('fleet'),
    nm: `${esc(N(AR.trades[k]))} · ${esc(N(AR.lands[land].n))}` + (n > 1 ? ` <small class="cnt">×${n}</small>` : ''), sub: esc(condText(c)), val: argPrice(k, price), cls: 'dense' })).join('') + '</div>';
  if (it.argpay || it.argrare) h += '<div class="props">' + (it.argpay ? prop(T.argPayTrade, it.argpay[0] + (it.argpay[1] ? ` <small>(${T.argWantable})</small>` : '')) : '') + (it.argrare ? prop(T.argPayRare, it.argrare) : '') + '</div>';
  return h;
}
function viewArgosy(tab) {
  if (!AR) return notFound();
  const tabs = [['trade', N(AR.trades[0])], ['rare', N(AR.trades[1])], ['unlocks', T.argUnlocks], ['goods', T.argGoods]];
  if (!tabs.some(t => t[0] === tab)) tab = 'trade';
  chrome({ title: T.argosy, top: true, tabs, tab, base: '#/argosy', active: 'argosy' });
  const aids = AR.aids.map(([id, d]) => `${iName(id)} −${d} ${d > 1 ? T.days : T.days.replace(/s$/, '')}`).join(', ');
  if (tab === 'goods') return render(`<div class="note">${T.argGoodsNote}</div>`
    + secH(`${T.argGoods} · ${N(AR.trades[0])}`) + '<div class="list">' + AR.payTrade.map(([id, v, w]) => row({ h: href('item', id), icon: itemIcon(id), nm: iName(id), sub: w ? esc(T.argWantable) : '', val: v + '<small>pt</small>', cls: 'dense' })).join('') + '</div>'
    + secH(`${T.argGoods} · ${N(AR.trades[1])}`) + '<div class="list">' + AR.payRare.map(([id, v]) => row({ h: href('item', id), icon: itemIcon(id), nm: iName(id), val: argPrice(1, v), cls: 'dense' })).join('') + '</div>');
  if (tab === 'unlocks') { // the "once" rows of the Rare Trade lists, by land
    let u = `<div class="note">${T.argUnlocksNote}</div>`;
    AR.lands.forEach((land, i) => {
      const L = AR.rare[i].filter(r => !Array.isArray(r)); if (!L.length) return;
      u += secH(N(land.n), L.length) + '<div class="list">' + L.map(r => { const x = AR.unlocks[r.u], need = r.need != null && AR.unlocks[r.need];
        return row({ icon: unlockIcon(), nm: esc(N(x.n)), sub: [esc(N(x.d).replace(/\n/g, ' ').replace(/- /g, '')), need ? `${T.argNeeds} ${esc(N(need.n))}` : '', esc(condText(r.c))].filter(Boolean).join(' · '), val: argPrice(1, r.price) }); }).join('') + '</div>';
    });
    return render(u);
  }
  const k = tab === 'rare' ? 1 : 0;
  let h = `<div class="note">${T.argNote.replace('%a', aids)}</div><div class="note">${k ? T.argRareNote.replace('%u', T.argUnlock) : T.argTradeNote}</div>`;
  AR.lands.forEach((land, i) => {
    h += secH(N(land.n), condText(land.c)) + `<div class="desc">${esc(N(land.d).replace(/\n/g, ' '))}</div><div class="list">`;
    for (const r of (k ? AR.rare : AR.trade)[i]) {
      const sub = c => c !== land.c ? esc(condText(c)) : '';
      if (Array.isArray(r)) { const [id, a, b, c] = r, n = k ? a : 1, price = k ? b : a, cond = k ? c : b;
        h += row({ h: href('item', id), icon: itemIcon(id), nm: iName(id) + (n > 1 ? ` <small class="cnt">×${n}</small>` : ''), sub: sub(cond), val: argPrice(k, price), cls: 'dense' }); }
      else { const u = AR.unlocks[r.u], need = r.need != null && AR.unlocks[r.need];
        h += row({ icon: unlockIcon(), nm: `${esc(N(u.n))} <span class="badge">${esc(T.argUnlock)}</span>`,
          sub: [esc(N(u.d).replace(/\n/g, ' ').replace(/- /g, '')), need ? `${T.argNeeds} ${esc(N(need.n))}` : '', sub(r.c)].filter(Boolean).join(' · '), val: argPrice(1, r.price) }); }
    }
    h += '</div>';
  });
  render(h);
}
function shopBlockFor(list) { // [[npc, cond, online]] for an item; [off, on] for equipment
  return secH(T.shopSold) + '<div class="list">' + list.map(([n, c, o]) => row({ h: '#/shops/' + (n === 5 ? 'village' : 'city'), icon: gi('item'), nm: esc(N(typeof n === 'string' ? SH.npcNames[n] : shopNpc(n).n)) + (o ? ` <small>(${T.online})</small>` : ''), sub: esc(condText(c)), cls: 'dense' })).join('') + '</div>';
}
function viewFleet(tab) {
  const F = DB.fleet; if (!F) return notFound();
  const tabs = [['fish', T.fleetFish], ['treasure', T.fleetTreasure], ['hunt', T.fleetHunt], ...(F.forecasts ? [['forecast', T.fleetForecast]] : [])];
  if (!tabs.some(t => t[0] === tab)) tab = 'fish';
  chrome({ title: T.fleet, top: true, tabs, tab, base: '#/fleet', active: 'fleet' });
  const nm = t => t.replace(/%\{(v?)(\d+)\}/g, (m, v, n) => { const x = v ? F.voyages.find(y => y.id === +n) : null; return v ? esc(x ? N(x.n) : '?') : iName(+n); });
  if (tab === 'forecast') { // forecast g of lb_farm_day_pass, sorted by its chance with a full fleet
    const body = F.forecasts.map((f, g) => [f, g]).sort((a, b) => b[0].w[1] - a[0].w[1] || a[1] - b[1]).map(([f, g]) =>
      `<tr><td>${esc(N(f.t).replace('%s', T.fcRegion))}</td><td class="ef">${nm(esc(T.fcEffect[g]))}</td><td>${f.w[1]}%</td><td>${f.w[0]}%</td></tr>`).join('');
    return render(`<div class="note">${T.fcNote}</div><div class="tbl"><table class="dmg fc"><thead><tr><th>${T.fcSaid}</th><th class="ef">${T.fcEffectH}</th><th>${T.fcBoats3}</th><th>${T.fcBoats12}</th></tr></thead><tbody>${body}</tbody></table></div>`);
  }
  const aids = F.aids.filter(i => DB.items[i]).map(i => iName(i)).join(', ');
  render(`<div class="note">${nm(T.fleetNote.replace('%a', aids))}</div>` + F.voyages.filter(v => v.kind === tab).map(v =>
    `<div id="voyage-${v.id}">` + secH(N(v.n), `${v.days} ${T.days} · ${fmt(v.cost)} ${T.resources}`) + `<div class="desc">${esc(N(v.d))}</div><div class="list">` + lotRows(v.lot) + '</div>' + (v.lot2 ? `<div class="sec mini">${esc(T.fleetLater + (F.laterPhase != null ? ' · ' + condText(F.laterPhase) : ''))}</div><div class="list">` + lotRows(v.lot2) + '</div>' : '') + '</div>').join(''));
}
// ----- Cha-Cha and Kayamba, the Shakalaka companions (tools/chacha.py; masks drawn by tools/maskicons.py)
function viewChacha(tab, sub) {
  const C = DB.chacha; if (!C) return notFound();
  if (tab === 'mask' && /^\d+$/.test(sub || '')) return viewChachaMask(+sub);
  const tabs = [['info', T.ccInfo], ['masks', T.ccMasks], ['abilities', T.ccAbilities], ['dances', T.ccDances], ['kayamba', T.ccKayamba]];
  if (!tabs.some(t => t[0] === tab)) tab = 'info';
  chrome({ title: T.chacha, top: true, tabs, tab, base: '#/chacha', active: 'chacha' });
  const monName = id => MON[id] ? N(MON[id].n) : '#' + id;
  const tbl = (head, rows) => `<div class="tbl"><table class="dmg cc"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>`
    + rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('') + '</tbody></table></div>';
  const help = k => C.help[k].map(t => `<div class="desc">${esc(N(t).replace(/\s*\n\s*/g, ' '))}</div>`).join('');
  if (tab === 'masks') return render(`<div class="note">${T.ccMasksNote}</div>` + '<div class="list">' + C.masks.map(m => row({
    h: '#/chacha/mask/' + m.id, icon: ccIcon(m), nm: esc(N(m.n)), sub: esc([ccUnlockShort(m), m.only === 'c' ? T.ccOnlyCs : m.only === 'k' ? T.ccOnlyKs : ''].filter(Boolean).join(' · ')), large: true })).join('') + '</div>'
    + secH(T.ccMastery) + `<div class="note">${T.ccMasteryNote}</div>` + tbl([T.ccMasteryLv, T.ccMasteryPts], C.mastery.map((p, i) => [i + 1, fmt(p)])));
  if (tab === 'abilities') {
    const learn = s => s.learn.length ? s.learn.map(([k, a]) => k === 'start' ? esc(T.ccStartQ) : k === 'lv' ? `${T.ccLevel} ${a}`
      : k === 'mon' ? `<a href="${href('monster', a)}">${esc(T.ccSlay(monName(a)))}</a>`
      : k === 'kayamba' ? `<a href="#/chacha/kayamba">${esc(T.ccKayLearn)}</a>` : k === 'cut' ? esc(T.ccCut)
      : `<a href="#/argosy/unlocks">${esc(argUnlockName(a))}</a> (${esc(T.argosy)}: ${esc(argUnlockWhere(a))})`).join(' · ') : esc(T.ccNoLearn);
    return render(`<div class="note">${T.ccAbilNote}</div>` + secH(T.ccAbilities, C.sigils.length) + '<div class="list">' + C.sigils.map(s => `<div class="li cc-ab" id="cc-${s.id}"><div class="tx"><div class="nm">${esc(N(s.n))}</div>`
      + `<div class="sub cc-desc">${esc(N(s.d))}</div>${s.fx ? `<div class="sub cc-fx">${T.ccFx}: ${esc(T.ccFxT[s.fx[0]](...s.fx.slice(1)))}</div>` : ''}<div class="sub cc-learn">${T.ccLearn}: ${learn(s)}</div></div></div>`).join('') + '</div>');
  }
  if (tab === 'dances') {
    const dn = i => esc(N(C.dances[i])), en = e => esc(N(C.effects[e].n)), rk = e => N(DB.chacha.rankNames ? DB.chacha.rankNames[C.effects[e].rank] : '') || ['Low', 'Med', 'High'][C.effects[e].rank];
    const arg = i => (C.argDances.find(d => d[0] === i) || [])[1];
    const how = i => arg(i) != null ? `${esc(T.argosy)} · ${esc(argUnlockWhere(arg(i)))}` : esc(T.ccDanceHow[i] || '');
    const cell = e => `${en(e)}<small>${esc(rk(e))}</small>`;
    return render(`<div class="note">${T.ccDanceNote}</div>` + '<div class="list">' + C.dances.map((d, i) => row({ h: arg(i) != null ? '#/argosy/unlocks' : '', icon: ccHead('chacha'), nm: dn(i), sub: how(i), cls: 'dense' })).join('') + '</div>'
      + secH(T.ccCombos) + `<div class="note">${T.ccCombosNote}</div>`
      + `<div class="tbl"><table class="dmg cc cc-mx"><thead><tr><th class="ef">${T.ccFirst} \\ ${T.ccSecond}</th>${C.dances.map((d, i) => `<th>${dn(i)}</th>`).join('')}</tr></thead><tbody>`
      + C.dances.map((d, a) => `<tr><td class="ef">${dn(a)}</td>${C.dances.map((e, b) => `<td>${cell(C.combo[a * 5 + b])}</td>`).join('')}</tr>`).join('') + '</tbody></table></div>'
      + secH(T.ccEffects, C.effects.length) + '<div class="list">' + C.effects.map((e, i) => row({ nm: en(i), sub: `${esc(T.ccRank)}: ${esc(rk(i))}`, val: `${e.cost}<small>${esc(T.ccToll)}</small>`, cls: 'dense' })).join('') + '</div>');
  }
  if (tab === 'kayamba') {
    const pin = C.masks.find(m => m.id === C.kayamba.mask), ult = C.masks.find(m => m.id === 15), unf = C.masks.find(m => m.id === 21);
    return render(`<div class="note">${T.ccKayNote}</div>`
      + secH(T.ccHowJoin) + `<div class="note">${esc(T.ccJoinK(condText(C.kayamba.phase)))}</div>`
      + secH(T.ccKayStart) + '<div class="list">' + row({ h: '#/chacha/mask/' + pin.id, icon: ccIcon(pin), nm: esc(N(pin.n)), sub: esc(N(pin.d)), large: true }) + '</div>'
      + secH(T.ccKayBB) + `<div class="note">${T.ccKayBBNote}</div>`
      + secH(T.ccKayStory) + '<div class="list">' + [unf, ult].map(m => row({ h: '#/chacha/mask/' + m.id, icon: ccIcon(m), nm: esc(N(m.n)), sub: esc(N(m.d)), large: true })).join('') + '</div>'
      + `<div class="note">${esc(T.ccUnfortunate(36, condText(36)))}</div><div class="note">${esc(T.ccUnfortunate(38, condText(38)))}</div><div class="note">${esc(T.ccUltimate(condText(44)))}</div>`
      + secH(T.ccChum) + `<div class="note">${T.ccChumNote}</div>` + ccChumTbl() + help(4)
      + secH(T.ccGame) + help(3));
  }
  // overview: how they join, grow and eat
  const lv = C.levels.map((r, i) => [i + 1, fmt(r[0]), r[1], r[2], r[3] ? `<a href="#/chacha/abilities">${esc(N(C.sigils[r[3] - 1].n))}</a>` : '']);
  const exp = C.expW.map((w, id) => [id, w]).filter(([id, w]) => id && w && MON[id]).sort((a, b) => b[1] - a[1]);
  const val = v => v === 'full' ? T.ccFull : v ? '+' + v : '—';
  render(`<div class="note">${T.ccNote}</div>`
    + secH(T.ccHowJoin) + '<div class="list">' + (QST[2301] ? row({ h: href('quest', 2301), icon: gi('quest'), nm: esc(N(QST[2301].n)), sub: esc(T.ccJoin), cls: 'dense' }) : '')
    + row({ h: '#/chacha/kayamba', icon: ccHead('kayamba'), nm: esc(T.ccKayamba), sub: esc(T.ccJoinK(condText(C.kayamba.phase))), cls: 'dense' }) + '</div>'
    + secH(T.ccGame) + help(0) + help(1) + help(2)
    + secH(T.ccGrow) + `<div class="note">${T.ccGrowNote}</div>`
    + secH(T.ccLevels) + tbl([T.ccLevel, T.ccExp, T.ccAtk, T.ccDef, T.ccLearns], lv)
    + secH(T.ccValor) + `<div class="note">${T.ccValorNote}</div>` + tbl([T.ccValorLv, T.ccValor, T.ccStamina], C.valor.map((r, i) => [i + 1, fmt(r[0]), r[1]]))
    + secH(T.ccValorTime) + tbl([T.ccMinutes, T.ccValorGain], C.valorTime.map(([m, v], i) => [i + 1 < C.valorTime.length ? `${m}–${C.valorTime[i + 1][0] - 1}` : `${m}+`, '+' + v]))
    + secH(T.ccExpMon) + `<div class="note">${T.ccExpNote}</div>` + '<div class="list">' + exp.map(([id, w]) => row({ h: href('monster', id), icon: monIcon(MON[id]), nm: esc(monName(id)), val: fmt(w) + `<small>${T.ccExp}</small>`, cls: 'dense' })).join('') + '</div>'
    + secH(T.ccFeed) + `<div class="note">${T.ccFeedNote}</div>`
    + tbl(['', T.ccMaxHp, T.ccHp, T.ccMaxSta, T.ccStamina, T.ccExp, T.ccValor], C.feed.map(([it, ...v]) => [`<a href="${href('item', it)}">${iName(it)}</a>`, ...v.map(val)]))
    + `<div class="note">${esc(T.ccBadMeat(C.badMeat.map(id => N(DB.items[id].n)).join(', ')))}</div>`
    + secH(T.ccChum) + `<div class="note">${T.ccChumNote}</div>` + ccChumTbl());
}
function ccChumTbl() {
  const H = DB.chacha.chum;
  return `<div class="tbl"><table class="dmg cc"><thead><tr><th>${T.ccChumLv}</th><th>${T.ccChumPts}</th><th>${T.ccChumJoin}</th><th>${T.ccChumBonus}</th>${H.fight ? `<th>${T.ccChumFight}</th>` : ''}</tr></thead><tbody>`
    + H.need.map((p, l) => `<tr><td>${l}</td><td>${fmt(p)}+</td><td>${H.join[l] ? H.join[l] + '%' : '—'}</td><td>${l === H.need.length - 1 ? esc(T.ccChumBonusV(H.bonus)) : '—'}</td>${H.fight ? `<td>${H.fight[l] ? H.fight[l] + '%' : '—'}</td>` : ''}</tr>`).join('') + '</tbody></table></div>';
}
// the companions' heads from the village menus (tools/menuicons.py companion_heads)
const ccHead = (who, c = 'ic') => MI[who + 'Head'] ? `<img class="${c} px" src="${MI[who + 'Head']}" alt="">` : gi('kitchen', c);
const ccIcon = (m, c = 'ic') => m && m.pic ? `<img class="${c}" src="${m.pic}" alt="">` : gi('kitchen', c);
const argRow = f => { const A = DB.argosy; if (!A) return null; for (let land = 0; land < A.rare.length; land++) { const r = A.rare[land].find(x => !Array.isArray(x) && x.u === f); if (r) return { land, r }; } return null; };
const argUnlockName = f => DB.argosy && DB.argosy.unlocks[f] ? N(DB.argosy.unlocks[f].n) : '#' + f;
function argUnlockWhere(f) { const x = argRow(f); return x ? [N(DB.argosy.lands[x.land].n), `${x.r.price} pt`, condText(x.r.c)].filter(Boolean).join(' · ') : ''; }
function ccUnlockShort(m) {
  const [k, a, b] = m.unlock, C = DB.chacha;
  if (k === 'start') return T.ccStart;
  if (k === 'req' || k === 'ancient') return `${T.ccReqShort} · ${condText(C.requests[a].c)}`;
  if (k === 'arg') return `${T.ccArgShort} · ${argUnlockWhere(a)}`;
  if (k === 'kayamba') return T.ccKayamba;
  if (k === 'dlc') return 'DLC';
  if (k === 'talk') return `${T.ccReqShort} · ${condText(C.requests[b[0][1]].c)}`;
  if (k === 'ultimate' || k === 'unfortunate') return `${T.ccKayamba} · ${condText(a)}`;
  return T.ccKayamba + ' · ' + N(C.masks.find(x => x.id === 15).n);
}
// a progress flag in words: what the player does to raise it (tools/chacha.py explain())
function ccStep(e) {
  const C = DB.chacha, [k, a, b, c] = e;
  if (k === 'req') return T.ccReqDone(N(C.requests[a].n));
  if (k === 'phase') return `${T.ccPhaseOf(a)} (${condText(a)})`;
  if (k === 'quest') return T.ccQuestDone(QST[a] ? N(QST[a].n) : '#' + a);
  if (k === 'talk') { const w = [...b.map(ccStep), c != null ? `${T.ccPhaseOf(c)} (${condText(c)})` : ''].filter(Boolean); return T.ccTalk(T.ccNpc[a] || 'NPC ' + a) + (w.length ? ` ${T.ccOnce} ` + w.join(` ${T.ccAnd} `) : ''); }
  return T.ccUnknown(a);
}
function ccReqHtml(r) {
  const steps = r.needs.length ? `<div class="note">${T.ccStepsNote}</div><div class="list">` + r.needs.map(e => row({ icon: gi('quest'), nm: esc(ccStep(e)), cls: 'dense' })).join('') + '</div>' : '';
  return '<div class="list">' + row({ icon: gi('quest'), nm: esc(N(r.n)), sub: [N(r.giver), condText(r.c)].filter(Boolean).map(esc).join(' · '), cls: 'dense' })
    + `<div class="desc">${esc(N(r.d))}</div>`
    + (r.res ? row({ icon: gi('item'), nm: esc(T.resources), val: fmt(r.res), cls: 'dense' }) : '')
    + r.items.map(([it, n]) => row({ h: href('item', it), icon: itemIcon(it), nm: iName(it), val: '×' + n, cls: 'dense' })).join('') + '</div>' + steps;
}
function ccUnlock(m) {
  const [k, a, b] = m.unlock, C = DB.chacha;
  if (k === 'start') return `<div class="note">${T.ccStartMask}</div>`;
  if (k === 'req') return `<div class="note">${T.ccReq}</div>` + ccReqHtml(C.requests[a]);
  if (k === 'ancient') return `<div class="note">${esc(T.ccAncient(condText(b)))}</div>` + ccReqHtml(C.requests[a]);
  if (k === 'kayamba') return `<div class="note">${esc(T.ccKayMask(condText(a)))}</div>`;
  if (k === 'arg') return `<div class="note">${T.ccArgMask}</div><div class="list">` + row({ h: '#/argosy/unlocks', icon: unlockIcon(), nm: esc(argUnlockName(a)), sub: esc(argUnlockWhere(a)), cls: 'dense' }) + '</div>';
  if (k === 'ultimate') return `<div class="note">${esc(T.ccUltimate(condText(a)))}</div>`;
  if (k === 'unfortunate') return `<div class="note">${esc(T.ccUnfortunate(a, condText(a)))}</div>`;
  if (k === 'talk') return `<div class="note">${T.ccPot}</div>` + ccReqHtml(C.requests[b[0][1]]);
  if (k === 'dlc') return `<div class="note">${T.ccDlc}</div>` + (() => { const r = (DB.chacha.dlcReq || {})[m.id]; return r ? `<div class="desc">${esc(N(r))}</div>` : ''; })();
  return `<div class="note">${esc(T.ccUnknown(a))}</div>`;
}
function viewChachaMask(id) {
  const C = DB.chacha, m = C.masks.find(x => x.id === id); if (!m) return notFound();
  chrome({ title: N(m.n), back: true, active: 'chacha' });
  const sgn = v => v > 0 ? '+' + v : v < 0 ? '−' + (-v) : '0';
  let h = `<div class="titlebar">${ccIcon(m, 'ic cc-mask')}<div><div class="nm">${esc(N(m.n))}</div><div class="sub">${esc(ccUnlockShort(m))}</div></div></div>`
    + `<div class="desc">${esc(N(m.d))}</div><div class="note">${m.dlc ? '' : m.only === 'c' ? T.ccOnlyC : m.only === 'k' ? T.ccOnlyK : T.ccBoth}</div>` + secH(T.ccHowGet) + ccUnlock(m);
  if (m.mods) {
    const modRow = ([k, v]) => [T.ccMod[k], ...v.map(x => k === 2 ? sgn(Math.round(x * 5)) + '%' : k === 3 ? sgn(x) : sgn(x) + '%')];
    const rows = [[T.ccMasteryPts, ...C.mastery.map(fmt)], [T.ccSlots, ...m.slots], ...m.mods.map(modRow)];
    const S = m.special || {}, sec = v => v + ' s', min = v => (v / 60).toFixed(v % 60 ? 1 : 0) + ' min';
    if (S.lamp) rows.push([T.ccLampTime, ...S.lamp.map(sec)]);
    if (S.on) rows.push([T.ccOnTime, ...S.on.map(p => sec(p[0]))], [T.ccRest, ...S.on.map(p => sec(p[0] + p[1]))]);
    if (S.wait) rows.push([T.ccWaitUse, ...S.wait.map(sec)]);
    if (S.trapWait) rows.push([T.ccTrapWait, ...S.trapWait.map(min)]);
    if (S.grill) rows.push([iName(51), ...S.grill.map(g => g[0] + '%')], [iName(50), ...S.grill.map(g => g[1] + '%')], [iName(52), ...S.grill.map(g => g[2] + '%')], [T.ccGrillWait, ...S.grill.map(g => g[3] + ' min')]);
    if (S.pot) rows.push([T.ccPotStage, ...[0, 1, 2, 3, 4, 5].map(l => Math.min(l + 1, 4) + 2)]);
    h += `<div class="props">${prop(T.ccGather, m.gather + '%')}${prop(T.ccGain, '×' + m.gain)}${prop(T.ccStyle, m.style + '%')}${m.gauge ? prop(T.ccGauge, m.gauge) : ''}</div>`
      + `<div class="note">${T.ccStyleNote}${m.gauge ? ' ' + T.ccGaugeNote : ''}</div>`
      + secH(T.ccByMastery) + `<div class="tbl"><table class="dmg cc"><thead><tr><th class="ef">${T.ccMasteryLv}</th>${[1, 2, 3, 4, 5, 6].map(n => `<th>${n}</th>`).join('')}</tr></thead><tbody>`
      + rows.map(r => `<tr><td class="ef">${r[0]}</td>${r.slice(1).map(c => `<td>${c}</td>`).join('')}</tr>`).join('') + '</tbody></table></div>'
      + (S.on || S.wait || S.lamp || S.trapWait ? `<div class="note">${T.ccSpecialNote}</div>` : '');
    if (S.atkx) h += `<div class="note">${T.ccAtkX(S.atkx)}</div>`;
    if (S.pot) h += secH(T.ccPotChain) + `<div class="note">${T.ccPotNote}</div>` + secH(T.ccPotIn, S.pot[0].length) + '<div class="list">'
      + S.pot[0].map(it => row({ h: href('item', it), icon: itemIcon(it), nm: iName(it), cls: 'dense' })).join('') + '</div>'
      + S.pot.slice(1).map((l, k) => secH(T.ccPotStageN(k + 2)) + '<div class="list">' + [0, 1, 2, 3, 4].map(c => row({ icon: itemIcon(l[c * 2]),
        nm: [l[c * 2], l[c * 2 + 1]].map(it => `<a href="${href('item', it)}">${iName(it)}</a>`).join(' / '), sub: esc(T.ccPotCat(c + 1)), cls: 'dense' })).join('') + '</div>').join('');
  }
  render(h);
}
// ----- Felyne skills: the Canteen (tools/kitchen.py; tables of the cartridge, code addresses in its docstring)
function viewKitchen(tab) {
  const K = DB.kitchen; if (!K) return notFound();
  if (/^\d+$/.test(tab || '')) return viewKitchenSkill(+tab);
  const tabs = [['meals', T.ksMeals], ['skills', T.ksSkills], ['how', T.ksHow]];
  if (!tabs.some(t => t[0] === tab)) tab = 'meals';
  chrome({ title: T.kitchen, top: true, tabs, tab, base: '#/kitchen', active: 'kitchen' });
  const SK = Object.fromEntries(K.skills.map(s => [s.id, s])), cat = c => N(K.cats[c]), cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const pairName = m => `${cap(cat(m.a))} + ${cat(m.b)}`;
  const tok = t => typeof t === 'number' ? `<a href="#/kitchen/${t}">${esc(N(SK[t].n))}</a>` : `<span class="ks-daily">${esc(t[0] === 'd' ? T.ksDaily(+t[1]) : T.ksDrink(+t[1]))}</span>`;
  const boost = b => { const B = K.boosts[b]; if (!B || !b) return `<small>${esc(T.ksNoBoost)}</small>`; return esc(N(B.n)) + (B.v ? ` <small>+${B.v.join(' / ')}</small>` : ''); };
  if (tab === 'meals') {
    const body = K.meals.map(m => `<div class="kc-card"><div class="kc-h"><div class="nm">${esc(pairName(m))}</div><div class="sub">${esc(N(m.d))}</div></div>`
      + `<table class="dmg kc"><tr><th>${esc(T.ksMethod)}</th><th>${esc(T.ksBoost)}</th><th>${esc(T.ksSkills)}</th></tr>`
      + m.m.map((x, i) => `<tr><td>${esc(N(K.methods[i]))}</td><td>${boost(x.b)}</td><td class="kc-s">${x.s.map(tok).join('<br>') || '–'}</td></tr>`).join('') + '</table></div>').join('');
    return render(`<div class="note">${T.ksNote.replace('%p', esc(condText(K.hrPhase)))}</div>` + body);
  }
  if (tab === 'skills') {
    const fixed = {};
    K.meals.forEach(m => m.m.forEach((x, i) => x.s.forEach(t => { if (typeof t === 'number') (fixed[t] = fixed[t] || []).push(`${pairName(m)} (${N(K.methods[i])})`); })));
    const inA = new Set(K.daily.a), inB = new Set(K.daily.b);
    return render(`<div class="note">${T.ksSkillsNote}</div><div class="list">` + K.skills.map(s => {
      const src = [fixed[s.id] ? `${T.ksFixedIn}: ${fixed[s.id].join(', ')}` : '', inA.has(s.id) ? T.ksInDaily : '', inB.has(s.id) ? T.ksInDrink : ''].filter(Boolean);
      return `<a class="li ks" id="ks-${s.id}" href="#/kitchen/${s.id}"><div class="tx"><div class="nm">${esc(N(s.n))}</div><div class="sub">${esc(N(s.d))}</div>${src.length ? `<div class="sub ks-av">${esc(src.join(' · '))}</div>` : ''}</div></a>`;
    }).join('') + '</div>');
  }
  const tbl = `<table class="dmg kc"><tr><th></th>${[1, 2, 3].map(n => `<th>${T.ksRoll(n)}</th>`).join('')}</tr>`
    + K.chances.map((c, f) => `<tr><td>${esc(T.ksFresh(f))}</td>${c.map(v => `<td>${v ? v + '%' : '–'}</td>`).join('')}</tr>`).join('') + '</table>';
  const nm = id => N(SK[id].n);
  const ings = K.cats.map((c, i) => secH(cap(N(c))) + '<div class="list">' + K.ings.filter(g => g.cat === i).map(g => row({ nm: esc(N(g.n)), val: g.star ? '★'.repeat(g.star) : '<small>–</small>', cls: 'dense' })).join('') + '</div>').join('');
  render(secH(T.ksRolls) + tbl + `<div class="note">${T.ksRollNote}</div><div class="note">${T.ksHpSt(K.hpStar, K.hpCap, K.stamina)}</div>`
    + secH(T.ksDailyH) + `<div class="note">${T.ksDailyNote(K.daily.a.length, K.daily.b.length)}</div><div class="note">${esc(T.ksEarly(K.daily.early.map(nm).join(', '), condText(K.daily.earlyPhase)))}<br>${esc(T.ksFlagged(nm(K.daily.flagged), condText(K.daily.flagPhase)))}</div>`
    + secH(T.ksIngs) + `<div class="note">${T.ksIngNote}</div>` + ings);
}
// the chance one of a meal's n skills activates (0x5dd6dc): three rolls, each success activates one more of the skills
// still left at random, so each skill gets E[activated] / n
function ksAct(n, ch) {
  let d = [1, 0, 0, 0];   // d[k] = chance that k skills are active so far
  for (const c of ch) { const e = [0, 0, 0, 0]; d.forEach((p, k) => { if (k < n) { e[k + 1] += p * c / 100; e[k] += p * (1 - c / 100); } else e[k] += p; }); d = e; }
  return d.reduce((a, p, k) => a + p * k, 0) / n * 100;
}
// one Felyne skill: the game's description, the meals that always have it with the chance they activate it, and the
// daily lists that can hold it
// Felyne skill effects read from the MH3U code (the skill check is 0xa39cc8(player, skill id)); English only
const FS_EFF = {"1": "26 % chance of one more carve: a first roll picks 80 % / 20 %, then 20 % / 50 % to get it (0x5c4148, tables 0x5c42a4). Carving Master always gives it.", "2": "13 % chance of one more carve: a first roll picks 80 % / 20 %, then 10 % / 25 % to get it (0x5c41f8, tables 0x5c42a4). Carving Master always gives it.", "3": "Health recovered through the game's recovery routine +10 % (0x907fb8: amount + amount / 10).", "4": "Counts as one more level of the Constitution skill for the Stamina cost of evading, guarding and similar actions (0xa3a784): cost x0.75 alone, x0.5 together with Constitution +1; with Constitution -1 it cancels it (x1).", "5": "Slime (blast) build-up of your attacks x1.1, on top of Bombardier's x1.2 (0x90329c). Its barrel bomb checks (0x8cc6e0, 0x8d8674 and others) are not traced.", "6": "Status (poison, paralysis, sleep) build-up of your attacks x1.125 (0x903304).", "7": "1 hit in 4 (random) does x0.7 damage to you (0x8f5ae0).", "8": "1 hit in 8 (random) does x0.7 damage to you (0x8f5b18).", "9": "Horn items break only half as often: an extra 1-in-2 roll before they break (0x9317bc); Horn Maestro adds another (0x9317ec).", "10": "Pickaxes and Bug Nets break 25 % less often: a further 1-in-4 roll that keeps the tool (0x9187f4), on top of Divine Whim's 1-in-2.", "11": "The Veggie Elder's trade count is not used up (0x932418: the counter is not written with the skill).", "12": "Combination success rate +20 % (0x57b438).", "13": "Combination success rate +10 % (0x57b450).", "14": "The chance that a gathering point empties on a further gather drops by 3 in 32 (5 \u2192 2, with Gathering -1 9 \u2192 6; at most 4 \u2192 1) (0x545a70).", "16": "At the end of a quest, each of the two reward rows gets one more slot (0x62f370; the first slot not yet open, of 8, is opened).", "17": "Like Ultra Lucky Cat, but only half the time (a roll below 50 out of 100, 0x62f3bc).", "18": "With 10 Health or less, Attack x1.35 (0x907df8).", "19": "The Sharpness a deflected hit takes away is halved (0x984218).", "20": "The Stamina drain of this kind of running is 2 per tick instead of 4 (0x8aec0c, 0x8aecfc), before Marathon Runner and the other multipliers.", "21": "Dung Bomb combinations always succeed (0x57b384); thrown items are flagged by the skill too (0x9bdde8, 0x9f005c), value not traced.", "22": "The flinch when a monster spots you is skipped (0x84c974: the check returns at once).", "23": "Stamina drain while dashing x0.5 (0xa3a698); with Marathon Runner x0.25.", "24": "While carrying an item, the knockback of a hit is skipped (0x9084bc).", "25": "When a quest monster rolls its level (quest monsters with the roll, HP and attack rows only), the roll is -2 / -1 / 0 levels at 20 / 35 / 45 % instead of -2..+2 at 10 / 25 / 25 / 20 / 20 % (0x5c1030, tables 0xc394ba / 0xc394a4): it never comes out stronger than the quest's base level.", "26": "On quests with a random starting point, you start at the hidden start instead of the weighted draw (0x63120c -> 0x6464c8; table 0xbeb110).", "27": "The quest's Hunter Rank Points x1.5 (0x62c6a8 sets it, 0x897230 applies it).", "28": "The invulnerability timer when getting up is tripled (0x8fd1c4, x3).", "29": "The invulnerability timer when getting up is doubled (0x8fd1fc, x2).", "30": "Bowgun deviation one step larger (0x917198); the shot flag it sets (0x9d8360, 0x9eac0c) is read elsewhere, not traced.", "31": "Kick damage x5 (0x900a34; the same x5 as Felyne Fighter, on attacks flagged as kicks).", "32": "Shadowbox gesture damage x5 (0x900a88).", "33": "The fixed Stamina cost of a climbing action is halved (30 \u2192 15, 16 with Marathon Runner \u2192 8; 0x8a6b60); the resistance part is checked with Climber (Lo) (0x908428).", "34": "Grants the climbing resistance (0x908460: checked when you are hit while climbing).", "35": "While carving, the knockback of a hit is skipped (0x908404).", "36": "The stumble when landing from a height is skipped (0x8ac248, 0x8ac914, 0x9359c8).", "37": "After 150 frames (5 s) of the Kick Back gesture, Attack +15 for 900 frames (30 s) (0x8a9bc4; the same slot as the Might Seed, so they do not add up: 0x8d5044).", "38": "Your hits' cut / impact rates x1.05 for each step of a counter the game raises around deflected hits (0x8f2dd0, counter +0x8D4; how it rises is not traced).", "39": "After a faint, the meal's skills are set up again (0x8ecd1c).", "40": "KO (stun) build-up x1.1, the same as Knockout King; the two do not add up (0x985180).", "41": "The quest's zenny reward x1.5 (roll below 50 of 100), x1.75 (50-79) or x2 (80-99) (0x62c6cc sets it, 0x897078 / 0x8971b0 apply it).", "42": "Felvine Bomb combinations always succeed (0x57b318).", "43": "Gunlance shells, charged shells, Full Burst and Wyvern's Fire x1.1 (0x9ea570); Cannon, Ballista and Crag shots are flagged by the skill too (0x9d8310, 0x9e54f0).", "44": "Works like the Guts skill, checked together with it: once, a hit that would make you faint leaves you with 1 Health (0x8d8390).", "45": "Dung Bomb combinations always succeed (0x57b36c), and a thrown Dung Bomb gets the flag that makes it work (0x9bddc0).", "46": "Defense Down and Resistance Down last 1800 frames (60 s) instead of 3600 (120 s) (0x90485c, 0x904898). Another down-effect timer goes from 5400 frames (180 s) to 2700 (90 s) (0x8d32b0, 0x8d33f0).", "47": "The lava damage routine is skipped (0x8f7e5c).", "48": "Escaping when pinned is twice as fast: each escape step needs 2 counted inputs instead of 4 (0x908f88, compared at 0x909078).", "49": "For the first 30 s of the quest the large monsters are shown on the map (0x34a8b4: quest time below 30 x the timer rate, 60 per second, read in the game at 0xca87d8 +0x2C).", "51": "When you are sent flying, the quick recovery is used (0x8f6494).", "52": "Read when the quest starts (0x627fd0) and kept for the quest (+0x85FA); with an unstable environment it brings the large monster in, as the game text says (the follow-up code is not traced).", "53": "Cha-Cha's and Kayamba's growth points from a quest x2 (0x62c09c). With both along they never quarrel: the quarrel roll (15 / 10 / 5 % at Chum-Chum levels 0-2, 0xb09bb4) is skipped (0x665d64).", "54": "For the first 10 minutes of the quest (600 s x the timer rate 60, 0xca87d8 +0x2C; not in one game mode): Attack +3 (0x907bd0) and Defense +10 (0x902cbc).", "55": "The flag for an immediate supply delivery is set when the quest starts (0x624e44).", "56": "Checked together with Negate Sleep / Wellness at the sleep checks (0x8cd580, 0x904bb4): you do not fall asleep from attacks either, as with Negate Sleep.", "57": "The fall the game would start for a hit (reaction value above 10) is skipped (0x8f63f0).", "59": "Fire Resistance +3; a negative Fire Resistance is raised to +3 instead (0x8aca70).", "60": "Water Resistance +3; a negative Water Resistance is raised to +3 instead (0x8acaac).", "61": "Thunder Resistance +3; a negative Thunder Resistance is raised to +3 instead (0x8acae4).", "62": "Ice Resistance +3; a negative Ice Resistance is raised to +3 instead (0x8acb54).", "63": "Dragon Resistance +3; a negative Dragon Resistance is raised to +3 instead (0x8acb1c).", "64": "Underwater, Stamina drain of continuous actions x0.5, or x0.4 in all together with Marathon Runner (instead of x0.25) (0xa3a844).", "65": "At the start of the quest, two 50 % rolls (0x9190a4): one sets Health to 25, the other sets two values of the hunter (+0x640 / +0x644) to 150, not identified."};
function viewKitchenSkill(id) {
  const K = DB.kitchen, s = K.skills.find(x => x.id === id); if (!s) return notFound();
  chrome({ title: N(s.n), back: true, active: 'kitchen' });
  const cap = x => x.charAt(0).toUpperCase() + x.slice(1), pair = m => `${cap(N(K.cats[m.a]))} + ${N(K.cats[m.b])}`;
  const pct = v => v >= 99.95 ? '100%' : (Math.round(v * 10) / 10) + '%';
  const head = `<tr><th class="ef">${T.ksMeal}</th>${[0, 1, 2].map(f => `<th>${esc(T.ksFresh(f))}</th>`).join('')}<th>${esc(T.ksGourmet)}</th></tr>`;
  const line = (label, n) => `<tr><td class="ef">${label}</td>${K.chances.map(c => `<td>${pct(ksAct(n, c))}</td>`).join('')}<td>100%</td></tr>`;
  const fixed = [];
  K.meals.forEach(m => m.m.forEach((x, i) => { if (x.s.includes(id)) fixed.push([`${esc(pair(m))} · ${esc(N(K.methods[i]))}`, x.s.length]); }));
  const inA = K.daily.a.includes(id), inB = K.daily.b.includes(id);
  let h = `<div class="titlebar"><div><div class="nm">${esc(N(s.n))}</div><div class="sub">${esc(T.kitchen)}</div></div></div>` + secH(T.ksWhat) + `<div class="desc">${esc(N(s.d))}</div>`;
  if (FS_EFF[id]) h += `<div class="note sk-eff">${esc(FS_EFF[id])}</div>`;
  h += secH(T.ksHowGet);
  if (fixed.length) h += `<div class="note">${T.ksFixedNote}</div><div class="tbl"><table class="dmg ks">${head}${fixed.map(([l, n]) => line(l, n)).join('')}</table></div>`;
  if (inA || inB) {
    const parts = [];
    if (inA) parts.push(T.ksDailyOdds(3, K.daily.a.length, K.daily.early.includes(id) ? T.ksEarlyOne(condText(K.daily.earlyPhase)) : id === K.daily.flagged ? T.ksFlagOne(condText(K.daily.flagPhase)) : ''));
    if (inB) parts.push(T.ksDrinkOdds(2, K.daily.b.length, id === K.daily.flagged ? T.ksFlagOne(condText(K.daily.flagPhase)) : ''));
    h += `<div class="note">${parts.join('<br>')}</div><div class="tbl"><table class="dmg ks">${head}${[1, 2, 3].map(n => line(esc(T.ksWithN(n)), n)).join('')}</table></div>`;
  }
  if (!fixed.length && !inA && !inB) h += `<div class="note">${T.ksNoWay}</div>`;
  h += `<div class="note">${T.ksDetNote}</div>`;
  render(h);
}
// ----- farm (village)
function viewFarm(tab) {
  const F = DB.farm; if (!F) return notFound();
  const tabs = F.sections.map((s, i) => [String(i), N(s.n)]);
  if (!tabs.some(t => t[0] === tab)) tab = '0';
  chrome({ title: T.farm, top: true, tabs, tab, base: '#/farm', active: 'farm' });
  const s = F.sections[+tab];
  render(`<div class="note">${T.farmNote}</div>` + secH(T.farmGoods, s.goods.length) + '<div class="list">'
    + s.goods.map(([id, p]) => row({ h: href('item', id), icon: itemIcon(id), nm: iName(id), val: `${fmt(p)}<small>${T.resources}</small>`, cls: 'dense' })).join('') + '</div>'
    + (s.boost.length ? secH(T.farmBoost, s.boost.length) + '<div class="list">' + s.boost.map(id => row({ h: href('item', id), icon: itemIcon(id), nm: iName(id), cls: 'dense' })).join('') + '</div>' : '')
    + (F.filler ? secH(T.farmExtra) + '<div class="list">' + row({ h: href('item', F.filler[+tab]), icon: itemIcon(F.filler[+tab]), nm: iName(F.filler[+tab]), sub: esc(T.farmFiller), cls: 'dense' })
      + (F.trap ? F.trap.bonus.map(([id, a, b]) => row({ h: href('item', id), icon: itemIcon(id), nm: iName(id), sub: T.farmTrap(iName(F.trap.item)), val: trapPct(a, b), cls: 'dense' })).join('') : '') + '</div>' : ''));
}
const trapPct = (a, b) => a ? `${a}%<small>${T.grade3(b)}</small>` : `${b}%<small>${T.grade3only}</small>`;
// other ways to get an item, from the game's code (tools/build.js `special`)
function specialBlockFor(it, id) {
  const g = DB.decor ? DB.decor.furn.findIndex(l => l.includes(+id)) : -1;
  const sp = (it.special || []).concat(g >= 0 ? [['decor', g]] : []);
  if (!sp.length) return '';
  const r = sp.map(([k, a, b]) => {
    if (k === 'nosource') return `<div class="note">${T.noSource[id]}</div>`;
    if (k === 'decor') return row({ h: '#/decor/' + a, icon: gi('decor'), nm: esc(`${T.decor} · ${N(DB.decor.genres[a].n || DB.decor.genres[a])}`), sub: esc(T.decorSrc), cls: 'dense' });
    if (k === 'spit' && DB.spit) {
      // cooking timer windows (0x92c428, rows 0xc8a478 {rare from, well-done from, well-done length}): one per spit
      const win = r => a === 1 ? `${r[0]}–${r[1] - 1}` : a === 2 ? `${r[1]}–${r[1] + r[2] - 1}` : `≥ ${r[1] + r[2]}`;
      const w = DB.spit.spits.map(([it, r]) => `${iName(it)} ${win(DB.spit.rows[r])}`).join(' · ');
      return row({ h: href('item', DB.spit.meat), icon: itemIcon(DB.spit.spits[0][0]), nm: T.spitCook(iName(DB.spit.meat)), sub: esc(T.spitStage[a]) + ` · ${w} ${T.spitFrames}` + (a === 2 ? ' · ' + esc(T.spitOut) : ''), cls: 'dense' });
    }
    if (k === 'filler' && DB.farm) return row({ h: href('farm', a), icon: farmIcon(DB.farm.sections[a]), nm: esc(`${T.farm} · ${N(DB.farm.sections[a].n)}`), sub: esc(T.farmFiller), cls: 'dense' });
    if (k === 'trap' && DB.farm) return row({ h: '#/farm', icon: itemIcon(DB.farm.trapItem), nm: esc(T.farm) + ' · ' + iName(DB.farm.trapItem), sub: esc(T.farmTrapSub), val: trapPct(a, b), cls: 'dense' });
    if (k === 'combofail') return row({ h: '#/combos', icon: gi('combo'), nm: esc(T.comboFail), cls: 'dense' });
    if (k === 'unlimited') return row({ icon: itemIcon(53), nm: esc(T.unlimited), cls: 'dense' });
    return '';
  }).join('');
  return r ? secH(T.otherWays) + '<div class="list">' + r + '</div>' : '';
}
// ----- Guild Card awards (tools/disc/awards.js): the condition the game checks for each, with what it counts;
// the earned ones can be ticked (saved in the browser)
const AW_KEY = 'mh3u-db-awards';
const awLoad = () => { try { return new Set(JSON.parse(localStorage.getItem(AW_KEY)) || []); } catch { return new Set(); } };
const awSave = s => localStorage.setItem(AW_KEY, JSON.stringify([...s]));
// the award's own icon from the Guild Card award grid (tools/disc/awards.js)
const awIcon = (a, cls = 'ic') => a.img ? `<img class="${cls} aw-ic" src="${a.img}" alt="">` : `<svg viewBox="0 0 24 24" class="${cls} aw-ic" aria-hidden="true"><path d="${P.award}"/></svg>`;
function awCond(a) {
  const n = (a.quests || a.items || a.mons || a.equip || []).length;
  switch (a.k) {
    case 'quests': return n === 1 ? T.awQuest1 : T.awQuests.replace('%n', n);
    case 'arena': return T.awArena;
    case 'combos': return T.awCombos.replace('%n', a.need);
    case 'farm': return T.awFarm;
    case 'items': return T.awItems.replace('%k', a.need).replace('%n', n);
    case 'fleet': return T.awFleet;
    case 'chacha': return T.awChacha;
    case 'chachaLv': return T.awChachaLv.replace('%n', a.need);
    case 'crown': return T.awCrown;
    case 'arenaRank': return T.awArenaRank;
    case 'capture': return T.awCapture;
    case 'notes': return T.awNotes.replace('%n', a.need).replace('%m', a.notes);
    case 'equip': return T.awEquip.replace('%k', a.need).replace('%n', n);
    case 'gold': return T.awGold;
    case 'mini': return T.awMini;
    case 'hunt': return T.awHunt;
    case 'chacha': return T.awChacha;
    case 'commodities': return T.awItemsSeen.replace('%k', a.need).replace('%n', a.total || n) + (a.dup ? ' ' + T.awDup(iName(a.dup[0]), a.dup[1], a.dup[2]) : '');
    case 'furnishings': return T.awItemsSeen.replace('%k', a.need).replace('%n', a.total || n);
    case 'canteen': return T.awCanteen;
    case 'resources': return T.awResources;
    case 'poogie': return T.awPoogie;
    case 'equipset': return T.awEquipSet;
    case 'other': return T.awOther;
  }
  return '';
}
// awards that count an item or a piece of equipment, for the 'Awards' section of its page
const AW_OF = {}; for (const a of DB.awards || []) for (const x of [...(a.items || []), ...(a.equip || [])]) (AW_OF[x] = AW_OF[x] || []).push(a.id);
const awBlock = key => (AW_OF[key] || []).length ? secH(T.awards) + '<div class="list">' + AW_OF[key].map(i => { const a = DB.awards[i]; return row({ h: href('award', i), icon: awIcon(a), nm: esc(N(a.n)), sub: esc(awCond(a)) }); }).join('') + '</div>' : '';
function viewAwards() {
  const A = DB.awards; if (!A) return notFound();
  chrome({ title: T.awards, top: true, active: 'awards' });
  const got = awLoad();
  render(`<div class="note">${T.awardsNote}</div>` + secH(T.awards, `${got.size} / ${A.length}`) + '<div class="list">'
    + A.map(a => `<div class="li aw-row${got.has(a.id) ? ' got' : ''}"><a class="aw-main" href="${href('award', a.id)}">${awIcon(a)}<div class="tx"><div class="nm">${esc(N(a.n))}</div><div class="sub">${esc(awCond(a))}</div></div></a>`
      + `<button class="aw-chk" data-aw="${a.id}" aria-label="${T.awEarned}"><span class="box"></span></button></div>`).join('') + '</div>');
  V.querySelectorAll('[data-aw]').forEach(b => b.onclick = () => { const s = awLoad(), id = +b.dataset.aw; s.has(id) ? s.delete(id) : s.add(id); awSave(s); b.closest('.aw-row').classList.toggle('got', s.has(id)); V.querySelector('.sec .r').textContent = `${s.size} / ${A.length}`; });
}
function viewAward(id) {
  const a = (DB.awards || [])[+id]; if (!a) return notFound();
  const got = awLoad().has(a.id);
  chrome({ title: N(a.n), active: 'awards', action: { icon: got ? 'check' : 'uncheck', label: T.awEarned, run: () => { const s = awLoad(); s.has(a.id) ? s.delete(a.id) : s.add(a.id); awSave(s); snack(s.has(a.id) ? T.awGot : T.awNotGot); route(); } } });
  let h = `<div class="titlebar">${awIcon(a)}<div><div class="nm">${esc(N(a.n))}</div><div class="sub">${esc(T.awards)}${got ? ' · ' + T.awEarned : ''}</div></div></div>`
    + `<div class="desc">${esc(N(a.d))}</div>` + secH(T.awCondition) + `<div class="desc">${esc(awCond(a))}</div>`;
  const list = (title, rows) => rows.length ? secH(title, rows.length) + '<div class="list">' + rows.join('') + '</div>' : '';
  if (a.quests) h += list(T.quests, a.quests.filter(q => QST[q]).map(q => questRow(QST[q])));
  if (a.k === 'arena') h += list(T.quests, (DB.quests || []).filter(q => q.reg === 'a').map(q => questRow(q)));
  if (a.mons) h += list(T.monsters, a.mons.filter(m => MON[m]).map(m => row({ h: href('monster', m), icon: monIcon(MON[m]), nm: esc(N(MON[m].n)) })));
  if (a.items) h += list(T.items, a.items.filter(i => DB.items[i]).map(i => itemRow(i, DB.items[i])));
  if (a.equip) {
    const w = a.equip.filter(e => WEP[e]), ar = a.equip.filter(e => ARM[e]);
    h += list(T.weapons, w.map(e => row({ h: href('weapon', e), icon: wIcon(WEP[e]), nm: esc(N(WEP[e].n)), sub: esc(kindName(WEP[e].k)) })));
    h += list(T.armor, ar.map(e => row({ h: href('armor-piece', e), icon: eqIcon(ARM[e].k, ARM[e].rar), nm: esc(N(ARM[e].n)), sub: esc(N(DB.terms[ARM[e].k])) })));
  }
  if (a.k === 'farm' && DB.farm) h += list(T.farm, DB.farm.sections.map((s, i) => row({ h: href('farm', i), icon: farmIcon(s), nm: esc(N(s.n)) })));
  if (a.k === 'fleet' && DB.fleet) h += list(T.fleet, [row({ h: '#/fleet', icon: gi('fleet'), nm: esc(T.fleet) })]);
  if ((a.k === 'combos' || a.k === 'notes') && DB.combos) h += list(T.combos, [row({ h: '#/combos', icon: gi('combo'), nm: esc(T.combos), sub: `${DB.combos.length}` })]);
  h += `<div class="note">${T.awSource}</div>`;
  render(h);
}
// ----- Moga Woods targets (tools/mogawoods.py)
function viewMoga(tab) {
  const M = DB.moga, tabs = [['small', T.mogaSmall], ['large', T.mogaLarge]];
  if (!tabs.some(t => t[0] === tab)) tab = 'large';
  chrome({ title: T.moga, top: true, tabs, tab, base: '#/moga', active: 'moga' });
  const hx = c => '0x' + c.toString(16).toUpperCase();
  const cond = e => e.q != null && QST[e.q] ? `${T.mogaQuest(N(QST[e.q].n))} (${T.flagWord} ${hx(e.c)})` : e.phase != null ? `${condText(e.phase)} (${T.flagWord} ${hx(e.c)})` : e.flag ? `${T.mogaFlag} ${hx(e.c)}` : !e.c ? T.condStart
    : condText(e.c);
  const list = M[tab];
  render(`<div class="note">${T.mogaNote}</div><div class="list">` + list.map(e => {
    const m = MON[e.em];
    return row({ h: m ? href('monster', e.em) : '#/moga', icon: m ? monIcon(m) : '', nm: m ? esc(N(m.n)) : '#' + e.em, sub: esc(cond(e)),
      val: e.pt != null ? `${fmt(e.pt)}<small>${T.resUnit} ${T.perKill}</small>` : `${fmt(e.lo)} / ${fmt(e.hi)}<small>${T.resUnit}</small>` })
      + `<div class="desc">${esc(N(e.d))}</div>`;
  }).join('') + '</div>');
}
// ----- wishlists (GHS feature): named lists of equipment with the total materials and owned counts
const WL_KEY = 'mh3u-db-wishlists';
const wlLoad = () => { try { return JSON.parse(localStorage.getItem(WL_KEY)) || []; } catch { return []; } };
const wlSave = l => localStorage.setItem(WL_KEY, JSON.stringify(l));
const wlObj = e => e.t === 'w' ? WEP[e.id] : e.t === 'a' ? ARM[e.id] : DEC[e.id];
const wlCost = e => { const o = wlObj(e); return o ? (o.cr || o.up || {}) : {}; };
function snack(msg) { const s = $('#snack'); s.textContent = msg; s.hidden = false; clearTimeout(snack.t); snack.t = setTimeout(() => { s.hidden = true; }, 2200); }
function dialog(title, body, actions) {
  const d = $('#dialog');
  d.querySelector('.dlg-t').textContent = title;
  d.querySelector('.dlg-b').innerHTML = body;
  const a = d.querySelector('.dlg-a'); a.innerHTML = '';
  for (const [label, fn] of actions) { const b = document.createElement('button'); b.textContent = label; b.onclick = () => { const r = fn(); if (r !== false) closeDialog(r); }; a.append(b); }
  d.onclick = e => { if (e.target === d) closeDialog(); };
  if (d.hidden) overlayPush('dlg');
  d.hidden = false;
  paintIcons(d);
  const inp = d.querySelector('input'); if (inp) inp.focus();
  return d;
}
function wlNew(then) {
  dialog(T.newWishlist, `<input id="wl-name" value="${esc(T.wishlist)} ${wlLoad().length + 1}">`, [[T.cancel, () => {}], ['OK', () => {
    const name = $('#wl-name').value.trim() || T.wishlist; const l = wlLoad();
    const w = { id: Date.now(), name, entries: [], owned: {} }; l.push(w); wlSave(l); if (then) then(w); else route();
  }]]);
}
function wlAddTo(t, id) {
  const add = wid => { const l = wlLoad(), w = l.find(x => x.id === wid); const e = w.entries.find(x => x.t === t && x.id === id);
    if (e) e.q++; else w.entries.push({ t, id, q: 1 }); wlSave(l); snack(`${T.addedTo} ${w.name}`); };
  const l = wlLoad();
  if (!l.length) return wlNew(w => add(w.id));
  if (l.length === 1) return add(l[0].id);
  const d = dialog(T.addToWishlist, '<div class="list">' + l.map(w => `<a class="li" data-w="${w.id}">${svg('bookmark', 'ic')}<div class="tx"><div class="nm">${esc(w.name)}</div></div></a>`).join('') + '</div>', [[T.cancel, () => {}]]);
  d.querySelectorAll('[data-w]').forEach(a => a.onclick = () => { add(+a.dataset.w); d.hidden = true; });
}
const wlAction = (t, id) => ({ icon: 'bookmarkAdd', label: T.addToWishlist, run: () => wlAddTo(t, id) });
function viewWishlists() {
  chrome({ title: T.wishlists, top: true, active: 'wishlists', fab: { icon: 'add', run: () => wlNew() } });
  const l = wlLoad();
  render(l.length ? '<div class="list">' + l.map(w => row({ h: href('wishlist', w.id), icon: svg('bookmark', 'ic'), nm: esc(w.name), sub: `${w.entries.reduce((a, e) => a + e.q, 0)} ${T.pieces}` })).join('') + '</div>'
    : `<div class="empty">${T.wishEmpty}</div>`);
}
function viewWishlist(id, tab) {
  const l = wlLoad(), w = l.find(x => x.id === +id); if (!w) return notFound();
  const tabs = [['items', T.wlItems], ['mats', T.materials]];
  if (!tabs.some(x => x[0] === tab)) tab = 'items';
  chrome({ title: w.name, tabs, tab, base: href('wishlist', id), active: 'wishlists',
    action: { icon: 'del', label: T.del, run: () => dialog(T.del + '?', esc(w.name), [[T.cancel, () => {}], ['OK', () => { wlSave(wlLoad().filter(x => x.id !== w.id)); return { replace: '#/wishlists' }; }]]) } });
  const save = () => { const all = wlLoad(); all[all.findIndex(x => x.id === w.id)] = w; wlSave(all); };
  if (tab === 'items') {
    if (!w.entries.length) return render(`<div class="empty">${T.wishHint}</div>`);
    render('<div class="list">' + w.entries.map((e, i) => { const o = wlObj(e); if (!o) return '';
      const icon = e.t === 'w' ? wIcon(o) : e.t === 'a' ? eqIcon(o.k, o.rar) : decoIcon(o);
      const h = href(e.t === 'w' ? 'weapon' : e.t === 'a' ? 'armor-piece' : 'deco', e.id);
      return `<div class="li"><a href="${h}" style="display:contents">${icon}<div class="tx"><div class="nm">${esc(N(o.n))}</div><div class="sub">${esc(e.t === 'w' ? kindName(o.k) : e.t === 'a' ? N(DB.terms[o.k]) : T.decos)}</div></div></a>`
        + `<div class="qty"><button data-i="${i}" data-d="-1">−</button><b>${e.q}</b><button data-i="${i}" data-d="1">+</button></div></div>`; }).join('') + '</div>');
    V.querySelectorAll('.qty button').forEach(b => b.onclick = () => { const e = w.entries[+b.dataset.i]; e.q += +b.dataset.d; if (e.q <= 0) w.entries.splice(+b.dataset.i, 1); save(); route(); });
  } else {
    const tot = {};
    for (const e of w.entries) for (const [it, q] of Object.entries(wlCost(e))) tot[it] = (tot[it] || 0) + q * e.q;
    const ids = Object.keys(tot).sort((a, b) => N(DB.items[a] ? DB.items[a].n : a).localeCompare(N(DB.items[b] ? DB.items[b].n : b), lang));
    if (!ids.length) return render(`<div class="empty">${T.wishHint}</div>`);
    render(`<div class="note">${T.ownedNote}</div><div class="list">` + ids.map(it => { const own = w.owned[it] || 0, need = tot[it];
      return `<div class="li${own >= need ? ' done' : ''}"><a href="${href('item', it)}" style="display:contents">${itemIcon(it)}<div class="tx"><div class="nm">${esc(DB.items[it] ? N(DB.items[it].n) : '#' + it)}</div><div class="sub">${own} / ${need}</div></div></a>`
        + `<div class="qty"><button data-it="${it}" data-d="-1">−</button><b>${own}</b><button data-it="${it}" data-d="1">+</button></div></div>`; }).join('') + '</div>');
    V.querySelectorAll('.qty button').forEach(b => b.onclick = () => { const it = b.dataset.it; w.owned[it] = Math.max(0, (w.owned[it] || 0) + +b.dataset.d); save(); const y = window.scrollY; route(); window.scrollTo(0, y); });
  }
}

// ----- search
function renderSearch(q) {
  q = q.trim().toLowerCase();
  if (q.length < 2) { render(''); return; }
  const hit = o => Object.values(o).some(n => String(n).toLowerCase().includes(q));
  const res = [];
  const mons = DB.monsters.filter(m => hit(m.n));
  if (mons.length) res.push(secH(T.monsters) + mons.map(m => row({ h: href('monster', m.id), icon: monIcon(m), nm: esc(N(m.n)) })).join(''));
  const qs = (DB.quests || []).filter(q => hit(q.n)).slice(0, 40);
  if (qs.length) res.push(secH(T.quests) + qs.map(q => questRow(q)).join(''));
  const ws = DB.weapons.filter(w => hit(w.n)).slice(0, 40);
  if (ws.length) res.push(secH(T.weapons) + ws.map(w => row({ h: href('weapon', w.id), icon: wIcon(w), nm: esc(N(w.n)), sub: esc(kindName(w.k)) })).join(''));
  const as = DB.armor.filter(a => hit(a.n)).slice(0, 40);
  if (as.length) res.push(secH(T.armor) + as.map(a => row({ h: href('armor-piece', a.id), icon: eqIcon(a.k, a.rar), nm: esc(N(a.n)), sub: esc(N(DB.terms[a.k])) })).join(''));
  const is = Object.entries(DB.items).filter(([, it]) => hit(it.n)).slice(0, 40);
  if (is.length) res.push(secH(T.items) + is.map(([id, it]) => itemRow(id, it)).join(''));
  const ds = DB.decos.filter(d => hit(d.n)).slice(0, 40);
  if (ds.length) res.push(secH(T.decos) + ds.map(d => row({ h: href('deco', d.id), icon: decoIcon(d), nm: esc(N(d.n)) })).join(''));
  const aws = (DB.awards || []).filter(x => hit(x.n));
  if (aws.length) res.push(secH(T.awards) + aws.map(x => row({ h: href('award', x.id), icon: awIcon(x), nm: esc(N(x.n)), sub: esc(awCond(x)) })).join(''));
  const sk = DB.skills[lang].map((n, i) => [i, n]).filter(([i]) => i > 0 && LANGS.some(l => (DB.skills[l][i] || '').toLowerCase().includes(q)));
  if (sk.length) res.push(secH(T.skills) + sk.map(([i, n]) => row({ h: href('skill', i), nm: esc(n) })).join(''));
  render(res.length ? '<div class="list">' + res.join('') + '</div>' : `<div class="empty">${T.noResults}</div>`);
}
function viewSearch() {
  chrome({ title: T.search });
  $('#searchbar').hidden = false;
  $('#search-input').placeholder = T.search;
  $('#search-input').focus();
  renderSearch($('#search-input').value);
}

// ----- settings & about
function viewSettings() {
  chrome({ title: T.settings, top: true, active: 'settings' });
  render(secH(T.language) + '<div class="list">' + LANGS.map(l => `<a class="li" data-lang="${l}"><span class="radio${l === lang ? ' on' : ''}"></span><div class="tx"><div class="nm">${DB.langs[l]}</div></div></a>`).join('') + `</div><div class="note">${T.languageNote}</div>` + installBlock());
  bindInstall();
  V.querySelectorAll('[data-lang]').forEach(a => a.onclick = () => { setLang(a.dataset.lang); });
}
function viewAbout() {
  chrome({ title: T.about, top: true, active: 'about' });
  render(`<div class="titlebar"><img class="ic" src="icon-v2.svg" alt=""><div><div class="nm">${T.app}</div><div class="sub">Monster Hunter 3 Ultimate · USA</div></div></div>`
    + `<div class="desc">${esc(T.aboutText)}</div>`
    + `<div class="desc">${esc(T.repoText)} <a href="${T.repoUrl}" target="_blank" rel="noopener">${esc(T.repoUrl.replace('https://', ''))}</a></div>`
    + `<div class="desc">${esc(T.styleText)}</div><div class="desc">${esc(T.legal)}</div>`
    + `<div class="note">${T.dataVer} ${DB.v}</div>`);
}
function setLang(l) {
  lang = l; G = gameTerms(l); localStorage.setItem('mh3u-db-lang', l);
    route();
}
function notFound() { chrome({ title: T.app }); render(`<div class="empty">${T.noData}</div>`); }

// ---------------------------------------------------------------- installed app (native feel)
// Opened from the home screen the app has no browser UI, so it does what an Android app does: Back closes the
// drawer and dialogs first, pages slide in and out, the drawer follows the finger, tabs follow a swipe, a touch
// ripples, and the app reopens on the page it was left on.
const LAST_KEY = 'mh3u-db-last';
const STANDALONE = matchMedia('(display-mode: standalone)').matches || matchMedia('(display-mode: fullscreen)').matches || navigator.standalone === true;
const IOS = /iP(hone|ad|od)/.test(navigator.platform) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
document.documentElement.classList.toggle('standalone', STANDALONE);
let navKind = null, navN = +sessionStorage.getItem('mh3u-db-n') || 0, navTop = navN;

// drawer and dialog as history entries (same URL, a state flag): Back pops them before leaving the page
function overlayPush(kind) { history.pushState({ ov: kind, n: navN }, ''); }
function overlayPop() { if (history.state && history.state.ov) history.back(); }
let afterDialog = null;
function closeDialog(r) {
  const d = $('#dialog'); if (d.hidden) return;
  d.hidden = true;
  const go = () => { if (typeof r === 'string') location.hash = r; else if (r && r.replace) { navKind = 'back'; location.replace(r.replace); } };
  if (history.state && history.state.ov === 'dlg') { afterDialog = go; history.back(); } else go();
}
window.addEventListener('popstate', e => {
  const st = e.state;
  if (!$('#dialog').hidden && !(st && st.ov === 'dlg')) $('#dialog').hidden = true;
  if ($('#drawer').classList.contains('open') && !(st && st.ov === 'drawer')) openDrawer(false, true);
  if (afterDialog) { const f = afterDialog; afterDialog = null; setTimeout(f); return; }
  // landed on a leftover overlay entry (its overlay was closed by navigating away): skip it
  if (st && st.ov && $('#dialog').hidden && !$('#drawer').classList.contains('open')) history.back();
});

// navigation: direction from a counter kept in history.state, used for the slide direction
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const GECKO = typeof CSS !== 'undefined' && CSS.supports('-moz-appearance', 'none');
function onNav() {
  const st = history.state;
  let dir = navKind; navKind = null;
  if (st && st.n != null) { if (!dir) dir = st.n < navN ? 'back' : 'fwd'; navN = st.n; }
  else { navN = navTop = Math.max(navTop, navN) + 1; history.replaceState({ n: navN }, ''); dir = dir || 'fwd'; }
  try { sessionStorage.setItem('mh3u-db-n', navTop); } catch { /* ignore */ }
  // Gecko (Firefox, Zen) snapshots the whole page for a view transition, long lists included: every navigation stutters
  // there, so it changes pages without the animation
  if (!document.startViewTransition || reduceMotion.matches || !lastHash || GECKO) return route();
  const h = document.documentElement;
  h.classList.toggle('vt-back', dir === 'back'); h.classList.toggle('vt-tab', dir === 'tab');
  document.startViewTransition(() => route());
}
function startApp() {
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  // the home-screen icon opens the start page: go back to where the app was left instead
  if (STANDALONE && !location.hash) { const last = localStorage.getItem(LAST_KEY); if (last && last !== '#/monsters') history.replaceState(null, '', last); }
  if (!history.state || history.state.n == null) history.replaceState({ n: navN = navTop = navTop + 1 }, '');
  else navN = history.state.n;
  startN = navN;
  route();
}

// touch ripple on list rows, drawer items, tabs, toolbar buttons, grid cells and the FAB
const RIPPLE = '.li, #drawer-items a, #tabs button, .tb-btn, .grid a, #fab, .dlg-a button, .chip, .btn';
document.addEventListener('pointerdown', e => {
  if (e.button) return;
  const el = e.target.closest(RIPPLE); if (!el || el.matches('label.li')) return;
  const r = el.getBoundingClientRect(), size = Math.max(r.width, r.height) * (el.classList.contains('tb-btn') ? 1 : 2.2);
  const s = document.createElement('span'); s.className = 'rip';
  const round = el.classList.contains('tb-btn') || el.id === 'fab';
  s.style.cssText = `width:${size}px;height:${size}px;left:${round ? (r.width - size) / 2 : e.clientX - r.left - size / 2}px;top:${round ? (r.height - size) / 2 : e.clientY - r.top - size / 2}px`;
  el.classList.add('rip-host'); el.append(s);
  setTimeout(() => s.remove(), 500);
}, { passive: true });

// gestures: drag the drawer from the left edge (top-level pages) and back closed; on iOS, where an installed
// app has no Back, a swipe from the left edge of an inner page goes back; a horizontal swipe changes tab
const DRAWER = $('#drawer');
let tx = null;
const scrollsX = el => { for (; el && el !== V; el = el.parentElement) if (el.scrollWidth > el.clientWidth + 2 && getComputedStyle(el).overflowX !== 'visible') return true; return false; };
document.addEventListener('touchstart', e => {
  if (e.touches.length !== 1 || !$('#dialog').hidden) { tx = null; return; }
  const t = e.touches[0], open = DRAWER.classList.contains('open');
  tx = { x: t.clientX, y: t.clientY, t: Date.now(), mode: null, open,
    edge: t.clientX < 24 && !open, inDrawer: open, tabs: !$('#tabs').hidden && V.contains(e.target) && !scrollsX(e.target) };
}, { passive: true });
document.addEventListener('touchmove', e => {
  if (!tx) return;
  const t = e.touches[0], dx = t.clientX - tx.x, dy = t.clientY - tx.y;
  if (!tx.mode) {
    if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
    if (Math.abs(dy) > Math.abs(dx)) { tx = null; return; }
    tx.mode = tx.inDrawer ? 'close' : tx.edge && isTop ? 'open' : tx.edge && IOS && STANDALONE ? 'back' : tx.tabs ? 'tab' : null;
    if (!tx.mode) { tx = null; return; }
    if (tx.mode !== 'tab' && tx.mode !== 'back') { DRAWER.classList.add('drag'); $('#scrim').hidden = false; }
  }
  const w = DRAWER.offsetWidth;
  if (tx.mode === 'open' || tx.mode === 'close') {
    const x = tx.mode === 'open' ? Math.min(0, dx - w) : Math.min(0, dx);
    DRAWER.style.transform = `translateX(${x}px)`; $('#scrim').style.opacity = String(1 + x / w);
  } else if (tx.mode === 'back') V.style.transform = `translateX(${Math.max(0, dx)}px)`;
  tx.dx = dx;
}, { passive: true });
document.addEventListener('touchend', () => {
  if (!tx || !tx.mode) { tx = null; return; }
  const { mode, dx = 0 } = tx, fast = Math.abs(dx) / (Date.now() - tx.t) > 0.5, w = DRAWER.offsetWidth;
  DRAWER.classList.remove('drag'); tx = null;
  if (mode === 'open' || mode === 'close') {
    const wantOpen = mode === 'open' ? (dx > w / 2 || (fast && dx > 0)) : !(dx < -w / 3 || (fast && dx < 0));
    DRAWER.style.transform = ''; $('#scrim').style.opacity = '';
    if (wantOpen) openDrawer(true); else { if (mode === 'open') $('#scrim').hidden = true; else openDrawer(false); }
  } else if (mode === 'back') {
    V.style.transform = '';
    if (dx > 80 || (fast && dx > 30)) goBack();
  } else if (mode === 'tab' && (Math.abs(dx) > 90 || (fast && Math.abs(dx) > 40))) {
    const bs = [...$('#tabs').querySelectorAll('button')], i = bs.findIndex(b => b.classList.contains('on')), j = i + (dx < 0 ? 1 : -1);
    if (i >= 0 && bs[j]) bs[j].click();
  }
});

// install: Chrome/Edge/Samsung offer a prompt the Settings page can show; iOS needs Share > Add to Home Screen
let installEvt = null;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; if (location.hash === '#/settings') route(); });
window.addEventListener('appinstalled', () => { installEvt = null; snack(T.installed); });
function installBlock() {
  if (STANDALONE) return '';
  if (installEvt) return secH(T.install) + `<div class="list"><a class="li" id="install-btn">${svg('download', 'ic')}<div class="tx"><div class="nm">${T.installApp}</div><div class="sub">${T.installSub}</div></div></a></div>`;
  if (IOS) return secH(T.install) + `<div class="note">${T.installIOS}</div>`;
  return secH(T.install) + `<div class="note">${T.installOther}</div>`;
}
function bindInstall() {
  const b = $('#install-btn'); if (!b || !installEvt) return;
  b.onclick = async () => { installEvt.prompt(); await installEvt.userChoice.catch(() => {}); installEvt = null; route(); };
}

// ---------------------------------------------------------------- router
const scrollPos = {};
let lastHash = '';
function route() {
  const hash = location.hash || '#/monsters';
  if (lastHash) scrollPos[lastHash] = window.scrollY;
  const parts = hash.slice(2).split('/').map(decodeURIComponent);
  const [page, a, b] = parts;
  route.tab = b;
  $('#searchbar').hidden = true;
  switch (page) {
    case 'monsters': viewMonsters(a); break;
    case 'monster': viewMonster(a, b); break;
    case 'weapons': a ? viewWeaponTree(a) : viewWeapons(); break;
    case 'weapon': viewWeapon(a); break;
    case 'wfilter': viewWeaponFilter(a); break;
    case 'armor': viewArmor(a); break;
    case 'armor-piece': viewArmorPiece(a); break;
    case 'decos': viewDecos(); break;
    case 'deco': viewDeco(a); break;
    case 'skills': viewSkills(); break;
    case 'skill': viewSkill(a); break;
    case 'quests': viewQuests(a); break;
    case 'quest': viewQuest(/^\d+$/.test(a) ? +a : a); break;
    case 'items': viewItems(a); break;
    case 'item': viewItem(a); break;
    case 'combos': viewCombos(); break;
    case 'locations': viewLocations(); break;
    case 'location': viewLocation(a, b); break;
    case 'asb': a ? viewAsb(a, b) : viewAsbList(); break;
    case 'asb-pick': viewAsbPick(a, b); break;
    case 'asb-deco': viewAsbDeco(a, b); break;
    case 'bowgun': a ? viewBowgun(a) : viewBowgunList(); break;
    case 'bowgun-pick': viewBowgunPick(a, b); break;
    case 'setsearch': viewSetSearch(a); break;
    case 'talismans': viewTalismans(a, b); break;
    case 'decor': viewDecor(a); break;
    case 'fleet': viewFleet(a); break;
    case 'farm': viewFarm(a); break;
    case 'kitchen': viewKitchen(a); break;
    case 'chacha': viewChacha(a, b); break;
    case 'shops': viewShops(a); break;
    case 'argosy': viewArgosy(a); break;
    case 'awards': viewAwards(); break;
    case 'moga': viewMoga(a); break;
    case 'award': viewAward(a); break;
    case 'wishlists': viewWishlists(); break;
    case 'wishlist': viewWishlist(a, b); break;
    case 'search': viewSearch(); break;
    case 'settings': viewSettings(); break;
    case 'about': viewAbout(); break;
    default: viewMonsters();
  }
  window.scrollTo(0, scrollPos[hash] || 0);
  lastHash = location.hash || hash; // a view may rewrite its address (the weapon filter drops the type it was opened with)
  try { localStorage.setItem(LAST_KEY, lastHash); } catch { /* private mode */ }
}
window.addEventListener('hashchange', onNav);
startApp();

// offline cache when served over http(s) (file:// already works offline)
// a new version is noticed when the service worker's cache name changes (the build derives it from the content):
// the new worker takes over at once, and a snackbar offers to reload into it
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(reg => {
    // an installed app may stay open for days: look for a new version whenever it comes back to the foreground
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') reg.update().catch(() => {}); });
    reg.addEventListener('updatefound', () => {
      const w = reg.installing;
      if (w) w.addEventListener('statechange', () => { if (w.state === 'activated' && hadController) updateSnack(); });
    });
  }).catch(() => {});
}
const hadController = 'serviceWorker' in navigator && !!navigator.serviceWorker.controller;
function updateSnack() {
  const s = $('#snack');
  s.innerHTML = `${esc(T.newVersion)} <button id="snack-reload">${esc(T.reload)}</button>`;
  s.hidden = false; clearTimeout(snack.t);
  $('#snack-reload').onclick = () => location.reload();
}
