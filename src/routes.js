// Route table: every page except the home page loads on demand, so the first paint
// does not pay for three.js (boss viewer), Patchouli, the particle library, etc.
import { lazy } from "react";

export const loaders = {
  mods: () => import("./components/AllModsView"),
  mod: () => import("./components/ModDetailView"),
  items: () => import("./components/ItemCatalogView"),
  item: () => import("./components/ItemPageView"),
  bosses: () => import("./components/BossCompendiumView"),
  particles: () => import("./components/ParticleLibraryView"),
  mechanics: () => import("./components/MechanicsView"),
  structures: () => import("./components/StructuresView"),
  recipes: () => import("./components/RecipesView"),
  patchouli: () => import("./components/PatchouliView"),
  skilltree: () => import("./components/SkillTreeView"),
  tiers: () => import("./components/TierView"),
  faq: () => import("./components/FaqView"),
  progression: () => import("./components/ProgressionView"),
  iconlab: () => import("./components/IconLab"),
};

export const views = Object.fromEntries(Object.entries(loaders).map(([k, load]) => [k, lazy(load)]));

// Start downloading a route's code early (hover, focus, idle). Safe to call repeatedly:
// the module system caches the promise, and a failed prefetch is ignored.
export function prefetch(route) {
  loaders[route]?.().catch(() => {});
}

export const IDLE_PREFETCH = ["items", "recipes", "bosses", "item"];
