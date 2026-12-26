/**
 * Fortnite Infinite Season 1 — sprite catalog (v44.00+, Dec 5 2026 – Mar 3 2027).
 * Source: fortnite.gg/sprites (∞ S1) + fortniteinsider.gg + spritechecklist.io/org.
 *
 * This season file models the **14 new** Infinite Season 1 families only
 * (Base + Infinite + Frozen). Returning Season 3 Sprites (Water, Ghost,
 * Peeky Peely, Air, Seven, Aura, Zero Point) stay in c7s3 — same convention
 * as Treasure Hunters not re-listing Override sprites. Epic’s “Unvaulted”
 * modifier applies to returning forms and is not a separate collectible row
 * on fortnite.gg’s new-sprite list.
 *
 * Nox also has a special-event “Out of Time” form (listed on fortnite.gg).
 *
 * Summon costs and base drop rates from fortnite.gg; Infinite/Frozen special
 * drop rates are often unpublished (0% placeholders).
 * Icons: https://fortnite.gg/img/x/sprites/icons/...
 */
import type {
  Rarity,
  SpriteEntry,
  SpriteFamily,
  Variant,
} from './sprites'

const ICON_BASE = 'https://fortnite.gg/img/x/sprites/icons'

type InfVariant = 'base' | 'infinite' | 'frozen' | 'out-of-time'

const VARIANT_BONUS: Record<Exclude<InfVariant, 'base'>, string> = {
  infinite:
    'While in Infinite POIs, passively gain Sprite Dust every few seconds',
  frozen: 'Low chance of finding very rare loot in each chest opened',
  'out-of-time':
    'While in Infinite POIs, passively gain Sprite Dust every few seconds',
}

const VARIANT_LABEL: Record<Exclude<InfVariant, 'base'>, string> = {
  infinite: 'Infinite',
  frozen: 'Frozen',
  'out-of-time': 'Out of Time',
}

/** Special-variant summon costs by family rarity (fortnite.gg). */
const SPECIAL_SUMMON: Record<Exclude<Rarity, 'special'>, number> = {
  rare: 1500,
  epic: 1800,
  legendary: 2100,
  mythic: 2400,
}

/** fortnite.gg ∞ S1 catalog order (new families). */
const FAMILIES: SpriteFamily[] = [
  {
    id: 'nox',
    name: 'Nox',
    rarity: 'legendary',
    ability:
      'All cooldown and recharge times are reduced! Reduction increases with each Level Up!',
    summonCost: 100,
    sortOrder: 0,
  },
  {
    id: 'specks',
    name: 'Specks',
    rarity: 'rare',
    ability:
      'Sprites in your inventory gain a percentage of the Sprite XP you gain. Percentage increases with each Level Up!',
    summonCost: 1250,
    sortOrder: 1,
  },
  {
    id: 'stitchup',
    name: 'Stitchup',
    rarity: 'rare',
    ability:
      'All healing effects now heal for more! Bonus increases with each Level Up!',
    summonCost: 1250,
    sortOrder: 2,
  },
  {
    id: 'fixem',
    name: 'Fixem',
    rarity: 'rare',
    ability:
      'Vehicles you ride have extra health and consume fuel more slowly. Extra health increases with each Level Up!',
    summonCost: 1250,
    sortOrder: 3,
  },
  {
    id: 'burdie',
    name: 'Burdie',
    rarity: 'epic',
    ability:
      'Allies near you get a portion of any healing consumable you use. Shared amount increases with each Level Up!',
    summonCost: 1500,
    sortOrder: 4,
  },
  {
    id: 'maddival',
    name: 'Maddival',
    rarity: 'epic',
    ability:
      'Spawns a Shield Bubble Jr. when your Shield breaks. Higher levels extend its duration.',
    summonCost: 1500,
    sortOrder: 5,
  },
  {
    id: 'durrry',
    name: 'Durrry',
    rarity: 'epic',
    ability:
      'Chance to find food when looting containers and food grants bonus healing! Chance increases with each Level Up!',
    summonCost: 1500,
    sortOrder: 6,
  },
  {
    id: 'cammo',
    name: 'Cammo',
    rarity: 'legendary',
    ability:
      'Gain ammo with each Level Up! At max level, each elimination grants ammo!',
    summonCost: 1750,
    sortOrder: 7,
    location: 'Found rarely in Sprite Chests',
  },
  {
    id: 'dirk',
    name: 'Dirk',
    rarity: 'legendary',
    ability:
      'Crouch for a few seconds to become cloaked for a while. Higher levels extend the cloak.',
    summonCost: 1750,
    sortOrder: 8,
  },
  {
    id: 'fin',
    name: 'Fin',
    rarity: 'mythic',
    ability:
      "While you're an Infinite and at max level, you can equip 2 Infinite rarity items. Eliminating other Infinites levels this sprite up to max.",
    summonCost: 2000,
    sortOrder: 9,
  },
  {
    id: 'pepp',
    name: 'Pepp',
    rarity: 'rare',
    ability:
      'When you sprint, gain Spicy for a few seconds. Decreased cooldown with each Level Up!',
    summonCost: 1250,
    sortOrder: 10,
  },
  {
    id: 'chiri',
    name: 'Chiri',
    rarity: 'epic',
    ability:
      'You get revived and revive your allies faster. Revive speed increases with each Level Up!',
    summonCost: 1500,
    sortOrder: 11,
  },
  {
    id: 'snowbud',
    name: 'Snowbud',
    rarity: 'legendary',
    ability: 'Slide faster. The speed boost grows as Snowbud levels up.',
    summonCost: 1750,
    sortOrder: 12,
  },
  {
    id: 'glitch',
    name: 'Glitch',
    rarity: 'mythic',
    ability:
      "Upgrades a random item in the player's inventory with each Level Up!",
    summonCost: 2000,
    sortOrder: 13,
  },
]

/** Live variants + drop rates (%). Special variants often unpublished (0). */
const FAMILY_VARIANTS: Record<string, Partial<Record<InfVariant, number>>> = {
  nox: { base: 0, frozen: 0, 'out-of-time': 0, infinite: 0 },
  specks: { base: 8.75, frozen: 0, infinite: 0 },
  stitchup: { base: 8.75, frozen: 0, infinite: 0 },
  fixem: { base: 8.75, frozen: 0, infinite: 0 },
  burdie: { base: 13.5, frozen: 0, infinite: 0 },
  maddival: { base: 13.5, frozen: 0, infinite: 0 },
  durrry: { base: 13.5, frozen: 0, infinite: 0 },
  cammo: { base: 3.33, frozen: 0, infinite: 0 },
  dirk: { base: 3.33, frozen: 0, infinite: 0 },
  fin: { base: 0.00001, frozen: 0, infinite: 0 },
  pepp: { base: 8.75, frozen: 0, infinite: 0 },
  chiri: { base: 13.5, frozen: 0, infinite: 0 },
  snowbud: { base: 3.33, frozen: 0, infinite: 0 },
  glitch: { base: 1, frozen: 0, infinite: 0 },
}

const ICONS: Record<string, Partial<Record<InfVariant, string>>> = {
  nox: {
    base: 'T_Icon_BR_Creature_Sprite_Nox_L.webp',
    infinite: 'T_Icon_BR_Creature_Sprite_Nox_Infinite_L.webp',
    frozen: 'T_Icon_BR_Creature_Sprite_Nox_Frozen_L.webp',
    'out-of-time': 'T_Icon_BR_Creature_Sprite_Nox_Special_L.webp',
  },
  specks: {
    base: 'T_Icon_BR_Creature_Sprite_Owl_L.webp',
    infinite: 'T_Icon_BR_Creature_Sprite_Owl_Infinite_L.webp',
    frozen: 'T_Icon_BR_Creature_Sprite_Owl_Frozen_L.webp',
  },
  stitchup: {
    base: 'T_Icon_BR_Creature_Sprite_Dr_L.webp',
    infinite: 'T_Icon_BR_Creature_Sprite_Dr_Infinite_L.webp',
    frozen: 'T_Icon_BR_Creature_Sprite_Dr_Frozen_L.webp',
  },
  fixem: {
    base: 'T_Icon_BR_Creature_Sprite_Motorhead_L.webp',
    infinite: 'T_Icon_BR_Creature_Sprite_Motorhead_Infinite_L.webp',
    frozen: 'T_Icon_BR_Creature_Sprite_Motorhead_Frozen_L.webp',
  },
  burdie: {
    base: 'T_Icon_BR_Creature_Sprite_Burdee_L.webp',
    infinite: 'T_Icon_BR_Creature_Sprite_Burdee_Infinite_L.webp',
    frozen: 'T_Icon_BR_Creature_Sprite_Burdee_Frozen_L.webp',
  },
  maddival: {
    base: 'T_Icon_BR_Creature_Sprite_Knight_L.webp',
    infinite: 'T_Icon_BR_Creature_Sprite_Knight_Infinite_L.webp',
    frozen: 'T_Icon_BR_Creature_Sprite_Knight_Frozen_L.webp',
  },
  durrry: {
    base: 'T_Icon_BR_Creature_Sprite_Durr_L.webp',
    infinite: 'T_Icon_BR_Creature_Sprite_Durr_Infinite_L.webp',
    frozen: 'T_Icon_BR_Creature_Sprite_Durr_Frozen_L.webp',
  },
  cammo: {
    base: 'T_Icon_BR_Creature_Sprite_Commando_L.webp',
    infinite: 'T_Icon_BR_Creature_Sprite_Commando_Infinite_L.webp',
    frozen: 'T_Icon_BR_Creature_Sprite_Commando_Frozen_L.webp',
  },
  dirk: {
    base: 'T_Icon_BR_Creature_Sprite_Assassin_L.webp',
    infinite: 'T_Icon_BR_Creature_Sprite_Assassin_Infinite_L.webp',
    frozen: 'T_Icon_BR_Creature_Sprite_Assassin_Frozen_L.webp',
  },
  fin: {
    base: 'T_Icon_BR_Creature_Sprite_Infinity_L.webp',
    infinite: 'T_Icon_BR_Creature_Sprite_Infinity_Infinite_L.webp',
    frozen: 'T_Icon_BR_Creature_Sprite_Infinity_Frozen_L.webp',
  },
  pepp: {
    base: 'T_Icon_BR_Creature_Sprite_Habanero_L.webp',
    infinite: 'T_Icon_BR_Creature_Sprite_Habanero_Infinite_L.webp',
    frozen: 'T_Icon_BR_Creature_Sprite_Habanero_Frozen_L.webp',
  },
  chiri: {
    base: 'T_Icon_BR_Creature_Sprite_Cheer_L.webp',
    infinite: 'T_Icon_BR_Creature_Sprite_Cheer_Infinite_L.webp',
    frozen: 'T_Icon_BR_Creature_Sprite_Cheer_Frozen_L.webp',
  },
  snowbud: {
    base: 'T_Icon_BR_Creature_Sprite_Snowman_L.webp',
    infinite: 'T_Icon_BR_Creature_Sprite_Snowman_Infinite_L.webp',
    frozen: 'T_Icon_BR_Creature_Sprite_Snowman_Frozen_L.webp',
  },
  glitch: {
    base: 'T_Icon_BR_Creature_Sprite_Glitch_L.webp',
    infinite: 'T_Icon_BR_Creature_Sprite_Glitch_Infinite_L.webp',
    frozen: 'T_Icon_BR_Creature_Sprite_Glitch_Frozen_L.webp',
  },
}

function iconUrl(familyId: string, variant: InfVariant): string {
  const file = ICONS[familyId]?.[variant] ?? ICONS[familyId]?.base
  return `${ICON_BASE}/${file ?? 'T_Icon_BR_Creature_Sprite_Infinity_L.webp'}`
}

function displayName(family: SpriteFamily, variant: InfVariant): string {
  if (variant === 'base') return `${family.name} Sprite`
  if (variant === 'out-of-time') return `${family.name} (Out of Time) Sprite`
  return `${VARIANT_LABEL[variant]} ${family.name} Sprite`
}

function buildCatalog(): SpriteEntry[] {
  const entries: SpriteEntry[] = []
  for (const family of FAMILIES) {
    const variants = FAMILY_VARIANTS[family.id]
    if (!variants) continue
    for (const [variant, dropRate] of Object.entries(variants) as [
      InfVariant,
      number,
    ][]) {
      const isBase = variant === 'base'
      const id = isBase ? family.id : `${variant}-${family.id}`
      entries.push({
        id,
        familyId: family.id,
        name: displayName(family, variant),
        variant: variant as Variant,
        rarity: isBase ? family.rarity : 'special',
        familyRarity: family.rarity,
        dropRate,
        ability: family.ability,
        variantBonus: isBase
          ? undefined
          : VARIANT_BONUS[variant as Exclude<InfVariant, 'base'>],
        summonCost: isBase
          ? family.summonCost
          : SPECIAL_SUMMON[family.rarity],
        sortOrder: family.sortOrder,
        imageUrl: iconUrl(family.id, variant),
      })
    }
  }
  return entries
}

export const INF1_FAMILIES = FAMILIES
export const INF1_SPRITES: SpriteEntry[] = buildCatalog()
/** fortnite.gg ∞ S1 column order (Out of Time is Nox-only). */
export const INF1_VARIANT_ORDER: Variant[] = [
  'base',
  'frozen',
  'out-of-time',
  'infinite',
]
