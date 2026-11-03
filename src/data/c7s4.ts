/**
 * Fortnite Chapter 7 Season 4 — Override sprite catalog (launch roster).
 * Source: fortnite.gg + Epic / Polygon / esports.gg (Aug 2026).
 * Variants at launch: Base, Gold, Cheat Master (36 sprites).
 * Nov 2026 update (fortnite.gg season 42 catalog): 27 families, adds Loot Hacker,
 * Bounty Hunter, Trick or Treat and Quack variants (162 sprites). Drop rates are
 * placeholders; summon costs for mid-season families follow the S4 tier table.
 * Icons: https://fortnite.gg/img/x/sprites/icons/...
 */
import type {
  Rarity,
  SpriteEntry,
  SpriteFamily,
  Variant,
} from './sprites'

const ICON_BASE = 'https://fortnite.gg/img/x/sprites/icons'

const VARIANT_BONUS: Record<Exclude<S4Variant, 'base'>, string> = {
  gold: '3× bonus XP from eliminations',
  'cheat-master':
    'All inputs count as correct when entering world cheat codes',
  'loot-hacker': 'Increases chances of spawning items from your Loot Hacks',
  'bounty-hunter':
    'Chance to find sprites when eliminating opponents; only gains Sprite XP from eliminations',
  'trick-or-treat': 'Chance to find candy when opening containers',
  quack: 'Gives 50% Sprite XP to all other Sprites in your inventory',
}

/** Reduced dust costs vs C7S3 (Epic QoL for Override). */
const SPECIAL_SUMMON: Record<Exclude<Rarity, 'special'>, number> = {
  rare: 3000,
  epic: 4500,
  legendary: 7500,
  mythic: 11000,
}

const FAMILIES: SpriteFamily[] = [
  {
    id: 'killswitch',
    name: 'Killswitch',
    rarity: 'epic',
    ability: 'Enter Hangtime with improved accuracy',
    summonCost: 3000,
    sortOrder: 0,
  },
  {
    id: 'crown',
    name: 'Crown',
    rarity: 'mythic',
    ability:
      'Gain extra Crown Wins after a Victory Royale. Level up only by winning matches',
    summonCost: 7500,
    sortOrder: 1,
  },
  {
    id: 'jonesy',
    name: 'Jonesy',
    rarity: 'rare',
    ability:
      'After a short duration, recover some Health or Shield after being damaged',
    summonCost: 100,
    sortOrder: 2,
  },
  {
    id: 'klombo',
    name: 'Klombo',
    rarity: 'mythic',
    ability:
      'Grants random items at each level. Level up only by using Health/Shield consumables',
    summonCost: 7500,
    sortOrder: 3,
    location: 'Very rare find',
  },
  {
    id: 'tails',
    name: 'Tails',
    rarity: 'epic',
    ability: 'Hover with the help of Tails',
    summonCost: 3000,
    sortOrder: 4,
  },
  {
    id: 'sonic',
    name: 'Sonic',
    rarity: 'epic',
    ability: 'Gotta Go Fast! Sprint faster',
    summonCost: 3000,
    sortOrder: 5,
  },
  {
    id: '8-bit',
    name: '8-Bit',
    rarity: 'rare',
    ability:
      'Find an 8-Bit Shotgun in your first chest and gain a score multiplier for it',
    summonCost: 100,
    sortOrder: 6,
  },
  {
    id: 'jackrabbit',
    name: 'Jackrabbit',
    rarity: 'legendary',
    ability: 'Perform another jump while mid-air',
    summonCost: 4500,
    sortOrder: 7,
  },
  {
    id: 'adventure',
    name: 'Adventure',
    rarity: 'rare',
    ability: 'Upgrade a random item in your inventory at each level',
    summonCost: 100,
    sortOrder: 8,
  },
  {
    id: 'shadow',
    name: 'Shadow',
    rarity: 'epic',
    ability:
      'Automatically reload weapons over time, even when unequipped',
    summonCost: 3000,
    sortOrder: 9,
  },
  {
    id: 'bush',
    name: 'Bush',
    rarity: 'rare',
    ability:
      'Spawns a Bush on you after a duration. At max Level, gain a Bush on elimination',
    summonCost: 100,
    sortOrder: 10,
  },
  {
    id: 'storm-scout',
    name: 'Storm Scout',
    rarity: 'rare',
    ability:
      'Applies Overdrive after taking enough Storm damage; at max Level also reveals future storm circles',
    summonCost: 100,
    sortOrder: 11,
  },
  // Added mid-season (Aug–Oct 2026 updates), fortnite.gg catalog order
  {
    id: 'mega-man',
    name: 'Mega Man',
    rarity: 'rare',
    ability:
      'Slip and slide around with reduced friction while Sliding. Slide farther with each Level Up!',
    summonCost: 100,
    sortOrder: 12,
    location: 'Spotted near high and mountainous areas',
  },
  {
    id: 'overshield',
    name: 'Overshield',
    rarity: 'rare',
    ability:
      'Grants overshield, scaling with level.',
    summonCost: 100,
    sortOrder: 13,
    location: 'Spotted near high and mountainous areas',
  },
  {
    id: 'pond',
    name: 'Pond',
    rarity: 'epic',
    ability:
      '(Active) - Jump shortly after landing to trigger a Super Jump, if charges are present. Gain charges over time. Super jump strength increases and cooldown decreases with each Level Up!',
    summonCost: 3000,
    sortOrder: 14,
  },
  {
    id: 'x-ray',
    name: 'X-Ray',
    rarity: 'legendary',
    ability:
      'Periodically mark enemies in an area around you. Mark more often with each Level Up!',
    summonCost: 4500,
    sortOrder: 15,
  },
  {
    id: 'onigiri',
    name: 'Onigiri',
    rarity: 'rare',
    ability:
      'Applies Overdrive after eating or drinking a Consumable. Overdrive lasts longer with each Level Up!',
    summonCost: 100,
    sortOrder: 16,
  },
  {
    id: 'blinky',
    name: 'Blinky',
    rarity: 'legendary',
    ability:
      'Grants cloak for a duration when you take damage. Cloak duration increases with each Level Up!',
    summonCost: 4500,
    sortOrder: 17,
    location: 'Found in the world at nighttime',
  },
  {
    id: 'dumpster-dive',
    name: 'Dumpster Dive',
    rarity: 'epic',
    ability:
      'Food provides bonus healing. Find food when jumping out of hiding props, and a small chance when opening containers. Find better food with each Level Up!',
    summonCost: 3000,
    sortOrder: 18,
  },
  {
    id: 'birthday',
    name: 'Birthday',
    rarity: 'rare',
    ability:
      'Opening chests has a chance to spawn a piece of cake. Eliminations can spawn cake at max level. Chance to spawn cake increases with each Level Up!',
    summonCost: 100,
    sortOrder: 19,
    location: 'Spotted near high and mountainous areas',
  },
  {
    id: 'crash-bandicoot',
    name: 'Crash Bandicoot',
    rarity: 'legendary',
    ability:
      '(Active - Jump In Air) Triggers a whirlwind attack, damaging and knocking back nearby enemies. Damage increases and cooldown decreases with each Level Up!',
    summonCost: 4500,
    sortOrder: 20,
    location: 'Spotted near high and mountainous areas',
  },
  {
    id: 'morgana',
    name: 'Morgana',
    rarity: 'epic',
    ability:
      'Increases the effectiveness of healing items. Healing effectiveness increases with each Level Up!',
    summonCost: 3000,
    sortOrder: 21,
  },
  {
    id: 'spooky-dash',
    name: 'Spooky Dash',
    rarity: 'mythic',
    ability:
      '(Active - Jump In Air) Spooky Dash lets you phase through some objects. Gain charges over time. Charge cooldown decreases with each Level Up!',
    summonCost: 7500,
    sortOrder: 22,
  },
  {
    id: 'the-deer',
    name: 'The Deer',
    rarity: 'legendary',
    ability:
      'Melee attacks deal more damage. Melee attack damage increases with each Level Up!',
    summonCost: 4500,
    sortOrder: 23,
  },
  {
    id: 'vampire',
    name: 'Vampire',
    rarity: 'legendary',
    ability:
      'Recover health when damaging an enemy. Health recovered percent increases with each Level Up!',
    summonCost: 4500,
    sortOrder: 24,
  },
  {
    id: 'honey',
    name: 'Honey',
    rarity: 'epic',
    ability:
      'Chance to spawn bees at the hit location upon dealing damage with a ranged weapon',
    summonCost: 3000,
    sortOrder: 25,
  },
  {
    id: 'one-wish-willow',
    name: 'One Wish Willow',
    rarity: 'mythic',
    ability:
      'Extract other players equipped Sprites when eliminating them. Push everything away when damaged. Gets upset when removed and marks you on the map',
    summonCost: 7500,
    sortOrder: 26,
  },
]

type S4Variant =
  | 'base'
  | 'gold'
  | 'cheat-master'
  | 'loot-hacker'
  | 'bounty-hunter'
  | 'trick-or-treat'
  | 'quack'

/** Drop rates unknown / event-driven at launch — use placeholders. */
const FAMILY_VARIANTS: Record<string, Partial<Record<S4Variant, number>>> = {
  'jonesy': { base: 4, gold: 0.2, 'cheat-master': 0.2, 'loot-hacker': 0.2, 'bounty-hunter': 0.2, 'trick-or-treat': 0.2, quack: 0.2 },
  'adventure': { base: 4, gold: 0.2, 'cheat-master': 0.2, 'loot-hacker': 0.2, 'bounty-hunter': 0.2, 'trick-or-treat': 0.2, quack: 0.2 },
  'bush': { base: 4, gold: 0.2, 'cheat-master': 0.2, 'loot-hacker': 0.2, 'bounty-hunter': 0.2, 'trick-or-treat': 0.2, quack: 0.2 },
  'sonic': { base: 2, gold: 0.12, 'cheat-master': 0.12, 'loot-hacker': 0.12, 'bounty-hunter': 0.12, 'trick-or-treat': 0.12 },
  'tails': { base: 2, gold: 0.12, 'cheat-master': 0.12, 'loot-hacker': 0.12, 'bounty-hunter': 0.12, 'trick-or-treat': 0.12 },
  'shadow': { base: 2, gold: 0.12, 'cheat-master': 0.12, 'loot-hacker': 0.12, 'bounty-hunter': 0.12, 'trick-or-treat': 0.12 },
  '8-bit': { base: 4, gold: 0.2, 'cheat-master': 0.2, 'loot-hacker': 0.2, 'bounty-hunter': 0.2, 'trick-or-treat': 0.2 },
  'jackrabbit': { base: 1, gold: 0.08, 'cheat-master': 0.08, 'loot-hacker': 0.08, 'bounty-hunter': 0.08, 'trick-or-treat': 0.08 },
  'crown': { base: 0.15, gold: 0.02, 'cheat-master': 0.02, 'loot-hacker': 0.02, 'bounty-hunter': 0.02, 'trick-or-treat': 0.02 },
  'killswitch': { base: 1, gold: 0.08, 'cheat-master': 0.08, 'loot-hacker': 0.08, 'bounty-hunter': 0.08, 'trick-or-treat': 0.08 },
  'klombo': { base: 0.15, gold: 0.02, 'cheat-master': 0.02, 'loot-hacker': 0.02, 'bounty-hunter': 0.02, 'trick-or-treat': 0.02, quack: 0.02 },
  'mega-man': { base: 4 },
  'overshield': { base: 4, gold: 0.2, 'cheat-master': 0.2, 'loot-hacker': 0.2, 'bounty-hunter': 0.2, 'trick-or-treat': 0.2 },
  'pond': { base: 2, gold: 0.12, 'cheat-master': 0.12, 'loot-hacker': 0.12, 'bounty-hunter': 0.12, 'trick-or-treat': 0.12 },
  'x-ray': { base: 1, gold: 0.08, 'cheat-master': 0.08, 'loot-hacker': 0.08, 'bounty-hunter': 0.08, 'trick-or-treat': 0.08 },
  'onigiri': { base: 4, gold: 0.2, 'cheat-master': 0.2, 'loot-hacker': 0.2, 'bounty-hunter': 0.2, 'trick-or-treat': 0.2 },
  'storm-scout': { base: 4, gold: 0.2, 'cheat-master': 0.2, 'loot-hacker': 0.2, 'bounty-hunter': 0.2, 'trick-or-treat': 0.2 },
  'blinky': { base: 1, gold: 0.08, 'cheat-master': 0.08, 'loot-hacker': 0.08, 'bounty-hunter': 0.08, 'trick-or-treat': 0.08 },
  'dumpster-dive': { base: 2, gold: 0.12, 'cheat-master': 0.12, 'loot-hacker': 0.12, 'bounty-hunter': 0.12, 'trick-or-treat': 0.12 },
  'birthday': { base: 4, gold: 0.2, 'cheat-master': 0.2, 'loot-hacker': 0.2, 'bounty-hunter': 0.2, 'trick-or-treat': 0.2 },
  'crash-bandicoot': { base: 1, gold: 0.08, 'cheat-master': 0.08, 'loot-hacker': 0.08, 'bounty-hunter': 0.08, 'trick-or-treat': 0.08 },
  'morgana': { base: 2, gold: 0.12, 'cheat-master': 0.12, 'loot-hacker': 0.12, 'bounty-hunter': 0.12, 'trick-or-treat': 0.12 },
  'spooky-dash': { base: 0.15, gold: 0.02, 'cheat-master': 0.02, 'loot-hacker': 0.02, 'bounty-hunter': 0.02, 'trick-or-treat': 0.02, quack: 0.02 },
  'the-deer': { base: 1, gold: 0.08, 'cheat-master': 0.08, 'loot-hacker': 0.08, 'bounty-hunter': 0.08, 'trick-or-treat': 0.08 },
  'vampire': { base: 1, gold: 0.08, 'cheat-master': 0.08, 'loot-hacker': 0.08, 'bounty-hunter': 0.08, 'trick-or-treat': 0.08 },
  'honey': { base: 2, gold: 0.12, 'cheat-master': 0.12, 'loot-hacker': 0.12, 'bounty-hunter': 0.12, 'trick-or-treat': 0.12 },
  'one-wish-willow': { base: 0.15, gold: 0.02, 'cheat-master': 0.02, 'loot-hacker': 0.02, 'bounty-hunter': 0.02, 'trick-or-treat': 0.02 },
}

const ICONS: Record<string, Partial<Record<S4Variant, string>>> = {
  'jonesy': {
    base: 'T_Icon_BR_Creature_Sprite_Jonesy_L.webp',
    gold: 'T_Icon_BR_Creature_Sprite_Jonesy_Gold_L.webp',
    'cheat-master': 'T_Icon_BR_Creature_Sprite_Jonesy_Cheatmaster_L.webp',
    'loot-hacker': 'T_Icon_BR_Creature_Sprite_Jonesy_Hacker_L.webp',
    'bounty-hunter': 'T_Icon_BR_Creature_Sprite_Jonesy_BountyHunter_L.webp',
    'trick-or-treat': 'T_Icon_BR_Creature_Sprite_Jonesy_TrickTreat_L.webp',
    quack: 'T_Icon_BR_Creature_Sprite_Jonesy_Quack_L.webp',
  },
  'adventure': {
    base: 'T_Icon_BR_Creature_Sprite_Dwarf_L.webp',
    gold: 'T_Icon_BR_Creature_Sprite_Dwarf_Gold_L.webp',
    'cheat-master': 'T_Icon_BR_Creature_Sprite_Dwarf_Cheatmaster_L.webp',
    'loot-hacker': 'T_Icon_BR_Creature_Sprite_Dwarf_Hacker_L.webp',
    'bounty-hunter': 'T_Icon_BR_Creature_Sprite_Dwarf_BountyHunter_L.webp',
    'trick-or-treat': 'T_Icon_BR_Creature_Sprite_Dwarf_TrickTreat_L.webp',
    quack: 'T_Icon_BR_Creature_Sprite_Dwarf_Quack_L.webp',
  },
  'bush': {
    base: 'T_Icon_BR_Creature_Sprite_BushRanger_L.webp',
    gold: 'T_Icon_BR_Creature_Sprite_BushRanger_Gold_L.webp',
    'cheat-master': 'T_Icon_BR_Creature_Sprite_BushRanger_Cheatmaster_L.webp',
    'loot-hacker': 'T_Icon_BR_Creature_Sprite_BushRanger_Hacker_L.webp',
    'bounty-hunter': 'T_Icon_BR_Creature_Sprite_BushRanger_BountyHunter_L.webp',
    'trick-or-treat': 'T_Icon_BR_Creature_Sprite_BushRanger_TrickTreat_L.webp',
    quack: 'T_Icon_BR_Creature_Sprite_BushRanger_Quack_L.webp',
  },
  'sonic': {
    base: 'T_Icon_BR_Creature_Sprite_NarrowFlea_Obsidian_L.webp',
    gold: 'T_Icon_BR_Creature_Sprite_NarrowFlea_Obsidian_Gold_L.webp',
    'cheat-master': 'T_Icon_BR_Creature_Sprite_NarrowFlea_Obsidian_Cheatmaster_L.webp',
    'loot-hacker': 'T_Icon_BR_Creature_Sprite_NarrowFlea_Hacker_L.webp',
    'bounty-hunter': 'T_Icon_BR_Creature_Sprite_NarrowFlea_BountyHunter_L.webp',
    'trick-or-treat': 'T_Icon_BR_Creature_Sprite_NarrowFlea_TrickTreat_L.webp',
  },
  'tails': {
    base: 'T_Icon_BR_Creature_Sprite_NarrowFlea_Monkey_L.webp',
    gold: 'T_Icon_BR_Creature_Sprite_NarrowFlea_Monkey_Gold_L.webp',
    'cheat-master': 'T_Icon_BR_Creature_Sprite_NarrowFlea_Monkey_Cheatmaster_L.webp',
    'loot-hacker': 'T_Icon_BR_Creature_Sprite_NarrowFlea_Monkey_Hacker_L.webp',
    'bounty-hunter': 'T_Icon_BR_Creature_Sprite_NarrowFleaMonkey_BountyHunter_L.webp',
    'trick-or-treat': 'T_Icon_BR_Creature_Sprite_NarrowFleaMonkey_TrickTreat_L.webp',
  },
  'shadow': {
    base: 'T_Icon_BR_Creature_Sprite_NarrowFlea_Scribe_L.webp',
    gold: 'T_Icon_BR_Creature_Sprite_NarrowFlea_Scribe_Gold_L.webp',
    'cheat-master': 'T_Icon_BR_Creature_Sprite_NarrowFlea_Scribe_Cheatmaster_L.webp',
    'loot-hacker': 'T_Icon_BR_Creature_Sprite_ReloadOverTime_Hacker_L.webp',
    'bounty-hunter': 'T_Icon_BR_Creature_Sprite_ReloadOverTime_BountyHunter_L.webp',
    'trick-or-treat': 'T_Icon_BR_Creature_Sprite_ReloadOverTime_TrickTreat_L.webp',
  },
  '8-bit': {
    base: 'T_Icon_BR_Creature_Sprite_EightBitBlaster_L.webp',
    gold: 'T_Icon_BR_Creature_Sprite_EightBitBlaster_Gold_L.webp',
    'cheat-master': 'T_Icon_BR_Creature_Sprite_EightBitBlaster_Cheatmaster_L.webp',
    'loot-hacker': 'T_Icon_BR_Creature_Sprite_EightBitBlaster_Hacker_L.webp',
    'bounty-hunter': 'T_Icon_BR_Creature_Sprite_8BitBlaster_BountyHunter_L.webp',
    'trick-or-treat': 'T_Icon_BR_Creature_Sprite_8BitBlaster_TrickTreat_L.webp',
  },
  'jackrabbit': {
    base: 'T_Icon_BR_Creature_Sprite_JazzJackrabbit_L.webp',
    gold: 'T_Icon_BR_Creature_Sprite_JazzJackrabbit_Gold_L.webp',
    'cheat-master': 'T_Icon_BR_Creature_Sprite_JazzJackrabbit_Cheatmaster_L.webp',
    'loot-hacker': 'T_Icon_BR_Creature_Sprite_DoubleJump_Hacker_L.webp',
    'bounty-hunter': 'T_Icon_BR_Creature_Sprite_DoubleJump_BountyHunter_L.webp',
    'trick-or-treat': 'T_Icon_BR_Creature_Sprite_DoubleJump_TrickTreat_L.webp',
  },
  'crown': {
    base: 'T_Icon_BR_Creature_Sprite_Crown_L.webp',
    gold: 'T_Icon_BR_Creature_Sprite_Crown_Gold_L.webp',
    'cheat-master': 'T_Icon_BR_Creature_Sprite_Crown_Cheatmaster_L.webp',
    'loot-hacker': 'T_Icon_BR_Creature_Sprite_Crown_Hacker_L.webp',
    'bounty-hunter': 'T_Icon_BR_Creature_Sprite_Crown_BountyHunter_L.webp',
    'trick-or-treat': 'T_Icon_BR_Creature_Sprite_Crown_TrickTreat_L.webp',
  },
  'killswitch': {
    base: 'T_Icon_BR_Creature_Sprite_Killswitch_L.webp',
    gold: 'T_Icon_BR_Creature_Sprite_Killswitch_Gold_L.webp',
    'cheat-master': 'T_Icon_BR_Creature_Sprite_Killswitch_Cheatmaster_L.webp',
    'loot-hacker': 'T_Icon_BR_Creature_Sprite_Killswitch_Hacker_L.webp',
    'bounty-hunter': 'T_Icon_BR_Creature_Sprite_Killswitch_BountyHunter_L.webp',
    'trick-or-treat': 'T_Icon_BR_Creature_Sprite_Killswitch_TrickTreat_L.webp',
  },
  'klombo': {
    base: 'T_Icon_BR_Creature_Sprite_Klombo_L.webp',
    gold: 'T_Icon_BR_Creature_Sprite_Klombo_Gold_L.webp',
    'cheat-master': 'T_Icon_BR_Creature_Sprite_Klombo_Cheatmaster_L.webp',
    'loot-hacker': 'T_Icon_BR_Creature_Sprite_Klombo_Hacker_L.webp',
    'bounty-hunter': 'T_Icon_BR_Creature_Sprite_Klombo_BountyHunter_L.webp',
    'trick-or-treat': 'T_Icon_BR_Creature_Sprite_Klombo_TrickTreat_L.webp',
    quack: 'T_Icon_BR_Creature_Sprite_Klombo_Quack_L.webp',
  },
  'mega-man': {
    base: 'T_Icon_BR_Creature_Sprite_ImprovedSlide_L.webp',
  },
  'overshield': {
    base: 'T_Icon_BR_Creature_Sprite_Overshield_L.webp',
    gold: 'T_Icon_BR_Creature_Sprite_Overshield_Gold_L.webp',
    'cheat-master': 'T_Icon_BR_Creature_Sprite_Overshield_Cheatmaster_L.webp',
    'loot-hacker': 'T_Icon_BR_Creature_Sprite_Overshield_Hacker_L.webp',
    'bounty-hunter': 'T_Icon_BR_Creature_Sprite_Overshield_BountyHunter_L.webp',
    'trick-or-treat': 'T_Icon_BR_Creature_Sprite_Overshield_TrickTreat_L.webp',
  },
  'pond': {
    base: 'T_Icon_BR_Creature_Sprite_WinnerA_L.webp',
    gold: 'T_Icon_BR_Creature_Sprite_WinnerA_Gold_L.webp',
    'cheat-master': 'T_Icon_BR_Creature_Sprite_WinnerA_Cheatmaster_L.webp',
    'loot-hacker': 'T_Icon_BR_Creature_Sprite_WinnerA_Hacker_L.webp',
    'bounty-hunter': 'T_Icon_BR_Creature_Sprite_WinnerA_BountyHunter_L.webp',
    'trick-or-treat': 'T_Icon_BR_Creature_Sprite_WinnerA_TrickTreat_L.webp',
  },
  'x-ray': {
    base: 'T_Icon_BR_Creature_Sprite_WinnerB_L.webp',
    gold: 'T_Icon_BR_Creature_Sprite_WinnerB_Gold_L.webp',
    'cheat-master': 'T_Icon_BR_Creature_Sprite_WinnerB_Cheatmaster_L.webp',
    'loot-hacker': 'T_Icon_BR_Creature_Sprite_WinnerB_Hacker_L.webp',
    'bounty-hunter': 'T_Icon_BR_Creature_Sprite_WinnerB_BountyHunter_L.webp',
    'trick-or-treat': 'T_Icon_BR_Creature_Sprite_WinnerB_TrickTreat_L.webp',
  },
  'onigiri': {
    base: 'T_Icon_BR_Creature_Sprite_WinnerC_L.webp',
    gold: 'T_Icon_BR_Creature_Sprite_WinnerC_Gold_L.webp',
    'cheat-master': 'T_Icon_BR_Creature_Sprite_WinnerC_Cheatmaster_L.webp',
    'loot-hacker': 'T_Icon_BR_Creature_Sprite_WinnerC_Hacker_L.webp',
    'bounty-hunter': 'T_Icon_BR_Creature_Sprite_WinnerC_BountyHunter_L.webp',
    'trick-or-treat': 'T_Icon_BR_Creature_Sprite_WinnerC_TrickTreat_L.webp',
  },
  'storm-scout': {
    base: 'T_Icon_BR_Creature_Sprite_StormScout_L.webp',
    gold: 'T_Icon_BR_Creature_Sprite_StormScout_Gold_L.webp',
    'cheat-master': 'T_Icon_BR_Creature_Sprite_StormScout_Cheatmaster_L.webp',
    'loot-hacker': 'T_Icon_BR_Creature_Sprite_StormScout_Hacker_L.webp',
    'bounty-hunter': 'T_Icon_BR_Creature_Sprite_StormScout_BountyHunter_L.webp',
    'trick-or-treat': 'T_Icon_BR_Creature_Sprite_StormScout_TrickTreat_L.webp',
  },
  'blinky': {
    base: 'T_Icon_BR_Creature_Sprite_GhostDamage_L.webp',
    gold: 'T_Icon_BR_Creature_Sprite_GhostDamage_Gold_L.webp',
    'cheat-master': 'T_Icon_BR_Creature_Sprite_GhostDamage_Cheatmaster_L.webp',
    'loot-hacker': 'T_Icon_BR_Creature_Sprite_GhostDamage_Hacker_L.webp',
    'bounty-hunter': 'T_Icon_BR_Creature_Sprite_GhostDamage_BountyHunter_L.webp',
    'trick-or-treat': 'T_Icon_BR_Creature_Sprite_GhostDamage_TrickTreat_L.webp',
  },
  'dumpster-dive': {
    base: 'T_Icon_BR_Creature_Sprite_WinnerD_L.webp',
    gold: 'T_Icon_BR_Creature_Sprite_WinnerD_Gold_L.webp',
    'cheat-master': 'T_Icon_BR_Creature_Sprite_WinnerD_Cheatmaster_L.webp',
    'loot-hacker': 'T_Icon_BR_Creature_Sprite_WinnerD_Hacker_L.webp',
    'bounty-hunter': 'T_Icon_BR_Creature_Sprite_WinnerD_BountyHunter_L.webp',
    'trick-or-treat': 'T_Icon_BR_Creature_Sprite_WinnerD_TrickTreat_L.webp',
  },
  'birthday': {
    base: 'T_Icon_BR_Creature_Sprite_Birthday_L.webp',
    gold: 'T_Icon_BR_Creature_Sprite_Birthday_Gold_L.webp',
    'cheat-master': 'T_Icon_BR_Creature_Sprite_Birthday_Cheatmaster_L.webp',
    'loot-hacker': 'T_Icon_BR_Creature_Sprite_Birthday_Hacker_L.webp',
    'bounty-hunter': 'T_Icon_BR_Creature_Sprite_Birthday_BountyHunter_L.webp',
    'trick-or-treat': 'T_Icon_BR_Creature_Sprite_Birthday_TrickTreat_L.webp',
  },
  'crash-bandicoot': {
    base: 'T_Icon_BR_Creature_Sprite_BodySlam_L.webp',
    gold: 'T_Icon_BR_Creature_Sprite_BodySlam_Gold_L.webp',
    'cheat-master': 'T_Icon_BR_Creature_Sprite_BodySlam_Cheatmaster_L.webp',
    'loot-hacker': 'T_Icon_BR_Creature_Sprite_BodySlam_Hacker_L.webp',
    'bounty-hunter': 'T_Icon_BR_Creature_Sprite_BodySlam_BountyHunter_L.webp',
    'trick-or-treat': 'T_Icon_BR_Creature_Sprite_BodySlam_TrickTreat_L.webp',
  },
  'morgana': {
    base: 'T_Icon_BR_Creature_Sprite_IncreaseHeals_L.webp',
    gold: 'T_Icon_BR_Creature_Sprite_IncreaseHeals_Gold_L.webp',
    'cheat-master': 'T_Icon_BR_Creature_Sprite_IncreaseHeals_Cheatmaster_L.webp',
    'loot-hacker': 'T_Icon_BR_Creature_Sprite_IncreaseHeals_Hacker_L.webp',
    'bounty-hunter': 'T_Icon_BR_Creature_Sprite_IncreaseHeals_BountyHunter_L.webp',
    'trick-or-treat': 'T_Icon_BR_Creature_Sprite_IncreaseHeals_TrickTreat_L.webp',
  },
  'spooky-dash': {
    base: 'T_Icon_BR_Creature_Sprite_PhaseDash_L.webp',
    gold: 'T_Icon_BR_Creature_Sprite_PhaseDash_Gold_L.webp',
    'cheat-master': 'T_Icon_BR_Creature_Sprite_PhaseDash_Cheatmaster_L.webp',
    'loot-hacker': 'T_Icon_BR_Creature_Sprite_PhaseDash_Hacker_L.webp',
    'bounty-hunter': 'T_Icon_BR_Creature_Sprite_PhaseDash_BountyHunter_L.webp',
    'trick-or-treat': 'T_Icon_BR_Creature_Sprite_PhaseDash_TrickTreat_L.webp',
    quack: 'T_Icon_BR_Creature_Sprite_PhaseDash_Quack_L.webp',
  },
  'the-deer': {
    base: 'T_Icon_BR_Creature_Sprite_IncreasedMelee_L.webp',
    gold: 'T_Icon_BR_Creature_Sprite_IncreasedMelee_Gold_L.webp',
    'cheat-master': 'T_Icon_BR_Creature_Sprite_IncreasedMelee_Cheatmaster_L.webp',
    'loot-hacker': 'T_Icon_BR_Creature_Sprite_IncreasedMelee_Hacker_L.webp',
    'bounty-hunter': 'T_Icon_BR_Creature_Sprite_IncreasedMelee_BountyHunter_L.webp',
    'trick-or-treat': 'T_Icon_BR_Creature_Sprite_IncreasedMelee_TrickTreat_L.webp',
  },
  'vampire': {
    base: 'T_Icon_BR_Creature_Sprite_HealthSiphon_L.webp',
    gold: 'T_Icon_BR_Creature_Sprite_HealthSiphon_Gold_L.webp',
    'cheat-master': 'T_Icon_BR_Creature_Sprite_HealthSiphon_Cheatmaster_L.webp',
    'loot-hacker': 'T_Icon_BR_Creature_Sprite_HealthSiphon_Hacker_L.webp',
    'bounty-hunter': 'T_Icon_BR_Creature_Sprite_HealthSiphon_BountyHunter_L.webp',
    'trick-or-treat': 'T_Icon_BR_Creature_Sprite_HealthSiphon_TrickTreat_L.webp',
  },
  'honey': {
    base: 'T_Icon_BR_Creature_Sprite_WinnerE_L.webp',
    gold: 'T_Icon_BR_Creature_Sprite_WinnerE_Gold_L.webp',
    'cheat-master': 'T_Icon_BR_Creature_Sprite_WinnerE_Cheatmaster_L.webp',
    'loot-hacker': 'T_Icon_BR_Creature_Sprite_WinnerE_Hacker_L.webp',
    'bounty-hunter': 'T_Icon_BR_Creature_Sprite_WinnerE_BountyHunter_L.webp',
    'trick-or-treat': 'T_Icon_BR_Creature_Sprite_WinnerE_TrickTreat_L.webp',
  },
  'one-wish-willow': {
    base: 'T_Icon_BR_Creature_Sprite_CargoLying_L.webp',
    gold: 'T_Icon_BR_Creature_Sprite_CargoLying_Gold_L.webp',
    'cheat-master': 'T_Icon_BR_Creature_Sprite_CargoLying_Cheatmaster_L.webp',
    'loot-hacker': 'T_Icon_BR_Creature_Sprite_CargoLying_Hacker_L.webp',
    'bounty-hunter': 'T_Icon_BR_Creature_Sprite_CargoLying_BountyHunter_L.webp',
    'trick-or-treat': 'T_Icon_BR_Creature_Sprite_CargoLying_TrickTreat_L.webp',
  },
}

const VARIANT_LABEL: Record<Exclude<S4Variant, 'base'>, string> = {
  gold: 'Gold',
  'cheat-master': 'Cheat Master',
  'loot-hacker': 'Loot Hacker',
  'bounty-hunter': 'Bounty Hunter',
  'trick-or-treat': 'Trick or Treat',
  quack: 'Quack',
}

function capitalizeVariant(v: Exclude<S4Variant, 'base'>): string {
  return VARIANT_LABEL[v]
}

function iconUrl(familyId: string, variant: S4Variant): string {
  const file = ICONS[familyId]?.[variant] ?? ICONS[familyId]?.base
  return file
    ? `${ICON_BASE}/${file}`
    : `${ICON_BASE}/T_Icon_BR_Creature_Sprite_JazzJackrabbit_L.webp`
}

function buildCatalog(): SpriteEntry[] {
  const entries: SpriteEntry[] = []
  for (const family of FAMILIES) {
    const variants = FAMILY_VARIANTS[family.id]
    if (!variants) continue
    for (const [variant, dropRate] of Object.entries(variants) as [
      S4Variant,
      number,
    ][]) {
      const isBase = variant === 'base'
      const id = isBase ? family.id : `${variant}-${family.id}`
      const name = isBase
        ? `${family.name} Sprite`
        : `${capitalizeVariant(variant as Exclude<S4Variant, 'base'>)} ${family.name} Sprite`
      const rarity: Rarity = isBase ? family.rarity : 'special'
      const summonCost = isBase
        ? family.summonCost
        : SPECIAL_SUMMON[family.rarity]
      entries.push({
        id,
        familyId: family.id,
        name,
        variant: variant as Variant,
        rarity,
        familyRarity: family.rarity,
        dropRate,
        ability: family.ability,
        variantBonus: isBase ? undefined : VARIANT_BONUS[variant as Exclude<S4Variant, 'base'>],
        summonCost,
        sortOrder: family.sortOrder,
        imageUrl: iconUrl(family.id, variant),
      })
    }
  }
  return entries
}

export const C7S4_FAMILIES = FAMILIES
export const C7S4_SPRITES: SpriteEntry[] = buildCatalog()
export const C7S4_VARIANT_ORDER: Variant[] = [
  'base',
  'gold',
  'cheat-master',
  'loot-hacker',
  'bounty-hunter',
  'trick-or-treat',
  'quack',
]
