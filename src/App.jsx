import React, { Suspense, startTransition, useEffect, useLayoutEffect, useMemo, useRef, useState, useTransition } from "react";
import modsData from "./data/mods.json";
import itemsRaw from "./data/items.json";
import descData from "./data/descriptions.json";
import tierData from "./data/itemTiers.json";
import recipesData from "./data/recipes.json";
import patchouliData from "./data/patchouli.json";
import entitiesData from "./data/entities.json";

import { m, AnimatePresence, pageVariants } from "./motion";
import TopBar from "./components/TopBar";
import Sidebar from "./components/Sidebar";
import SearchModal from "./components/SearchModal";
import HomeView from "./components/HomeView";
import { views, prefetch, IDLE_PREFETCH } from "./routes";

const AllModsView = views.mods, ModDetailView = views.mod, ItemCatalogView = views.items, ItemPageView = views.item,
  BossCompendiumView = views.bosses, ParticleLibraryView = views.particles, MechanicsView = views.mechanics,
  StructuresView = views.structures, RecipesView = views.recipes, PatchouliView = views.patchouli,
  ProgressionView = views.progression, FaqView = views.faq, TierView = views.tiers, SkillTreeView = views.skilltree, IconLab = views.iconlab;

const TITLES = { home: "Trang chủ", mods: "Tất cả mod", items: "Danh mục vật phẩm", bosses: "Bách khoa Boss", particles: "Thư viện hạt", mechanics: "Cơ chế boss", structures: "Công trình và quần xã", recipes: "Công thức chế tạo", patchouli: "Sách Patchouli", progression: "Lộ trình chinh phục", faq: "Hỏi đáp & Tối ưu sức mạnh", tiers: "Tier và Thuộc tính", skilltree: "Cây kỹ năng bị động" };

function PageLoading() {
  return (
    <div className="page-loading" role="status" aria-live="polite">
      <span className="page-loading-bar" aria-hidden="true" />
      <p>Đang tải trang</p>
    </div>
  );
}

const itemsData = itemsRaw.map((it) => {
  const d = descData[it.id];
  const tr = tierData[it.id];
  it = tr ? { ...it, tier: tr } : it;
  return d ? { ...it, func: d.func, obtain: d.obtain, stats: d.stats, skills: d.skills, conf: d.conf, nameVi: d.nameVi || it.nameVi } : it;
});

function parseHash() {
  const raw = (window.location.hash || "#home").replace(/^#/, "");
  const parts = raw.split("/").filter(Boolean);
  return { route: parts[0] || "home", arg1: parts[1] || null, arg2: parts.slice(2).join("/") || null };
}

export default function App() {
  const [nav, setNav] = useState(parseHash);
  const [pending, startNav] = useTransition();
  const mainRef = useRef(null);
  const navType = useRef("push");
  const scrollMemo = useRef(new Map());
  const curKey = useRef(window.location.hash || "#home");
  const firstPaint = useRef(true);
  const [searchOpen, setSearchOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const setSelectedItem = (it) => { if (it) navigate(`item/${it.id}`); };

  const itemsById = useMemo(() => {
    const map = {};
    for (const [id, v] of Object.entries(recipesData.vanilla)) map[id] = { ...v, modid: "minecraft", kind: "item", nameEn: "", loreVi: [], vanilla: true };
    for (const it of itemsData) map[it.id] = it;
    return map;
  }, []);

  const kindCounts = useMemo(() => {
    const c = {};
    for (const it of itemsData) if (it.modid !== "minecraft") c[it.kind] = (c[it.kind] || 0) + 1;
    return c;
  }, []);

  const patchouliCount = useMemo(
    () => patchouliData.reduce((acc, b) => acc + b.entries.length, 0),
    []
  );

  useEffect(() => {
    document.documentElement.removeAttribute("data-theme");
    localStorage.removeItem("wiki_theme");
  }, []);

  useEffect(() => {
    // The old page stays on screen until the next one (and its lazy code) is ready.
    const onHash = () => startNav(() => setNav(parseHash()));
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((v) => !v);
      } else if (e.key === "Escape") {
        setSearchOpen(false);
              }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const navigate = (hashPath) => {
    window.location.hash = hashPath;
  };

  // Remember each page's scroll position; restore it on Back/Forward, start at the top otherwise.
  useEffect(() => {
    const api = window.navigation;
    const onNav = (e) => { navType.current = e.navigationType; };
    api?.addEventListener?.("navigate", onNav);
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => { raf = 0; scrollMemo.current.set(curKey.current, window.scrollY); });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { api?.removeEventListener?.("navigate", onNav); window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);

  useLayoutEffect(() => {
    const key = window.location.hash || "#home";
    curKey.current = key;
    const saved = scrollMemo.current.get(key) || 0;
    if (navType.current === "traverse" && saved > 0) {
      let tries = 0;
      const restore = () => {
        window.scrollTo(0, saved);
        if (Math.abs(window.scrollY - saved) > 2 && tries++ < 30) requestAnimationFrame(restore);
      };
      restore();
    } else {
      window.scrollTo(0, 0);
    }
    navType.current = "push";
    if (!firstPaint.current) mainRef.current?.focus({ preventScroll: true });
    firstPaint.current = false;
  }, [nav.route, nav.arg1, nav.arg2]);

  // Start loading a page's code as soon as someone points at or tabs to its link, and warm
  // the common ones when the browser is idle.
  useEffect(() => {
    const warm = (e) => {
      const a = e.target.closest?.('a[href^="#"]');
      if (a) prefetch(a.getAttribute("href").slice(1).split("/")[0]);
    };
    document.addEventListener("pointerover", warm, { passive: true });
    document.addEventListener("focusin", warm);
    const idle = window.requestIdleCallback || ((f) => setTimeout(f, 1500));
    const id = idle(() => IDLE_PREFETCH.forEach(prefetch));
    return () => {
      document.removeEventListener("pointerover", warm);
      document.removeEventListener("focusin", warm);
      (window.cancelIdleCallback || clearTimeout)(id);
    };
  }, []);

  useEffect(() => {
    const it = nav.route === "item" ? itemsById[[nav.arg1, nav.arg2].filter(Boolean).join("/")] : null;
    const boss = nav.route === "bosses" && nav.arg1 ? entitiesData.find((b) => b.id === nav.arg1) : null;
    const mod = nav.route === "mod" ? modsData.find((m) => m.modid === nav.arg1) : null;
    const label = it?.nameVi || boss?.nameVi || mod?.name || TITLES[nav.route] || "Wiki";
    document.title = `${label} · Bách Khoa Modpack 1.20.1`;
  }, [nav, itemsById]);

  const activeMod = nav.route === "mod" ? modsData.find((m) => m.modid === nav.arg1) : null;

  return (
    <div className="wiki-shell">
      <TopBar
        onOpenSearch={() => setSearchOpen(true)}
        onToggleSidebar={() => setSidebarOpen((v) => !v)}
        onNavigate={navigate}
      />

      <div className="wiki-body">
        <Sidebar
          counts={kindCounts}
          activeRoute={nav.route}
          activeModId={nav.arg1}
          activeKind={nav.route === "items" ? nav.arg2 : null}
          isOpen={sidebarOpen}
          onNavigate={navigate}
          onCloseMobile={() => setSidebarOpen(false)}
        />

        <main className="main-content" ref={mainRef} tabIndex={-1} aria-busy={pending}>
          {pending && <div className="nav-progress" aria-hidden="true" />}
          <Suspense fallback={<PageLoading />}>
          <m.div key={`${nav.route}/${nav.route === "mod" || nav.route === "item" ? `${nav.arg1}/${nav.arg2 || ""}` : ""}`} variants={pageVariants} initial="hidden" animate="show">
          {nav.route === "home" && (
            <HomeView
              mods={modsData}
              items={itemsData}
              recipes={recipesData.recipes}
              entities={entitiesData}
              patchouliCount={patchouliCount}
              itemsById={itemsById}
              vanillaMap={recipesData.vanilla}
              onNavigate={navigate}
              onSelectMod={(id) => navigate(`mod/${id}`)}
              onSelectItem={setSelectedItem}
            />
          )}
          {nav.route === "mods" && (
            <AllModsView mods={modsData} onSelectMod={(id) => navigate(`mod/${id}`)} />
          )}
          {nav.route === "mod" && activeMod && (
            <ModDetailView
              mod={activeMod}
              items={itemsData}
              recipes={recipesData.recipes}
              bosses={entitiesData}
              itemsById={itemsById}
              vanillaMap={recipesData.vanilla}
              onBack={() => navigate("mods")}
              onSelectItem={setSelectedItem}
              onNavigate={navigate}
            />
          )}
          {nav.route === "items" && (
            <ItemCatalogView key={`${nav.arg1}/${nav.arg2}`} items={itemsData} mods={modsData} initialMod={nav.arg1} initialKind={nav.arg2} onSelectItem={setSelectedItem} />
          )}
          {nav.route === "bosses" && (
            <BossCompendiumView
              bosses={entitiesData}
              initialBossId={nav.arg1}
              onOpenMod={(id) => navigate(`mod/${id}`)}
              onNavigate={navigate}
            />
          )}
          {nav.route === "particles" && <ParticleLibraryView bosses={entitiesData} onNavigate={navigate} />}
          {nav.route === "skilltree" && <SkillTreeView key={nav.arg1 || "skilltree"} initialTab={nav.arg1} onNavigate={navigate} itemsById={itemsById} />}
          {nav.route === "tiers" && <TierView key={nav.arg1 || "tiers"} initialTab={nav.arg1} onNavigate={navigate} itemsById={itemsById} bosses={entitiesData} />}
          {nav.route === "faq" && <FaqView key={nav.arg1 || "faq"} initialId={nav.arg1} onNavigate={navigate} itemsById={itemsById} bosses={entitiesData} />}
          {nav.route === "mechanics" && (
            <MechanicsView entities={entitiesData} onNavigate={navigate} />
          )}
          {nav.route === "structures" && (
            <StructuresView onNavigate={navigate} />
          )}
          {nav.route === "recipes" && (
            <RecipesView
              recipes={recipesData.recipes}
              itemsById={itemsById}
              vanillaMap={recipesData.vanilla}
              onSelectItem={setSelectedItem}
            />
          )}
          {nav.route === "patchouli" && (
            <PatchouliView
              books={patchouliData}
              initialModId={nav.arg1}
              initialEntryId={nav.arg2}
            />
          )}
          {nav.route === "item" && (
            <ItemPageView
              itemId={[nav.arg1, nav.arg2].filter(Boolean).join("/")}
              items={itemsData}
              itemsById={itemsById}
              mods={modsData}
              recipes={recipesData.recipes}
              vanillaMap={recipesData.vanilla}
              onNavigate={navigate}
            />
          )}
          {nav.route === "iconlab" && <IconLab />}
          {nav.route === "progression" && <ProgressionView onNavigate={navigate} />}
          </m.div>
          </Suspense>
        </main>
      </div>

      <AnimatePresence>
      {searchOpen && <SearchModal
        isOpen
        onClose={() => setSearchOpen(false)}
        mods={modsData}
        items={itemsData}
        bosses={entitiesData}
        patchouliBooks={patchouliData}
        onSelectMod={(id) => navigate(`mod/${id}`)}
        onSelectItem={setSelectedItem}
        onNavigate={navigate}
      />}
      </AnimatePresence>

    </div>
  );
}
