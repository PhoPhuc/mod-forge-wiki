// Per-creature stage: which floor texture and palette (palettes live in tokens.css as [data-env=...]).
export const FLOORS = {
  nether: "env_netherrack", end: "env_end_stone", desert: "env_sandstone_top", ocean: "env_prismarine_bricks",
  ice: "env_packed_ice", crypt: "env_deepslate_tiles", factory: "env_stone_bricks", geode: "env_amethyst_block",
  overworld: "env_grass_block_top", celestial: "env_obsidian", soul: "env_soul_sand",
};
const BY_NAME = {
  nether: ["netherite_monstrosity", "netherite_ministrosity", "ignis", "ignited_revenant", "ignited_berserker", "cindaria", "fire_boss", "citadel_keeper", "pyromancer", "traverser", "minibosses"],
  end: ["ender_guardian", "ender_golem", "endermaptera"],
  desert: ["ancient_remnant", "modern_remnant", "kobolediator", "koboleton", "wadjet"],
  ocean: ["the_leviathan", "the_baby_leviathan", "scylla", "deepling", "deepling_brute", "deepling_angler", "deepling_priest", "deepling_warlock", "coral_golem", "lionfish", "urchinkin", "hippocamtus", "symbiocto", "storm_serpent"],
  ice: ["maledictus", "cryomancer", "ice_spider"],
  crypt: ["dead_king", "aptrgangr", "draugr", "elite_draugr", "royal_draugr", "necromancer", "cultist", "priest", "apothecarist", "archevoker"],
  factory: ["the_harbinger", "the_prowler", "the_watcher"],
  geode: ["amethyst_crab"],
  celestial: ["veilguard", "star_monolith"],
  overworld: ["creeper"],
};
const LOOKUP = {};
for (const [env, names] of Object.entries(BY_NAME)) for (const n of names) LOOKUP[n] = env;
export const envFor = (id = "") => LOOKUP[id.split(":").pop()] || "overworld";
