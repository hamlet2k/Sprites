/**
 * Fortnite Chapter 7 mini-season — Treasure Hunters sprite catalog
 * (v43.00–v43.xx, Nov 1 – Dec 5 2026).
 * Source: fortnite.gg/sprites (season "C7 MS") + theclick.gg tracker (59 forms /
 * 17 families) + lootprism.com cursed list + spritesvault.com dust costs.
 * Released roster: Base + Fortune + Cursed + Gold where applicable.
 * Transponder Snail, Sweet Dreams, and Zee are Base-only.
 * Drop rates: Sprite Chest % from fortnite.gg when published; otherwise
 * tier placeholders. Summon costs from fortnite.gg / spritesvault game data.
 * Icons: https://fortnite.gg/img/x/sprites/icons/...
 */
import type {
  Rarity,
  SpriteEntry,
  SpriteFamily,
  Variant,
} from './sprites'

const ICON_BASE = 'https://fortnite.gg/img/x/sprites/icons'

type MSVariant = 'base' | 'fortune' | 'cursed' | 'gold'

const VARIANT_BONUS: Record<Exclude<MSVariant, 'base'>, string> = {
  fortune: 'Reveals nearby Chests',
  cursed:
    'Increases chance of finding rare Sprite variants, but water damages you',
  gold: '3× bonus XP from eliminations',
}

const VARIANT_LABEL: Record<Exclude<MSVariant, 'base'>, string> = {
  fortune: 'Fortune',
  cursed: 'Cursed',
  gold: 'Gold',
}

/** Special-variant summon costs (Fortune / Cursed / Gold) by family rarity. */
const SPECIAL_SUMMON: Record<Exclude<Rarity, 'special'>, number> = {
  rare: 1500,
  epic: 1800,
  legendary: 2100,
  mythic: 2500,
}

/** fortnite.gg catalog order (C7 MS). */
const FAMILIES: SpriteFamily[] = [
  {
    id: 'halfpeeld',
    name: "Halfpeel'd",
    rarity: 'rare',
    ability:
      'Marks eliminations on the map. Effect radius increases with each level up!',
    summonCost: 1250,
    sortOrder: 0,
  },
  {
    id: 're-pete',
    name: 'Re-Pete',
    rarity: 'rare',
    ability:
      'Increases reload speed, with a chance that reloading refunds ammo. Reload faster and higher chance of ammo refunds with each Level Up!',
    summonCost: 1250,
    sortOrder: 1,
  },
  {
    id: 'barry-ofish',
    name: "Barry O'Fish",
    rarity: 'rare',
    ability:
      'Reduces tactical sprint stamina drain when in water. Gain Slap at max level!',
    summonCost: 1250,
    sortOrder: 2,
  },
  {
    id: 'wayfinder',
    name: 'Wayfinder',
    rarity: 'rare',
    ability:
      'Reveals Sprites nearby and grants more items when opening Buried Chests. Sprite detection radius increases with each Level Up!',
    summonCost: 1250,
    sortOrder: 3,
  },
  {
    id: 'chester',
    name: 'Chester',
    rarity: 'epic',
    ability:
      'Grants a chance to spawn extra loot from Treasure Chests and nullifies fall damage. Increased chance of spawning an extra loot item with each Level Up!',
    summonCost: 1500,
    sortOrder: 4,
  },
  {
    id: 'kelper',
    name: 'Kelper',
    rarity: 'epic',
    ability:
      'Restores health over time when in water. Increased amount of health with each Level Up!',
    summonCost: 1500,
    sortOrder: 5,
  },
  {
    id: 'exmarks',
    name: 'Exmarks',
    rarity: 'epic',
    ability:
      'Reveals Treasure Maps and Wanted Posters. Spawns a Treasure Map at Max Level!',
    summonCost: 1500,
    sortOrder: 6,
  },
  {
    id: 'lil-squibbly',
    name: "Lil' Squibbly",
    rarity: 'epic',
    ability:
      'Jumping into a fishing hole fishes it and gives some bonus loot. Get more loot as you level up.',
    summonCost: 1500,
    sortOrder: 7,
  },
  {
    id: 'transponder-snail',
    name: 'Transponder Snail',
    rarity: 'legendary',
    ability:
      'Grants extra resources on pickup, with Teammates who also have this Sprite equipped receiving some extra resources as well! Increased amount of resources received at each Level Up!',
    summonCost: 1750,
    sortOrder: 8,
  },
  {
    id: 'lil-flacko',
    name: "Lil' Flacko",
    rarity: 'legendary',
    ability:
      'Creates a small shockwave on landing, knocking back enemies. Increased knockback strength with each Level Up!',
    summonCost: 1750,
    sortOrder: 9,
  },
  {
    id: 'lil-uzi-vert-jr',
    name: "Lil' Uzi Vert Jr.",
    rarity: 'legendary',
    ability:
      'Generates a Chug Splash effect when restoring shields. Decreased cooldown with each Level Up!',
    summonCost: 1750,
    sortOrder: 10,
  },
  {
    id: 'plundarrgh',
    name: 'Plundarrgh',
    rarity: 'mythic',
    ability:
      'Opening Chest grants increased pickaxe speed and movement speed. Increased duration with each Level Up!',
    summonCost: 2000,
    sortOrder: 11,
  },
  {
    id: 'sweet-dreams',
    name: 'Sweet Dreams',
    rarity: 'mythic',
    ability:
      'Grants a random item at each level, exploding with Mythic loot at Max Level. Loot value increases at each Level Up!',
    summonCost: 2000,
    sortOrder: 12,
  },
  {
    id: 'squiplash',
    name: 'Squiplash',
    rarity: 'epic',
    ability:
      'Deploys a Healing Smoke Bomb at low health. Decreased cooldown and increased duration and healing with each Level Up!',
    summonCost: 1500,
    sortOrder: 13,
  },
  {
    id: 'sir-oscar-the-second',
    name: 'Sir Oscar the Second',
    rarity: 'legendary',
    ability:
      'Grants increased Pickaxe damage, also gives a temporary speed boost when your Shield breaks. Increased Pickaxe damage and speed boost with each Level Up!',
    summonCost: 1750,
    sortOrder: 14,
  },
  {
    id: 'mini-miku',
    name: 'Mini Miku',
    rarity: 'mythic',
    ability:
      'Grants a Friendship Bubble when emoting with other players. Decreased cooldown with each Level Up!',
    summonCost: 2000,
    sortOrder: 15,
  },
  {
    id: 'zee',
    name: 'Zee',
    rarity: 'mythic',
    ability:
      'Grants regenerating Zero Point dash charges. Max charges increase and recharge time decrease with Level Up!',
    summonCost: 2000,
    sortOrder: 16,
  },
]

/**
 * Live variants + drop rates (%). Base rates prefer fortnite.gg Sprite Chest
 * figures; special-variant rates are chest-pool figures when published,
 * otherwise small placeholders (Epic has not published a single unified %).
 */
const FAMILY_VARIANTS: Record<string, Partial<Record<MSVariant, number>>> = {
  halfpeeld: { base: 5.98, gold: 6.6, fortune: 6.6, cursed: 6.6 },
  're-pete': { base: 5.98, gold: 6.6, fortune: 6.6, cursed: 6.6 },
  'barry-ofish': { base: 5.98, gold: 6.6, fortune: 6.6, cursed: 6.6 },
  wayfinder: { base: 5.98, gold: 6.6, fortune: 6.6, cursed: 6.6 },
  chester: { base: 3.5, gold: 4, fortune: 4, cursed: 4 },
  kelper: { base: 3.5, gold: 4, fortune: 4, cursed: 4 },
  exmarks: { base: 3.5, gold: 4, fortune: 4, cursed: 4 },
  'lil-squibbly': { base: 3.5, gold: 4, fortune: 4, cursed: 4 },
  'transponder-snail': { base: 1 },
  'lil-flacko': { base: 4.43, gold: 5.63, fortune: 8, cursed: 8 },
  'lil-uzi-vert-jr': { base: 4.43, gold: 5.63, fortune: 8, cursed: 8 },
  plundarrgh: { base: 2.66, gold: 4.23, fortune: 4.23, cursed: 4.23 },
  'sweet-dreams': { base: 0.15 },
  squiplash: { base: 3.5, gold: 4, fortune: 4, cursed: 4 },
  'sir-oscar-the-second': { base: 1, gold: 8, fortune: 8, cursed: 8 },
  'mini-miku': { base: 0.15, gold: 0.02, fortune: 10, cursed: 10 },
  zee: { base: 0.15 },
}

const ICONS: Record<string, Partial<Record<MSVariant, string>>> = {
  halfpeeld: {
    base: 'T_Icon_BR_Creature_Sprite_PeelyBones_L.webp',
    fortune: 'T_Icon_BR_Creature_Sprite_PeelyBones_Jeweled_L.webp',
    cursed: 'T_Icon_BR_Creature_Sprite_PeelyBones_Cursed_L.webp',
    gold: 'T_Icon_BR_Creature_Sprite_PeelyBones_LiquidGold_L.webp',
  },
  're-pete': {
    base: 'T_Icon_BR_Creature_Sprite_Parrot_L.webp',
    fortune: 'T_Icon_BR_Creature_Sprite_Parrot_Jeweled_L.webp',
    cursed: 'T_Icon_BR_Creature_Sprite_Parrot_Cursed_L.webp',
    gold: 'T_Icon_BR_Creature_Sprite_Parrot_LiquidGold_L.webp',
  },
  'barry-ofish': {
    base: 'T_Icon_BR_Creature_Sprite_BarrelOfFish_L.webp',
    fortune: 'T_Icon_BR_Creature_Sprite_BarrelOfFish_Jeweled_L.webp',
    cursed: 'T_Icon_BR_Creature_Sprite_BarrelOfFish_Cursed_L.webp',
    gold: 'T_Icon_BR_Creature_Sprite_BarrelOfFish_LiquidGold_L.webp',
  },
  wayfinder: {
    base: 'T_Icon_BR_Creature_Sprite_Compass_L.webp',
    fortune: 'T_Icon_BR_Creature_Sprite_Compass_Jeweled_L.webp',
    cursed: 'T_Icon_BR_Creature_Sprite_Compass_Cursed_L.webp',
    gold: 'T_Icon_BR_Creature_Sprite_Compass_LiquidGold_L.webp',
  },
  chester: {
    base: 'T_Icon_BR_Creature_Sprite_TreasureChest_L.webp',
    fortune: 'T_Icon_BR_Creature_Sprite_TreasureChest_Jeweled_L.webp',
    cursed: 'T_Icon_BR_Creature_Sprite_TreasureChest_Cursed_L.webp',
    gold: 'T_Icon_BR_Creature_Sprite_TreasureChest_LiquidGold_L.webp',
  },
  kelper: {
    base: 'T_Icon_BR_Creature_Sprite_UnbotheredFish_L.webp',
    fortune: 'T_Icon_BR_Creature_Sprite_UnbotheredFish_Jeweled_L.webp',
    cursed: 'T_Icon_BR_Creature_Sprite_UnbotheredFish_Cursed_L.webp',
    gold: 'T_Icon_BR_Creature_Sprite_UnbotheredFish_LiquidGold_L.webp',
  },
  exmarks: {
    base: 'T_Icon_BR_Creature_Sprite_TreasureMap_L.webp',
    fortune: 'T_Icon_BR_Creature_Sprite_TreasureMap_Jeweled_L.webp',
    cursed: 'T_Icon_BR_Creature_Sprite_TreasureMap_Cursed_L.webp',
    gold: 'T_Icon_BR_Creature_Sprite_TreasureMap_LiquidGold_L.webp',
  },
  'lil-squibbly': {
    base: 'T_Icon_BR_Creature_Sprite_SquibblySprite_L.webp',
    fortune: 'T_Icon_BR_Creature_Sprite_SquibblySprite_Jeweled_L.webp',
    cursed: 'T_Icon_BR_Creature_Sprite_SquibblySprite_Cursed_L.webp',
    // Gold icon not published on fortnite.gg CDN yet — falls back to base.
  },
  'transponder-snail': {
    base: 'T_Icon_BR_Creature_Sprite_FeedJet_L.webp',
  },
  'lil-flacko': {
    base: 'T_Icon_BR_Creature_Sprite_PlaymakerBrewery_L.webp',
    fortune: 'T_Icon_BR_Creature_Sprite_PlaymakerBrewery_Jeweled_L.webp',
    cursed: 'T_Icon_BR_Creature_Sprite_PlaymakerBrewery_Cursed_L.webp',
    gold: 'T_Icon_BR_Creature_Sprite_PlaymakerBrewery_LiquidGold_L.webp',
  },
  'lil-uzi-vert-jr': {
    base: 'T_Icon_BR_Creature_Sprite_RookGecko_L.webp',
    fortune: 'T_Icon_BR_Creature_Sprite_RookGecko_Jeweled_L.webp',
    cursed: 'T_Icon_BR_Creature_Sprite_RookGecko_Cursed_L.webp',
    gold: 'T_Icon_BR_Creature_Sprite_RookGecko_LiquidGold_L.webp',
  },
  plundarrgh: {
    base: 'T_Icon_BR_Creature_Sprite_CoinPile_L.webp',
    fortune: 'T_Icon_BR_Creature_Sprite_CoinPile_Jeweled_L.webp',
    cursed: 'T_Icon_BR_Creature_Sprite_CoinPile_Cursed_L.webp',
    gold: 'T_Icon_BR_Creature_Sprite_CoinPile_LiquidGold_L.webp',
  },
  'sweet-dreams': {
    base: 'T_Icon_BR_Creature_Sprite_StarLight_L.webp',
  },
  squiplash: {
    base: 'T_Icon_BR_Creature_Sprite_PirateCalamari_L.webp',
    fortune: 'T_Icon_BR_Creature_Sprite_PirateCalamari_Jeweled_L.webp',
    cursed: 'T_Icon_BR_Creature_Sprite_PirateCalamari_Cursed_L.webp',
    gold: 'T_Icon_BR_Creature_Sprite_PirateCalamari_LiquidGold_L.webp',
  },
  'sir-oscar-the-second': {
    base: 'T_Icon_BR_Creature_Sprite_WhiteTiger_L.webp',
    fortune: 'T_Icon_BR_Creature_Sprite_WhiteTiger_Jeweled_L.webp',
    cursed: 'T_Icon_BR_Creature_Sprite_WhiteTiger_Cursed_L.webp',
    gold: 'T_Icon_BR_Creature_Sprite_WhiteTiger_LiquidGold_L.webp',
  },
  'mini-miku': {
    base: 'T_Icon_BR_Creature_Sprite_LushlyZest_ui_v2_1_Alpha_L.webp',
    fortune: 'T_Icon_BR_Creature_Sprite_LushlyZest_Jeweled_ui_v1_1_Alpha_L.webp',
    cursed: 'T_Icon_BR_Creature_Sprite_LushlyZest_Cursed_ui_v1_1_Alpha_L.webp',
    gold: 'T_Icon_BR_Creature_Sprite_LushlyZest_LiquidGold_ui_v1_1_Alpha_L.webp',
  },
  zee: {
    base: 'T_Icon_BR_Creature_Sprite_ZeroPointPiece_ui_v3_1_Alpha_L.webp',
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
        : `${VARIANT_LABEL[variant]} ${family.name} Sprite`
      entries.push({
        id,
        familyId: family.id,
        name,
        variant: variant as Variant,
        rarity: isBase ? family.rarity : 'special',
        familyRarity: family.rarity,
        dropRate,
        ability: family.ability,
        variantBonus: isBase
          ? undefined
          : VARIANT_BONUS[variant as Exclude<MSVariant, 'base'>],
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

export const C7MS_FAMILIES = FAMILIES
export const C7MS_SPRITES: SpriteEntry[] = buildCatalog()
/** fortnite.gg C7 MS column order. */
export const C7MS_VARIANT_ORDER: Variant[] = [
  'base',
  'gold',
  'fortune',
  'cursed',
]
