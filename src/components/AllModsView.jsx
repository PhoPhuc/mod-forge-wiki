import React, { useMemo, useState } from "react";
import { Stagger, Item } from "../motion";
import { normalizeText } from "../utils/search";
import { useSticky } from "../utils/useSticky";

export default function AllModsView({ mods, onSelectMod }) {
  const [q, setQ] = useSticky("mods.q", "");
  const [cat, setCat] = useSticky("mods.cat", "all");

  const cats = useMemo(() => {
    const c = {};
    for (const m of mods) c[m.category] = (c[m.category] || 0) + 1;
    return Object.entries(c).sort((a, b) => b[1] - a[1]);
  }, [mods]);

  const filtered = useMemo(() => {
    const nq = normalizeText(q);
    const hit = mods.filter((m) => (cat === "all" || m.category === cat) && (!nq || normalizeText(`${m.name} ${m.modid} ${m.category} ${m.summaryVi || ""}`).includes(nq)));
    // Name matches first: someone typing "iron" wants Iron's Spells, not a mod that mentions iron in passing.
    return nq ? [...hit].sort((a, b) => (Number(normalizeText(b.name).includes(nq)) - Number(normalizeText(a.name).includes(nq))) || (b.itemCount - a.itemCount)) : hit;
  }, [mods, q, cat]);

  return (
    <div className="article-wrap pg">
      <header className="st-head">
        <h1>Mod trong modpack</h1>
        <p>{mods.length} mod. Bấm một mod để xem nó thêm gì vào game.</p>
      </header>

      <div className="pg-bar">
        <input type="search" className="st-search" placeholder="Tìm mod theo tên hoặc chức năng" aria-label="Tìm mod" value={q} onChange={(e) => setQ(e.target.value)} />
        <select className="pg-select" aria-label="Lọc theo nhóm" value={cat} onChange={(e) => setCat(e.target.value)}>
          <option value="all">Mọi nhóm</option>
          {cats.map(([c, n]) => <option key={c} value={c}>{c} ({n})</option>)}
        </select>
        <span className="pg-count" aria-live="polite">{filtered.length} mod</span>
      </div>

      {filtered.length === 0 ? (
        <div className="st-empty">
          <p>Không có mod khớp "{q}".</p>
          <button type="button" className="mc-btn" onClick={() => { setQ(""); setCat("all"); }}>Xóa bộ lọc</button>
        </div>
      ) : (
        <Stagger as="ul" className="pg-list" delay={0.02}>
          {filtered.map((m, idx) => {
            const Row = idx < 14 ? Item : "li";
            return (
            <Row as="li" key={m.modid}>
              <a href={`#mod/${m.modid}`} className="pg-row" onClick={(e) => { e.preventDefault(); onSelectMod(m.modid); }}>
                {(m.logoPath || m.iconUrl) ? <img src={m.logoPath || m.iconUrl} alt="" width="32" height="32" loading="lazy" className="pg-ico" /> : <span className="pg-ico" />}
                <span className="pg-main">
                  <strong>{m.name}</strong>
                  <span className="pg-sub">{m.summaryVi || m.category}</span>
                </span>
                <span className={`pg-tag ${m.translated ? "vi" : ""}`}>
                  {m.itemCount > 0 ? `${m.itemCount} mục` : "Thư viện"}{m.translated ? ", Việt hóa" : ""}
                </span>
              </a>
            </Row>
            );
          })}
        </Stagger>
      )}
    </div>
  );
}
