/**
 * Fortnite Chapter 7 mini-season — Treasure Hunters sprite catalog (v43.00, Nov 1 2026).
 * Source: fortnite.gg/sprites (season "C7 MS") + Polygon / Epic patch coverage.
 * Released at launch: 12 families, Base + Fortune variants (22 sprites).
 * Not yet obtainable (left out until released): every Cursed variant and all
 * Lil' Uzi Vert Jr. entries.
 * Drop rates and summon costs are placeholders (Epic has not published them);
 * costs follow the C7S4 tier table.
 * Icons: https://fortnite.gg/img/x/sprites/icons/...
 */
import type {
  Rarity,
  SpriteEntry,
  SpriteFamily,
  Variant,
} from './sprites'

const ICON_BASE = 'https://fortnite.gg/img/x/sprites/icons'

type MSVariant = 'base' | 'fortune'

const VARIANT_BONUS: Record<Exclude<MSVariant, 'base'>, string> = {
  fortune: 'Reveals nearby Chests',
}

const SPECIAL_SUMMON: Record<Exclude<Rarity, 'special'>, number> = {
  rare: 3000,
  epic: 4500,
  legendary: 7500,
  mythic: 11000,
}

/** fortnite.gg catalog order (C7 MS). */
const FAMILIES: SpriteFamily[] = [
  {
    id: 'halfpeeld',
    name: "Halfpeel'd",
    rarity: 'rare',
    ability:
      'Marks eliminations on the map. Effect radius increases with each level up!',
    summonCost: 100,
    sortOrder: 0,
  },
  {
    id: 're-pete',
    name: 'Re-Pete',
    rarity: 'rare',
    ability:
      'Increases reload speed, with a chance that reloading refunds ammo. Reload faster and higher chance of ammo refunds with each Level Up!',
    summonCost: 100,
    sortOrder: 1,
  },
  {
    id: 'barry-ofish',
    name: "Barry O'Fish",
    rarity: 'rare',
    ability:
      'Reduces tactical sprint stamina drain when in water. Gain Slap at max level!',
    summonCost: 100,
    sortOrder: 2,
  },
  {
    id: 'wayfinder',
    name: 'Wayfinder',
    rarity: 'rare',
    ability:
      'Reveals Sprites nearby and grants more items when opening Buried Chests. Sprite detection radius increases with each Level Up!',
    summonCost: 100,
    sortOrder: 3,
  },
  {
    id: 'chester',
    name: 'Chester',
    rarity: 'epic',
    ability:
      'Grants a chance to spawn extra loot from Treasure Chests and nullifies fall damage. Increased chance of spawning an extra loot item with each Level Up!',
    summonCost: 3000,
    sortOrder: 4,
  },
  {
    id: 'kelper',
    name: 'Kelper',
    rarity: 'epic',
    ability:
      'Restores health over time when in water. Increased amount of health with each Level Up!',
    summonCost: 3000,
    sortOrder: 5,
  },
  {
    id: 'exmarks',
    name: 'Exmarks',
    rarity: 'epic',
    ability:
      'Reveals Treasure Maps and Wanted Posters. Spawns a Treasure Map at Max Level!',
    summonCost: 3000,
    sortOrder: 6,
  },
  {
    id: 'lil-squibbly',
    name: "Lil' Squibbly",
    rarity: 'epic',
    ability:
      'Jumping into a fishing hole fishes it and gives some bonus loot. Get more loot as you level up.',
    summonCost: 3000,
    sortOrder: 7,
  },
  {
    id: 'lil-flacko',
    name: "Lil' Flacko",
    rarity: 'legendary',
    ability:
      'Creates a small shockwave on landing, knocking back enemies. Increased knockback strength with each Level Up!',
    summonCost: 4500,
    sortOrder: 8,
  },
  {
    id: 'plundarrgh',
    name: 'Plundarrgh',
    rarity: 'mythic',
    ability:
      'Opening Chest grants increased pickaxe speed and movement speed.',
    summonCost: 7500,
    sortOrder: 9,
  },
  {
    id: 'transponder-snail',
    name: 'Transponder Snail',
    rarity: 'legendary',
    ability:
      'Grants extra resources on pickup, with Teammates who also have this Sprite equipped receiving some extra resources as well! Increased amount of resources received at each Level Up!',
    summonCost: 4500,
    sortOrder: 10,
  },
  {
    id: 'sweet-dreams',
    name: 'Sweet Dreams',
    rarity: 'mythic',
    ability:
      'Grants a random item at each level, exploding with Mythic loot at Max Level. Loot value increases at each Level Up!',
    summonCost: 7500,
    sortOrder: 11,
  },
]

const FAMILY_VARIANTS: Record<string, Partial<Record<MSVariant, number>>> = {
  'halfpeeld': { base: 4, fortune: 0.2 },
  're-pete': { base: 4, fortune: 0.2 },
  'barry-ofish': { base: 4, fortune: 0.2 },
  'wayfinder': { base: 4, fortune: 0.2 },
  'chester': { base: 2, fortune: 0.12 },
  'kelper': { base: 2, fortune: 0.12 },
  'exmarks': { base: 2, fortune: 0.12 },
  'lil-squibbly': { base: 2, fortune: 0.12 },
  'lil-flacko': { base: 1, fortune: 0.08 },
  'plundarrgh': { base: 0.15, fortune: 0.02 },
  'transponder-snail': { base: 1 },
  'sweet-dreams': { base: 0.15 },
}

const ICONS: Record<string, Partial<Record<MSVariant, string>>> = {
  'halfpeeld': {
    base: 'T_Icon_BR_Creature_Sprite_PeelyBones_L.webp',
    fortune: 'T_Icon_BR_Creature_Sprite_PeelyBones_Jeweled_L.webp',
  },
  're-pete': {
    base: 'T_Icon_BR_Creature_Sprite_Parrot_L.webp',
    fortune: 'T_Icon_BR_Creature_Sprite_Parrot_Jeweled_L.webp',
  },
  'barry-ofish': {
    base: 'T_Icon_BR_Creature_Sprite_BarrelOfFish_L.webp',
    fortune: 'T_Icon_BR_Creature_Sprite_BarrelOfFish_Jeweled_L.webp',
  },
  'wayfinder': {
    base: 'T_Icon_BR_Creature_Sprite_Compass_L.webp',
    fortune: 'T_Icon_BR_Creature_Sprite_Compass_Jeweled_L.webp',
  },
  'chester': {
    base: 'T_Icon_BR_Creature_Sprite_TreasureChest_L.webp',
    fortune: 'T_Icon_BR_Creature_Sprite_TreasureChest_Jeweled_L.webp',
  },
  'kelper': {
    base: 'T_Icon_BR_Creature_Sprite_UnbotheredFish_L.webp',
    fortune: 'T_Icon_BR_Creature_Sprite_UnbotheredFish_Jeweled_L.webp',
  },
  'exmarks': {
    base: 'T_Icon_BR_Creature_Sprite_TreasureMap_L.webp',
    fortune: 'T_Icon_BR_Creature_Sprite_TreasureMap_Jeweled_L.webp',
  },
  'lil-squibbly': {
    base: 'T_Icon_BR_Creature_Sprite_SquibblySprite_L.webp',
    fortune: 'T_Icon_BR_Creature_Sprite_SquibblySprite_Jeweled_L.webp',
  },
  'lil-flacko': {
    base: 'T_Icon_BR_Creature_Sprite_PlaymakerBrewery_L.webp',
    fortune: 'T_Icon_BR_Creature_Sprite_PlaymakerBrewery_Jeweled_L.webp',
  },
  'plundarrgh': {
    base: 'T_Icon_BR_Creature_Sprite_CoinPile_L.webp',
    fortune: 'T_Icon_BR_Creature_Sprite_CoinPile_Jeweled_L.webp',
  },
  'transponder-snail': {
    base: 'T_Icon_BR_Creature_Sprite_FeedJet_L.webp',
  },
  'sweet-dreams': {
    base: 'T_Icon_BR_Creature_Sprite_StarLight_L.webp',
  },
}

function iconUrl(familyId: string, variant: MSVariant): string {
  const file = ICONS[familyId]?.[variant] ?? ICONS[familyId]?.base
  return `${ICON_BASE}/${file ?? 'T_Icon_BR_Creature_Sprite_TreasureChest_L.webp'}`
}

function buildCatalog(): SpriteEntry[] {
  const entries: SpriteEntry[] = []
  for (const family of FAMILIES) {
    const variants = FAMILY_VARIANTS[family.id]
    if (!variants) continue
    for (const [variant, dropRate] of Object.entries(variants) as [
      MSVariant,
      number,
    ][]) {
      const isBase = variant === 'base'
      const id = isBase ? family.id : `${variant}-${family.id}`
      const name = isBase
        ? `${family.name} Sprite`
        : `Fortune ${family.name} Sprite`
      entries.push({
        id,
        familyId: family.id,
        name,
        variant: variant as Variant,
        rarity: isBase ? family.rarity : 'special',
        familyRarity: family.rarity,
        dropRate,
        ability: family.ability,
        variantBonus: isBase ? undefined : VARIANT_BONUS[variant as 'fortune'],
        summonCost: isBase ? family.summonCost : SPECIAL_SUMMON[family.rarity],
        sortOrder: family.sortOrder,
        imageUrl: iconUrl(family.id, variant),
      })
    }
  }
  return entries
}

export const C7MS_FAMILIES = FAMILIES
export const C7MS_SPRITES: SpriteEntry[] = buildCatalog()
export const C7MS_VARIANT_ORDER: Variant[] = ['base', 'fortune']
