/* ============================================================================
   FORTNITE SPRITE TRACKER — DATA + CONFIG
   Data: Fortnite Chapter 7 Season 3 ("Runners"). 61 sprites total.
   Drop rates are DATAMINED community estimates (via fortnite.gg). Epic Games
   has NOT published official spawn rates — the UI labels them accordingly.
   ============================================================================ */

const CONFIG = {
  // Where sprite icons load from.
  //   false  -> load from the fortnite.gg CDN (works instantly, no setup)
  //   true   -> load from ./images/ (local copy bundled with this site)
  USE_LOCAL_IMAGES: true,

  CDN_BASE: "https://fortnite.gg/img/x/sprites/icons/",
  LOCAL_BASE: "/sprites/images/",

  SITE_LABEL: "Sprite Tracker — sprites-tracker.vercel.app",

  STORAGE_KEY: "fnSpriteTracker:v4",
};

// Theme presentation -------------------------------------------------------
const THEMES = {
  base:     { label: "Base",     color: null /* uses rarity color */ },
  gold:     { label: "Gold",     color: "#ffc23b" },
  gummy:    { label: "Gummy",    color: "#ff5fa8" },
  galaxy:   { label: "Galaxy",   color: "#9b7bff" },
  holofoil: { label: "Holofoil", color: "#a8f0ff" },
  gem:      { label: "Gem",      color: "#4dffc3" },
  rift:     { label: "Cube",     color: "#ff6bff" },
  quack:    { label: "Quack",    color: "#ffde59" },
  cheat:        { label: "Cheat Master",  color: "#39ff14" },
  loothacker:   { label: "Loot Hacker",   color: "#ff6a00" },
  bountyhunter: { label: "Bounty Hunter", color: "#ff3636" },
  trickortreat: { label: "Trick or Treat", color: "#f97316" },
  fortune:      { label: "Fortune",        color: "#f59e0b" },
  cursed:       { label: "Cursed",         color: "#a855f7" },
  infinite:     { label: "Infinite",       color: "#22d3ee" },
};

const RARITY = {
  rare:      { label: "Rare",      color: "#2bb3ff", rank: 1 },
  epic:      { label: "Epic",      color: "#b54bff", rank: 2 },
  legendary: { label: "Legendary", color: "#ff9d2b", rank: 3 },
  mythic:    { label: "Mythic",    color: "#ffd23f", rank: 4 },
};

const VARIANT_BONUS = {
  gold:     "Bonus XP from eliminations.",
  gummy:    "10% more Sprite Dust when extracted.",
  galaxy:   "20% more ammo when looting.",
  holofoil: "Squad-wide rare-find bonus.",
};

// Base creatures. Each expands into its theme variants below.
// rates: drop % per theme. icons: exact filename per theme.
// Burnt Peanut is unique: base only, no variants.
const CREATURES = [
  {
    key: "water", name: "Water", rarity: "rare",
    ability: "Replenishes shields for you and nearby squadmates while in water.",
    rates: { base: 13.92, gold: 6, gummy: 0.08, galaxy: null, holofoil: null, gem: null, quack: null },
    icons: {
      base: "T_Icon_BR_Creature_Sprite_Water_Unvault_Ch7S3_ui_L.webp",
      gold: "T_Icon_BR_Creature_Sprite_Water_Gold_ui_L.webp",
      gummy: "T_Icon_BR_Creature_Sprite_Water_Candy_ui_L.webp",
      galaxy: "T_Icon_BR_Creature_Sprite_Water_Galaxy_ui_L.webp",
      holofoil: "water_holofoil.webp",
      gem: "water_gem.png",
      quack: "water_quack.png",
    },
  },
  {
    key: "earth", name: "Earth", rarity: "rare",
    ability: "Has a chance to grant additional rare items when opening chests.",
    rates: { base: 13.92, gold: 6, gummy: 0.08, galaxy: null, gem: null, rift: null, quack: null },
    icons: {
      base: "T_Icon_BR_Creature_Sprite_Earth_Ch7S3_UI_L.webp",
      gold: "T_Icon_BR_Creature_Sprite_Earth_Gold_ui_L.webp",
      gummy: "T_Icon_BR_Creature_Sprite_Earth_Candy_ui_L.webp",
      galaxy: "T_Icon_BR_Creature_Sprite_Earth_Galaxy_ui_L.webp",
      gem: "earth_gem.png",
      rift: "earth_rift.png",
      quack: "earth_quack.png",
    },
  },
  {
    key: "fire", name: "Fire", rarity: "rare",
    ability: "Creates a fiery burst when you deal enough damage to an enemy.",
    rates: { base: 13.92, gold: 6, gummy: 0.08, galaxy: null, holofoil: null, rift: null, gem: null, quack: null },
    icons: {
      base: "T_Icon_BR_Creature_Sprite_Fire_Unvault_Ch7S3_ui_L.webp",
      gold: "T_Icon_BR_Creature_Sprite_Fire_Gold_ui_L.webp",
      gummy: "T_Icon_BR_Creature_Sprite_Fire_Candy_ui_L.webp",
      galaxy: "T_Icon_BR_Creature_Sprite_Fire_Galaxy_ui_L.webp",
      holofoil: "fire_holofoil.webp",
      rift: "fire_rift.png",
      gem: "fire_gem.png",
      quack: "fire_quack.png",
    },
  },
  {
    key: "duck", name: "Duck", rarity: "epic",
    ability: "Replenishes shields when you emote or use Jam Tracks.",
    rates: { base: 5.22, gold: 2.25, gummy: 0.03, galaxy: null, rift: null, gem: null },
    icons: {
      base: "T_Icon_BR_Duck_Default_L.webp",
      gold: "T_Icon_BR_Duck_Gold_L.webp",
      gummy: "T_Icon_BR_Duck_Candy_L.webp",
      galaxy: "T_Icon_BR_Duck_Galaxy_L.webp",
      rift: "duck_rift.png",
      gem: "duck_gem.png",
    },
  },
  {
    key: "ghost", name: "Ghost", rarity: "epic",
    ability: "Grants a temporary invisibility cloak upon reloading.",
    rates: { base: 5.22, gold: 2.25, gummy: 0.03, galaxy: null, holofoil: null, gem: null },
    icons: {
      base: "T_Icon_BR_Creature_Sprite_Ghost_Unvault_L.webp",
      gold: "T_Icon_BR_Creature_Sprite_Ghost_Gold_L.webp",
      gummy: "T_Icon_BR_Creature_Sprite_Ghost_Candy_L.webp",
      galaxy: "T_Icon_BR_Creature_Sprite_Ghost_Galaxy_L.webp",
      holofoil: "ghost_holofoil.webp",
      gem: "ghost_gem.png",
    },
  },
  {
    key: "dream", name: "Dream", rarity: "legendary",
    ability: "Grants a random item each level, and explodes with Legendary loot at max level.",
    rates: { base: 2.436, gold: 1.05, gummy: 0.014, galaxy: null, rift: null, gem: null },
    icons: {
      base: "T_Icon_BR_Creature_Sprite_Sleepy_ui_L.webp",
      gold: "T_Icon_BR_Creature_Sprite_Sleepy_Gold_ui_L.webp",
      gummy: "T_Icon_BR_Creature_Sprite_Sleepy_Candy_ui_L.webp",
      galaxy: "T_Icon_BR_Creature_Sprite_Sleepy_Galaxy_ui_L.webp",
      rift: "dream_rift.png",
      gem: "dream_gem.png",
    },
  },
  {
    key: "punk", name: "Punk", rarity: "legendary",
    ability: "Unpredictable effects — can grant infinite ammo for all weapons at max level.",
    rates: { base: 2.436, gold: 1.05, gummy: 0.014, galaxy: null, holofoil: null, rift: null, gem: null },
    icons: {
      base: "T_Icon_BR_Creature_Sprite_Punk_ui_L.webp",
      gold: "T_Icon_BR_Creature_Sprite_Punk_Gold_ui_L.webp",
      gummy: "T_Icon_BR_Creature_Sprite_Punk_Candy_ui_L.webp",
      galaxy: "T_Icon_BR_Creature_Sprite_Punk_Galaxy_ui_L.webp",
      holofoil: "punk_holofoil.png",
      rift: "punk_rift.png",
      gem: "punk_gem.png",
    },
  },
  {
    key: "king", name: "King", rarity: "epic",
    ability: "Increases your pickaxe damage.",
    rates: { base: 5.22, gold: 2.25, gummy: 0.03, galaxy: null, holofoil: null, rift: null, gem: null },
    icons: {
      base: "T_Icon_BR_Creature_Sprite_King_ui_L.webp",
      gold: "T_Icon_BR_Creature_Sprite_King_Gold_ui_L.webp",
      gummy: "T_Icon_BR_Creature_Sprite_King_Candy_ui_L.webp",
      galaxy: "T_Icon_BR_Creature_Sprite_King_Galaxy_ui_L.webp",
      holofoil: "king_holofoil.webp",
      rift: "king_rift.png",
      gem: "king_gem.png",
    },
  },
  {
    key: "zeropoint", name: "Zero Point", rarity: "mythic",
    ability: "Spawns a Shield Bubble Jr. when you use a healing item on yourself.",
    rates: { base: 1.044, gold: 0.45, gummy: 0.006, galaxy: null, gem: null, holofoil: null, rift: null, quack: null },
    icons: {
      base: "T_Icon_BR_Creature_Sprite_ZeroPoint_ui_L.webp",
      gold: "T_Icon_BR_Creature_Sprite_ZeroPoint_Gold_ui_L.webp",
      gummy: "T_Icon_BR_Creature_Sprite_ZeroPoint_Candy_ui_L.webp",
      galaxy: "T_Icon_BR_Creature_Sprite_ZeroPoint_Galaxy_ui_L.webp",
      gem: "zeropoint_gem.png",
      holofoil: "zeropoint_holofoil.png",
      rift: "zeropoint_rift.png",
      quack: "zeropoint_quack.png",
    },
  },
  {
    key: "demon", name: "Demon", rarity: "epic",
    ability: "Restores health and shields when you eliminate an opponent.",
    rates: { base: 5.22, gold: 2.25, gummy: 0.03, galaxy: null, holofoil: null, rift: null, gem: null },
    icons: {
      base: "T_Icon_BR_RedDemon_Default_L.webp",
      gold: "T_Icon_BR_RedDemon_Gold_L.webp",
      gummy: "T_Icon_BR_RedDemon_Candy_L.webp",
      galaxy: "T_Icon_BR_RedDemon_Galaxy_L.webp",
      holofoil: "demon_holofoil.png",
      rift: "demon_rift.png",
      gem: "demon_gem.png",
    },
  },
  {
    key: "fishy", name: "Fishy", rarity: "rare",
    ability: "Swim speed greatly increased. Taking damage also briefly increases movement speed.",
    rates: { base: null, gold: null, gummy: null, galaxy: null, rift: null },
    icons: {
      base: "T_Icon_BR_Creature_Sprite_Fishy_ui_L.webp",
      gold: "T_Icon_BR_Creature_Sprite_Fishy_Gold_ui_L.webp",
      gummy: "T_Icon_BR_Creature_Sprite_Fishy_Candy_ui_L.webp",
      galaxy: "T_Icon_BR_Creature_Sprite_Fishy_Galaxy_ui_L.webp",
      rift: "fishy_rift.png",
    },
  },
  {
    key: "striker", name: "Striker", rarity: "epic",
    ability: "Gain the Overdrive effect when you Mantle, Hurdle, or Wall Scramble. Duration increases at each Level.",
    rates: { base: null, gold: null, gummy: null, galaxy: null, holofoil: null },
    icons: {
      base: "T_Icon_BR_Creature_Sprite_Soccer_ui_L.webp",
      gold: "T_Icon_BR_Creature_Sprite_Soccer_Gold_L.webp",
      gummy: "T_Icon_BR_Creature_Sprite_Soccer_Candy_L.webp",
      galaxy: "T_Icon_BR_Creature_Sprite_Soccer_Galaxy_L.webp",
      holofoil: "striker_holofoil.webp",
    },
  },
  {
    key: "aura", name: "Aura", rarity: "epic",
    ability: "Gain a Shock Rock charge when you deal enough damage to enemies.",
    rates: { base: null, gold: null, gummy: null, galaxy: null, gem: null },
    icons: {
      base: "T_Icon_BR_Creature_Sprite_Drifter_ui_L.webp",
      gold: "T_Icon_BR_Creature_Sprite_Drifter_Gold_ui_L.webp",
      gummy: "T_Icon_BR_Creature_Sprite_Drifter_Candy_ui_L.webp",
      galaxy: "T_Icon_BR_Creature_Sprite_Drifter_Galaxy_ui_L.webp",
      gem: "aura_gem.png",
    },
  },
  {
    key: "boss", name: "Boss", rarity: "legendary",
    ability: "Grants an increase to your max HP and Shield.",
    rates: { base: null, gold: null, gummy: null, galaxy: null, rift: null, gem: null },
    icons: {
      base: "T_Icon_BR_Creature_Sprite_Boss_ui_L.webp",
      gold: "T_Icon_BR_Creature_Sprite_Boss_Gold_ui_L.webp",
      gummy: "T_Icon_BR_Creature_Sprite_Boss_Candy_ui_L.webp",
      galaxy: "T_Icon_BR_Creature_Sprite_Boss_Galaxy_ui_L.webp",
      rift: "boss_rift.png",
      gem: "boss_gem.png",
    },
  },
  {
    key: "grim", name: "Grim", rarity: "mythic",
    ability: "Players who attack you are marked for a duration.",
    rates: { base: null, gold: null, gummy: null, galaxy: null, holofoil: null, rift: null, gem: null },
    icons: {
      base: "T_Icon_BR_GrimReaper_Default_L.webp",
      gold: "T_Icon_BR_GrimReaper_Gold_L.webp",
      gummy: "T_Icon_BR_GrimReaper_Candy_L.webp",
      galaxy: "T_Icon_BR_GrimReaper_Galaxy_L.webp",
      holofoil: "grim_holofoil.png",
      rift: "grim_rift.png",
      gem: "grim_gem.png",
    },
  },
  {
    key: "burntpeanut", name: "Burnt Peanut", rarity: "mythic",
    ability: "Eliminations have a chance to drop extra loot, including Mythic items. Unique — has no Special variants.",
    rates: { base: 1.5 },
    icons: { base: "T_Icon_BR_Creature_Sprite_BurntPeanut_ui_L.webp" },
    baseOnly: true,
  },
  {
    key: "air", name: "Air", rarity: "rare",
    ability: "Ability not yet revealed.",
    rates: { base: null, gold: null, gummy: null, galaxy: null, holofoil: null },
    icons: {
      base: "air_basic.png",
      gold: "air_gold.png",
      gummy: "air_candy.png",
      galaxy: "air_galaxy.png",
      holofoil: "air_holofoil.png",
    },
  },
  {
    key: "seven", name: "Seven", rarity: "legendary",
    ability: "Ability not yet revealed.",
    rates: { base: null, gold: null, gummy: null, galaxy: null, holofoil: null },
    icons: {
      base: "seven_basic.png",
      gold: "seven_gold.png",
      gummy: "seven_candy.png",
      galaxy: "seven_galaxy.png",
      holofoil: "seven_holofoil.png",
    },
  },
  {
    key: "wick", name: "John Wick", rarity: "mythic",
    ability: "Ability not yet revealed.",
    rates: { base: null },
    icons: { base: "wick_basic.png" },
    baseOnly: true,
  },
  {
    key: "batman", name: "Batman", rarity: "mythic",
    ability: "Ability not yet revealed.",
    rates: { base: null, gold: null, gummy: null, galaxy: null, holofoil: null, rift: null },
    icons: {
      base: "batman_basic.png",
      gold: "batman_gold.png",
      gummy: "batman_candy.png",
      galaxy: "batman_galaxy.png",
      holofoil: "batman_holofoil.png",
      rift: "batman_rift.png",
    },
  },
  {
    key: "pollo", name: "Pollo", rarity: "mythic",
    ability: "Ability not yet revealed.",
    rates: { base: null },
    icons: { base: "pollo_basic.png" },
    baseOnly: true,
  },
  {
    key: "vini", name: "Vini Jr.", rarity: "mythic",
    ability: "Ability not yet revealed.",
    rates: { base: null },
    icons: { base: "vini_basic.png" },
    baseOnly: true,
  },
  {
    key: "llama", name: "Llama", rarity: "legendary",
    ability: "Ability not yet revealed.",
    rates: { base: null, gold: null, gummy: null, galaxy: null, gem: null },
    icons: {
      base: "llama_basic.png",
      gold: "llama_gold.png",
      gummy: "llama_candy.png",
      galaxy: "llama_galaxy.png",
      gem: "llama_gem.png",
    },
  },
  {
    key: "peely", name: "Peely", rarity: "legendary",
    ability: "Ability not yet revealed.",
    rates: { base: null, gold: null, gummy: null, galaxy: null, holofoil: null },
    icons: {
      base: "peely_basic.png",
      gold: "peely_gold.png",
      gummy: "peely_candy.png",
      galaxy: "peely_galaxy.png",
      holofoil: "peely_holofoil.png",
    },
  },
  {
    key: "ironmouse", name: "Ironmouse", rarity: "mythic",
    ability: "Ability not yet revealed.",
    rates: { base: null },
    icons: { base: "ironmouse_basic.png" },
    baseOnly: true,
  },
  // ── Season 2 ("Override") ──────────────────────────────────────────────────
  {
    key: "bush", name: "Bush", rarity: "rare",
    ability: "Ability not yet revealed.",
    rates: { base: null, gold: null, cheat: null, loothacker: null, bountyhunter: null, trickortreat: null, quack: null },
    icons: { base: "bush_basic.png", gold: "bush_gold.png", cheat: "bush_cheat.png", loothacker: "bush_loothacker.png", bountyhunter: "bush_bountyhunter.png", trickortreat: "bush_trickortreat.png", quack: "bush_quack.png" },
  },
  {
    key: "jonesy", name: "Jonesy", rarity: "rare",
    ability: "Ability not yet revealed.",
    rates: { base: null, gold: null, cheat: null, loothacker: null, bountyhunter: null, trickortreat: null, quack: null },
    icons: { base: "jonesy_basic.png", gold: "jonesy_gold.png", cheat: "jonesy_cheat.png", loothacker: "jonesy_loothacker.png", bountyhunter: "jonesy_bountyhunter.png", trickortreat: "jonesy_trickortreat.png", quack: "jonesy_quack.png" },
  },
  {
    key: "adventure", name: "Adventure", rarity: "rare",
    ability: "Ability not yet revealed.",
    rates: { base: null, gold: null, cheat: null, loothacker: null, bountyhunter: null, trickortreat: null, quack: null },
    icons: { base: "adventure_basic.png", gold: "adventure_gold.png", cheat: "adventure_cheat.png", loothacker: "adventure_loothacker.png", bountyhunter: "adventure_bountyhunter.png", trickortreat: "adventure_trickortreat.png", quack: "adventure_quack.png" },
  },
  {
    key: "8bit", name: "8-Bit", rarity: "rare",
    ability: "Ability not yet revealed.",
    rates: { base: null, gold: null, cheat: null, loothacker: null, bountyhunter: null, trickortreat: null },
    icons: { base: "8bit_basic.png", gold: "8bit_gold.png", cheat: "8bit_cheat.png", loothacker: "8bit_loothacker.png", bountyhunter: "8bit_bountyhunter.png", trickortreat: "8bit_trickortreat.png" },
  },
  {
    key: "stormking", name: "Storm Scout", rarity: "rare",
    ability: "Ability not yet revealed.",
    rates: { base: null, gold: null, cheat: null, loothacker: null, bountyhunter: null, trickortreat: null },
    icons: { base: "stormking_basic.png", gold: "stormking_gold.png", cheat: "stormking_cheat.png", loothacker: "stormking_loothacker.png", bountyhunter: "stormking_bountyhunter.png", trickortreat: "stormking_trickortreat.png" },
  },
  {
    key: "blinky", name: "Blinky", rarity: "rare",
    ability: "Ability not yet revealed.",
    rates: { base: null, gold: null, cheat: null, loothacker: null, bountyhunter: null, trickortreat: null },
    icons: { base: "blinky_basic.png", gold: "blinky_gold.png", cheat: "blinky_cheat.png", loothacker: "blinky_loothacker.png", bountyhunter: "blinky_bountyhunter.png", trickortreat: "blinky_trickortreat.png" },
  },
  {
    key: "spookydash", name: "Spooky Dash", rarity: "rare",
    ability: "Ability not yet revealed.",
    rates: { base: null, gold: null, cheat: null, loothacker: null, bountyhunter: null, trickortreat: null, quack: null },
    icons: { base: "spookydash_basic.png", gold: "spookydash_gold.png", cheat: "spookydash_cheat.png", loothacker: "spookydash_loothacker.png", bountyhunter: "spookydash_bountyhunter.png", trickortreat: "spookydash_trickortreat.png", quack: "spookydash_quack.png" },
  },
  {
    key: "crash", name: "Crash Bandicoot", rarity: "epic",
    ability: "Ability not yet revealed.",
    rates: { base: null, gold: null, cheat: null, loothacker: null, bountyhunter: null, trickortreat: null },
    icons: { base: "crash_basic.png", gold: "crash_gold.png", cheat: "crash_cheat.png", loothacker: "crash_loothacker.png", bountyhunter: "crash_bountyhunter.png", trickortreat: "crash_trickortreat.png" },
  },
  {
    key: "killswitch", name: "Killswitch", rarity: "epic",
    ability: "Ability not yet revealed.",
    rates: { base: null, gold: null, cheat: null, loothacker: null, bountyhunter: null, trickortreat: null },
    icons: { base: "killswitch_basic.png", gold: "killswitch_gold.png", cheat: "killswitch_cheat.png", loothacker: "killswitch_loothacker.png", bountyhunter: "killswitch_bountyhunter.png", trickortreat: "killswitch_trickortreat.png" },
  },
  {
    key: "morgana", name: "Morgana", rarity: "epic",
    ability: "Ability not yet revealed.",
    rates: { base: null, gold: null, cheat: null, loothacker: null, bountyhunter: null, trickortreat: null },
    icons: { base: "morgana_basic.png", gold: "morgana_gold.png", cheat: "morgana_cheat.png", loothacker: "morgana_loothacker.png", bountyhunter: "morgana_bountyhunter.png", trickortreat: "morgana_trickortreat.png" },
  },
  {
    key: "onewishwillow", name: "One Wish Willow", rarity: "epic",
    ability: "Ability not yet revealed.",
    rates: { base: null, gold: null, cheat: null, loothacker: null, bountyhunter: null, trickortreat: null },
    icons: { base: "onewishwillow_basic.png", gold: "onewishwillow_gold.png", cheat: "onewishwillow_cheat.png", loothacker: "onewishwillow_loothacker.png", bountyhunter: "onewishwillow_bountyhunter.png", trickortreat: "onewishwillow_trickortreat.png" },
  },
  {
    key: "sonic", name: "Sonic", rarity: "epic",
    ability: "Ability not yet revealed.",
    rates: { base: null, gold: null, cheat: null, loothacker: null, bountyhunter: null, trickortreat: null },
    icons: { base: "sonic_basic.png", gold: "sonic_gold.png", cheat: "sonic_cheat.png", loothacker: "sonic_loothacker.png", bountyhunter: "sonic_bountyhunter.png", trickortreat: "sonic_trickortreat.png" },
  },
  {
    key: "tails", name: "Tails", rarity: "epic",
    ability: "Ability not yet revealed.",
    rates: { base: null, gold: null, cheat: null, loothacker: null, bountyhunter: null, trickortreat: null },
    icons: { base: "tails_basic.png", gold: "tails_gold.png", cheat: "tails_cheat.png", loothacker: "tails_loothacker.png", bountyhunter: "tails_bountyhunter.png", trickortreat: "tails_trickortreat.png" },
  },
  {
    key: "shadow", name: "Shadow", rarity: "epic",
    ability: "Ability not yet revealed.",
    rates: { base: null, gold: null, cheat: null, loothacker: null, bountyhunter: null, trickortreat: null },
    icons: { base: "shadow_basic.png", gold: "shadow_gold.png", cheat: "shadow_cheat.png", loothacker: "shadow_loothacker.png", bountyhunter: "shadow_bountyhunter.png", trickortreat: "shadow_trickortreat.png" },
  },
  {
    key: "overshield", name: "Overshield", rarity: "epic",
    ability: "Ability not yet revealed.",
    rates: { base: null, gold: null, cheat: null, loothacker: null, bountyhunter: null, trickortreat: null },
    icons: { base: "overshield_basic.png", gold: "overshield_gold.png", cheat: "overshield_cheat.png", loothacker: "overshield_loothacker.png", bountyhunter: "overshield_bountyhunter.png", trickortreat: "overshield_trickortreat.png" },
  },
  {
    key: "onigiri", name: "Onigiri", rarity: "rare",
    ability: "Ability not yet revealed.",
    rates: { base: null, gold: null, cheat: null, loothacker: null, bountyhunter: null, trickortreat: null },
    icons: { base: "onigiri_basic.png", gold: "onigiri_gold.png", cheat: "onigiri_cheat.png", loothacker: "onigiri_loothacker.png", bountyhunter: "onigiri_bountyhunter.png", trickortreat: "onigiri_trickortreat.png" },
  },
  {
    key: "jackrabbit", name: "Jackrabbit", rarity: "legendary",
    ability: "Ability not yet revealed.",
    rates: { base: null, gold: null, cheat: null, loothacker: null, bountyhunter: null, trickortreat: null },
    icons: { base: "jackrabbit_basic.png", gold: "jackrabbit_gold.png", cheat: "jackrabbit_cheat.png", loothacker: "jackrabbit_loothacker.png", bountyhunter: "jackrabbit_bountyhunter.png", trickortreat: "jackrabbit_trickortreat.png" },
  },
  {
    key: "klombo", name: "Klombo", rarity: "mythic",
    ability: "Ability not yet revealed.",
    rates: { base: null, gold: null, cheat: null, loothacker: null, bountyhunter: null, trickortreat: null, quack: null },
    icons: { base: "klombo_basic.png", gold: "klombo_gold.png", cheat: "klombo_cheat.png", loothacker: "klombo_loothacker.png", bountyhunter: "klombo_bountyhunter.png", trickortreat: "klombo_trickortreat.png", quack: "klombo_quack.png" },
  },
  {
    key: "crown", name: "Crown", rarity: "mythic",
    ability: "Ability not yet revealed.",
    rates: { base: null, gold: null, cheat: null, loothacker: null, bountyhunter: null, trickortreat: null },
    icons: { base: "crown_basic.png", gold: "crown_gold.png", cheat: "crown_cheat.png", loothacker: "crown_loothacker.png", bountyhunter: "crown_bountyhunter.png", trickortreat: "crown_trickortreat.png" },
  },
  {
    key: "xray", name: "X-Ray", rarity: "mythic",
    ability: "Ability not yet revealed.",
    rates: { base: null, gold: null, cheat: null, loothacker: null, bountyhunter: null, trickortreat: null },
    icons: { base: "xray_basic.png", gold: "xray_gold.png", cheat: "xray_cheat.png", loothacker: "xray_loothacker.png", bountyhunter: "xray_bountyhunter.png", trickortreat: "xray_trickortreat.png" },
  },
  {
    key: "pond", name: "Pond", rarity: "mythic",
    ability: "Ability not yet revealed.",
    rates: { base: null, gold: null, cheat: null, loothacker: null, bountyhunter: null, trickortreat: null },
    icons: { base: "pond_basic.png", gold: "pond_gold.png", cheat: "pond_cheat.png", loothacker: "pond_loothacker.png", bountyhunter: "pond_bountyhunter.png", trickortreat: "pond_trickortreat.png" },
  },
  {
    key: "dumpster", name: "Dumpster Dive", rarity: "mythic",
    ability: "Ability not yet revealed.",
    rates: { base: null, gold: null, cheat: null, loothacker: null, bountyhunter: null, trickortreat: null },
    icons: { base: "dumpster_basic.png", gold: "dumpster_gold.png", cheat: "dumpster_cheat.png", loothacker: "dumpster_loothacker.png", bountyhunter: "dumpster_bountyhunter.png", trickortreat: "dumpster_trickortreat.png" },
  },
  {
    key: "honey", name: "Honey", rarity: "mythic",
    ability: "Ability not yet revealed.",
    rates: { base: null, gold: null, cheat: null, loothacker: null, bountyhunter: null, trickortreat: null },
    icons: { base: "honey_basic.png", gold: "honey_gold.png", cheat: "honey_cheat.png", loothacker: "honey_loothacker.png", bountyhunter: "honey_bountyhunter.png", trickortreat: "honey_trickortreat.png" },
  },
  {
    key: "bullet", name: "Bullet", rarity: "mythic",
    ability: "Ability not yet revealed.",
    rates: { base: null },
    icons: { base: "bullet_basic.png" },
    baseOnly: true,
  },
  {
    key: "megaman", name: "Mega Man", rarity: "mythic",
    ability: "Ability not yet revealed.",
    rates: { base: null },
    icons: { base: "megaman_basic.png" },
    baseOnly: true,
  },
  {
    key: "birthday", name: "Birthday", rarity: "rare",
    ability: "Ability not yet revealed.",
    rates: { base: null, gold: null, cheat: null, loothacker: null, bountyhunter: null, trickortreat: null },
    icons: { base: "birthday_basic.png", gold: "birthday_gold.png", cheat: "birthday_cheat.png", loothacker: "birthday_loothacker.png", bountyhunter: "birthday_bountyhunter.png", trickortreat: "birthday_trickortreat.png" },
  },
  {
    key: "vampire", name: "Vampire", rarity: "epic",
    ability: "Ability not yet revealed.",
    rates: { base: null, gold: null, cheat: null, loothacker: null, bountyhunter: null, trickortreat: null },
    icons: { base: "vampire_basic.png", gold: "vampire_gold.png", cheat: "vampire_cheat.png", loothacker: "vampire_loothacker.png", bountyhunter: "vampire_bountyhunter.png", trickortreat: "vampire_trickortreat.png" },
  },
  {
    key: "thedeer", name: "The Deer", rarity: "epic",
    ability: "Ability not yet revealed.",
    rates: { base: null, gold: null, cheat: null, loothacker: null, bountyhunter: null, trickortreat: null },
    icons: { base: "thedeer_basic.png", gold: "thedeer_gold.png", cheat: "thedeer_cheat.png", loothacker: "thedeer_loothacker.png", bountyhunter: "thedeer_bountyhunter.png", trickortreat: "thedeer_trickortreat.png" },
  },
  // ── Season 3 ("Treasure Hunters") ─────────────────────────────────────────
  {
    key: "halfpeeld", name: "Halfpeel'd", rarity: "rare",
    ability: "Marks nearby eliminations on the map, with the radius increasing per level.",
    rates: { base: null, gold: null, fortune: null, cursed: null },
    icons: { base: "halfpeeld_basic.png", gold: "halfpeeld_gold.png", fortune: "halfpeeld_fortune.png", cursed: "halfpeeld_cursed.png" },
  },
  {
    key: "barryofish", name: "Barry O'Fish", rarity: "rare",
    ability: "Reduces sprint stamina drain when in water. Grants Slap effect at level 5.",
    rates: { base: null, gold: null, fortune: null, cursed: null },
    icons: { base: "barryofish_basic.png", gold: "barryofish_gold.png", fortune: "barryofish_fortune.png", cursed: "barryofish_cursed.png" },
  },
  {
    key: "repete", name: "Re-Pete", rarity: "rare",
    ability: "Increases your reload speed. Sometimes, reloading will also refund your ammo.",
    rates: { base: null, gold: null, fortune: null, cursed: null },
    icons: { base: "repete_basic.png", gold: "repete_gold.png", fortune: "repete_fortune.png", cursed: "repete_cursed.png" },
  },
  {
    key: "wayfinder", name: "Wayfinder", rarity: "rare",
    ability: "Reveals nearby Sprites and grants additional items when opening Buried Chests.",
    rates: { base: null, gold: null, fortune: null, cursed: null },
    icons: { base: "wayfinder_basic.png", gold: "wayfinder_gold.png", fortune: "wayfinder_fortune.png", cursed: "wayfinder_cursed.png" },
  },
  {
    key: "exmarks", name: "Exmarks", rarity: "epic",
    ability: "Reveals nearby Treasure Maps and Wanted Posters. Spawns a Treasure Map at level 5.",
    rates: { base: null, gold: null, fortune: null, cursed: null },
    icons: { base: "exmarks_basic.png", gold: "exmarks_gold.png", fortune: "exmarks_fortune.png", cursed: "exmarks_cursed.png" },
  },
  {
    key: "chester", name: "Chester", rarity: "epic",
    ability: "Chance to get extra loot when opening Treasure Chests. Also nullifies fall damage.",
    rates: { base: null, gold: null, fortune: null, cursed: null },
    icons: { base: "chester_basic.png", gold: "chester_gold.png", fortune: "chester_fortune.png", cursed: "chester_cursed.png" },
  },
  {
    key: "lilsquibbly", name: "Lil' Squibbly", rarity: "epic",
    ability: "Automatically fishes a Fishing Hole when you jump into it and grants additional items.",
    rates: { base: null, gold: null, fortune: null, cursed: null },
    icons: { base: "lilsquibbly_basic.png", gold: "lilsquibbly_gold.png", fortune: "lilsquibbly_fortune.png", cursed: "lilsquibbly_cursed.png" },
  },
  {
    key: "kelper", name: "Kelper", rarity: "epic",
    ability: "Replenishes your health over time when you're in water. Amount healed increases per level.",
    rates: { base: null, gold: null, fortune: null, cursed: null },
    icons: { base: "kelper_basic.png", gold: "kelper_gold.png", fortune: "kelper_fortune.png", cursed: "kelper_cursed.png" },
  },
  {
    key: "lilflacko", name: "Lil' Flacko", rarity: "legendary",
    ability: "Creates a small shockwave when you land, which knocks back enemies. Knockback strength increased per level.",
    rates: { base: null, gold: null, fortune: null, cursed: null },
    icons: { base: "lilflacko_basic.png", gold: "lilflacko_gold.png", fortune: "lilflacko_fortune.png", cursed: "lilflacko_cursed.png" },
  },
  {
    key: "liluzivertjr", name: "Lil' Uzi Vert Jr.", rarity: "legendary",
    ability: "Restoring Shields grants the Chug Splash effect, with cooldown decreased per level.",
    rates: { base: null, gold: null, fortune: null, cursed: null },
    icons: { base: "liluzivertjr_basic.png", gold: "liluzivertjr_gold.png", fortune: "liluzivertjr_fortune.png", cursed: "liluzivertjr_cursed.png" },
  },
  {
    key: "plundarrgh", name: "Plundarrgh", rarity: "mythic",
    ability: "Grants increased movement and pickaxe speed when opening chests.",
    rates: { base: null, gold: null, fortune: null, cursed: null },
    icons: { base: "plundarrgh_basic.png", gold: "plundarrgh_gold.png", fortune: "plundarrgh_fortune.png", cursed: "plundarrgh_cursed.png" },
  },
  {
    key: "transpondersnail", name: "Transponder Snail", rarity: "legendary",
    ability: "Grants extra resources on pickup, with amount gained increasing per level up. Works for teammates, too.",
    rates: { base: null },
    icons: { base: "transpondersnail_basic.png" },
    baseOnly: true,
  },
  {
    key: "sweetdreams", name: "Sweet Dreams", rarity: "mythic",
    ability: "Grants extra resources on pickup, with amount gained increasing per level up. Works for teammates, too.",
    rates: { base: null },
    icons: { base: "sweetdreams_basic.png" },
    baseOnly: true,
  },
  {
    key: "squiplash", name: "Squiplash", rarity: "epic",
    ability: "When you're low health, deploys a healing smoke bomb.",
    rates: { base: null, gold: null, fortune: null, cursed: null },
    icons: { base: "squiplash_basic.png", gold: "squiplash_gold.png", fortune: "squiplash_fortune.png", cursed: "squiplash_cursed.png" },
  },
  {
    key: "minimiku", name: "Mini Miku", rarity: "mythic",
    ability: "Drops a Friendship Bubble when you emote with another player.",
    rates: { base: null, gold: null, fortune: null, cursed: null },
    icons: { base: "minimiku_basic.png", gold: "minimiku_gold.png", fortune: "minimiku_fortune.png", cursed: "minimiku_cursed.png" },
  },
  {
    key: "zee", name: "Zee", rarity: "mythic",
    ability: "Grants Zero Point dash charges that regenerate over time. Regen time and max charges increase per level.",
    rates: { base: null },
    icons: { base: "zee_basic.png" },
    baseOnly: true,
  },
  {
    key: "siroscar", name: "Sir Oscar the Second", rarity: "legendary",
    ability: "Boosts Pickaxe damage and grants a temporary speed boost when your Shield breaks. Pickaxe damage and speed boost increase per level.",
    rates: { base: null, gold: null, fortune: null, cursed: null },
    icons: { base: "siroscar_basic.png", gold: "siroscar_gold.png", fortune: "siroscar_fortune.png", cursed: "siroscar_cursed.png" },
  },
  // ── Season 4 ("Infinite") ──────────────────────────────────────────────────
  {
    key: "stitchup", name: "Stitchup", rarity: "rare",
    ability: "Gain more heals, with more per level up.",
    rates: { base: null, infinite: null },
    icons: { base: "stitchup_basic.png", infinite: "stitchup_infinite.png" },
  },
  {
    key: "specks", name: "Specks", rarity: "rare",
    ability: "Sprites in your inventory get a percentage of any Sprite XP you gain.",
    rates: { base: null, infinite: null },
    icons: { base: "specks_basic.png", infinite: "specks_infinite.png" },
  },
  {
    key: "fixem", name: "Fixem", rarity: "rare",
    ability: "Gain more heals, with more per level up.",
    rates: { base: null, infinite: null },
    icons: { base: "fixem_basic.png", infinite: "fixem_infinite.png" },
  },
  {
    key: "durrry", name: "Durrry", rarity: "epic",
    ability: "Grants you a chance to find food when looting containers, plus food gives bonus heals. Chance to find food increases per level.",
    rates: { base: null, infinite: null },
    icons: { base: "durrry_basic.png", infinite: "durrry_infinite.png" },
  },
  {
    key: "maddival", name: "Maddival", rarity: "epic",
    ability: "Drops a Shield Bubble Jr. when your shield breaks.",
    rates: { base: null, infinite: null },
    icons: { base: "maddival_basic.png", infinite: "maddival_infinite.png" },
  },
  {
    key: "burdie", name: "Burdie", rarity: "epic",
    ability: "Teammates near you also get some healing whenever you use a healing consumable.",
    rates: { base: null, infinite: null },
    icons: { base: "burdie_basic.png", infinite: "burdie_infinite.png" },
  },
  {
    key: "nox", name: "Nox", rarity: "legendary",
    ability: "Reduces all cooldown and recharge times.",
    rates: { base: null, infinite: null },
    icons: { base: "nox_basic.png", infinite: "nox_infinite.png" },
  },
  {
    key: "noxoutoftime", name: "Nox (Out of Time)", rarity: "legendary",
    ability: "Reduces all cooldown and recharge times.",
    rates: { base: null },
    icons: { base: "noxoutoftime_basic.png" },
    baseOnly: true,
  },
  {
    key: "cammo", name: "Cammo", rarity: "legendary",
    ability: "Grants ammo with each level up, with eliminations dropping ammo at max level.",
    rates: { base: null, infinite: null },
    icons: { base: "cammo_basic.png", infinite: "cammo_infinite.png" },
  },
  {
    key: "dirk", name: "Dirk", rarity: "legendary",
    ability: "Grants cloak when crouched for a few seconds, with cloaked duration increasing per level.",
    rates: { base: null, infinite: null },
    icons: { base: "dirk_basic.png", infinite: "dirk_infinite.png" },
  },
  {
    key: "fin", name: "Fin", rarity: "mythic",
    ability: "When max level, allows you to equip two Infinite items when you're Infinite.",
    rates: { base: null, infinite: null },
    icons: { base: "fin_basic.png", infinite: "fin_infinite.png" },
  },
  // ── S1 late addition (returning in S4) ────────────────────────────────────
  {
    key: "peekypeely", name: "Peeky Peely", rarity: "rare",
    ability: "Ability not yet revealed.",
    rates: { base: null, gold: null, gummy: null, galaxy: null, holofoil: null },
    icons: { base: "peekypeely_basic.png", gold: "peekypeely_gold.png", gummy: "peekypeely_gummy.png", galaxy: "peekypeely_galaxy.png", holofoil: "peekypeely_holofoil.png" },
  },
];

// Expand creatures -> flat sprite list (stable order = encode/decode order) ---
const THEME_ORDER = ["base", "gold", "gummy", "galaxy", "holofoil", "rift", "gem", "quack", "cheat", "loothacker", "bountyhunter", "trickortreat", "fortune", "cursed", "infinite"];
// Themes currently live in-game. Add new ones here as Epic releases them.
const RELEASED_THEMES = new Set(["base", "gold", "gummy", "galaxy", "holofoil", "gem", "rift", "quack", "cheat", "loothacker", "bountyhunter", "trickortreat", "fortune", "cursed", "infinite"]);

const SPRITES = (() => {
  const out = [];
  for (const c of CREATURES) {
    const themes = c.baseOnly ? ["base"] : THEME_ORDER.filter(t => c.icons[t] !== undefined);
    for (const theme of themes) {
      const isBase = theme === "base";
      const label = THEMES[theme].label;
      out.push({
        id: `${theme}-${c.key}`,
        creature: c.key,
        creatureName: c.name,
        theme,
        name: isBase ? c.name : `${label} ${c.name}`,
        rarity: c.rarity,
        rarityRank: RARITY[c.rarity].rank,
        // Badge: base shows rarity, variants show their theme name.
        badge: isBase ? RARITY[c.rarity].label : label,
        // Accent: base uses rarity color, variants use theme color.
        color: isBase ? RARITY[c.rarity].color : THEMES[theme].color,
        dropRate: c.rates[theme],
        released: !c.unreleased && RELEASED_THEMES.has(theme),
        icon: c.icons[theme],
        ability: isBase ? c.ability : `${c.ability} ${VARIANT_BONUS[theme] || ""}`.trim(),
      });
    }
  }
  return out;
})();

function iconURL(sprite) {
  return (CONFIG.USE_LOCAL_IMAGES ? CONFIG.LOCAL_BASE : CONFIG.CDN_BASE) + sprite.icon;
}

// Stable id list for share-link encoding.
const SPRITE_IDS = SPRITES.map((s) => s.id);
