import React, { useEffect, useMemo, useState } from "react";
import Entity3DViewer from "./Entity3DViewer";
import { Stagger, Item, CountUp, spring } from "../motion";
import { clipLabel } from "../data/clipNames.js";
import { envFor } from "../data/viewerEnv.js";
import { fxFor } from "../data/attackFx.js";
import { normalizeText } from "../utils/search";

const TRAIT_ICONS = [
  [/xuyên khiên|Khiên/, "shield"], [/Lửa|Dung nham/, "magma_cream"], [/đẩy lùi/, "anvil"], [/nổ|Wither/, "tnt"],
  [/Giáp/, "iron_chestplate"], [/Hồi máu/, "golden_apple"], [/Bão cát/, "sand"], [/Bất tử|kéo lên cạn/, "heart_of_the_sea"],
  [/Yếu|Thánh Quang/, "glowstone_dust"], [/Dịch chuyển/, "ender_pearl"], [/Linh hồn/, "ghast_tear"],
  [/người chơi/, "emerald"], [/gai|Thạch anh/, "amethyst_shard"], [/Triệu hồi|Vex/, "nether_star"],
  [/Phụ tố|Trang bị/, "enchanted_book"], [/Đòn dậm/, "iron_axe"],
];
const TAB_ICON = { summon: "nether_star", fight: "iron_sword", loot: "emerald" };
const traitIcon = (t) => (TRAIT_ICONS.find(([re]) => re.test(t)) || [0, "paper"])[1];
const traitsOf = (e) => (e?.immunitiesVi || []).filter((im) => !/^(Damage Cap|Chống bắn xa)/.test(im));

export default function BossCompendiumView({ bosses, initialBossId, onOpenMod, onNavigate }) {
  const [tierFilter, setTierFilter] = useState("all");
  const [q, setQ] = useState("");
  const [selectedId, setSelectedId] = useState(initialBossId || bosses[0]?.id);
  const [sec, setSec] = useState(null);
  const [attacks, setAttacks] = useState([]);

  const tiers = useMemo(() => ["all", ...new Set(bosses.map((b) => b.tier))], [bosses]);
  const filtered = useMemo(() => {
    const nq = normalizeText(q);
    return bosses.filter((b) => (tierFilter === "all" || b.tier === tierFilter) && (!nq || normalizeText(`${b.nameVi} ${b.nameEn}`).includes(nq)));
  }, [bosses, tierFilter, q]);

  useEffect(() => {
    if (initialBossId) { setSelectedId(initialBossId); setTierFilter("all"); setQ(""); }
  }, [initialBossId]);

  const active = bosses.find((b) => b.id === selectedId) || filtered[0] || bosses[0];
  const traits = traitsOf(active);

  useEffect(() => {
    let off = false;
    setAttacks([]);
    const sk = new Set(["idle", "walk", "death", "sleep", "awake", "awaken", "spawn", "off", "sit", "stunned", "stun"]);
    if (!active?.modelPath) return undefined;
    fetch(active.modelPath.replace("/models/", "/animations/")).then((r) => (r.ok ? r.json() : null)).then((a) => {
      if (off || !a?.clips) return;
      setAttacks([...new Set(Object.keys(a.clips).filter((n) => !sk.has(n) && !n.endsWith("_death")).map(clipLabel))]);
    }).catch(() => {});
    return () => { off = true; };
  }, [active?.modelPath]);

  // Tabs follow what a player asks in order: how do I start the fight, how do I survive it, what do I get.
  const hasSummon = !!(active?.biomeVi || active?.summonVi || (active?.summonStepsVi || []).length);
  const hasFight = !!((active?.phasesVi || []).length || active?.tacticVi || (active?.movesVi || []).length || (active?.mechVi || []).length || (active?.limitsVi || []).length || attacks.length);
  const hasLoot = !!((active?.drops || []).length || (active?.dropsVi || []).length);
  const tabs = [hasSummon && ["summon", "Cách triệu hồi"], hasFight && ["fight", "Đòn đánh và khắc chế"], ["loot", "Phần thưởng"]].filter(Boolean);
  const cur = tabs.find(([id]) => id === sec) ? sec : tabs[0][0];

  if (!active) return null;

  return (
    <div className="article-wrap pg">
      <header className="st-head">
        <h1>Bách khoa Boss</h1>
        <p>{bosses.length} boss và quái. Chọn một mục để xem chỉ số, mô hình 3D, cách triệu hồi và cách đánh.</p>
      </header>

      <div className="bs-pick">
        <div className="pg-kinds" role="group" aria-label="Phân loại">
          {tiers.map((t) => (
            <button key={t} type="button" className="pg-kind" aria-pressed={tierFilter === t} onClick={() => setTierFilter(t)}>{t === "all" ? "Tất cả" : t}</button>
          ))}
        </div>
        <select className="pg-select bs-select" aria-label="Chọn boss" value={active.id} onChange={(e) => setSelectedId(e.target.value)}>
          {filtered.map((b) => <option key={b.id} value={b.id}>{b.nameVi}{b.hp != null ? ` (${b.hp} HP)` : ""}</option>)}
          {!filtered.some((b) => b.id === active.id) && <option value={active.id}>{active.nameVi}</option>}
        </select>
      </div>

      <div className="bs-layout">
        <div className="bs-main">
          <div className="boss-bar-wrap">
            <h2 className="bs-name">{active.nameVi} <span>{active.nameEn}</span></h2>
            {active.hp == null && active.descVi && <p className="bs-desc">{active.descVi}</p>}
            {active.hp != null && (
              <Stagger className="stat-grid" key={`st-${active.id}`}>
                {[
                  ["gui_heart_full", "Máu", active.hp, "gui"],
                  ["gui_armor", "Giáp", active.armor ?? 0, "gui"],
                  ["iron_sword", "Sát thương", active.attack ?? "—"],
                  active.speed != null && ["leather_boots", "Tốc độ", active.speed],
                  active.follow != null && ["ender_eye", "Tầm phát hiện", `${active.follow} block`],
                  active.kbres != null && ["shield", "Kháng đẩy lùi", `${Math.round(active.kbres * 100)}%`],
                  active.damageCap && ["totem_of_undying", "Giới hạn sát thương", `${active.damageCap} HP/đòn`],
                  active.antiRange && ["bow", "Chống bắn xa", `> ${active.antiRange} block`],
                ].filter(Boolean).map(([ic, label, val, kind]) => (
                  <Item className="stat-tile" key={label} whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} transition={spring}>
                    <img className={kind === "gui" ? "gui-ico" : ""} src={`./assets/ui/${ic}.png`} alt="" />
                    <div><strong>{typeof val === "number" ? <CountUp value={val} /> : val}</strong><span>{label}</span></div>
                  </Item>
                ))}
              </Stagger>
            )}
            {traits.length > 0 && (
              <Stagger className="trait-list" key={`tr-${active.id}`} delay={0.05}>
                {traits.map((t) => <Item as="span" key={t} className="trait"><img src={`./assets/ui/tag_${traitIcon(t)}.png`} alt="" />{t}</Item>)}
              </Stagger>
            )}
          </div>

          <Entity3DViewer modelPath={active.modelPath} skinPath={active.skinPath} env={envFor(active.id)} fx={fxFor(active.id)} title={active.nameVi} height={360} />

          <div className="st-tabs" role="tablist" aria-label="Thông tin chiến đấu">
            {tabs.map(([id, label]) => (
              <button key={id} type="button" role="tab" aria-selected={cur === id} className={`st-tab ${cur === id ? "on" : ""}`} onClick={() => setSec(id)}>
                <img src={`./assets/ui/${TAB_ICON[id]}.png`} alt="" width="20" height="20" className="sec-ico" />{label}
              </button>
            ))}
          </div>

          {cur === "summon" && (
            <div className="bs-sec">
              {active.biomeVi && <p><strong>Khu vực:</strong> {active.biomeVi}</p>}
              {active.locatorVi && <p><strong>Vật phẩm định vị:</strong> {active.locatorVi}</p>}
              <ol className="st-bullets">
                {(active.summonStepsVi?.length ? active.summonStepsVi : [active.summonVi]).filter(Boolean).map((s, i) => <li key={i}>{s}</li>)}
              </ol>
              {active.respawnVi && <p className="bs-note"><strong>Nhiều người chơi:</strong> {active.respawnVi}</p>}
            </div>
          )}

          {cur === "fight" && (
            <div className="bs-sec">
              {active.tacticVi && <p className="st-tip"><strong>Chiến thuật chung:</strong> {active.tacticVi}</p>}
              {(active.phasesVi || []).length > 0 && (
                <ul className="st-bullets">{active.phasesVi.map((p, i) => <li key={i}>{p}</li>)}</ul>
              )}
              {(active.movesVi || []).length > 0 && (
                <div className="st-list">
                  {active.movesVi.map((m, i) => (
                    <details key={i} className="st-row">
                      <summary><span className="st-row-name">{m.name}</span><span className="st-row-meta">Xem cách khắc chế</span></summary>
                      <div className="st-row-body">
                        <p>{m.desc}</p>
                        {m.counter && <p className="bs-counter"><strong>Khắc chế:</strong> {m.counter}</p>}
                      </div>
                    </details>
                  ))}
                </div>
              )}
              {(active.mechVi || []).length > 0 && (
                <details className="st-row">
                  <summary><span className="st-row-name">Sát thương từng đòn</span><span className="st-row-meta">{active.mechVi.length} đòn</span></summary>
                  <div className="st-row-body">
                    <p className="bs-note">Giá trị mặc định đọc từ cấu hình của mod. Sát thương thực tế còn phụ thuộc độ khó và giáp.</p>
                    <dl className="st-facts">{active.mechVi.map((m) => <div key={m.name}><dt>{m.name}</dt><dd>{m.desc}</dd></div>)}</dl>
                    {(active.limitsVi || []).length > 0 && <ul className="st-bullets">{active.limitsVi.map((l) => <li key={l}>{l}</li>)}</ul>}
                  </div>
                </details>
              )}
              {attacks.length > 0 && (
                <details className="st-row">
                  <summary><span className="st-row-name">Danh sách animation đòn đánh</span><span className="st-row-meta">{attacks.length}</span></summary>
                  <div className="st-row-body"><div className="st-chips">{attacks.map((a) => <span key={a} className="st-chip static">{a}</span>)}</div></div>
                </details>
              )}
            </div>
          )}

          {cur === "loot" && (
            <div className="bs-sec">
              {(active.drops || []).length > 0 && onNavigate ? (
                <div className="st-chips">
                  {active.drops.map((d) => <button key={d.id} type="button" className="st-chip" onClick={() => onNavigate(`item/${d.id}`)}>{d.nameVi}</button>)}
                </div>
              ) : (
                <p>{(active.dropsVi || []).join(", ") || "Chưa có dữ liệu phần thưởng cho mục này."}</p>
              )}
              <button type="button" className="st-link" onClick={() => onOpenMod(active.modid)}>Xem mod {active.modid}</button>
            </div>
          )}
        </div>

        <aside className="bs-list" aria-label="Danh sách boss">
          <input type="search" className="st-search" placeholder="Tìm boss" aria-label="Tìm boss" value={q} onChange={(e) => setQ(e.target.value)} />
          <ul className="pg-list">
            {filtered.map((b) => (
              <li key={b.id}>
                <button type="button" className="pg-row bs-item" aria-current={active.id === b.id ? "true" : undefined} onClick={() => setSelectedId(b.id)}>
                  <span className="pg-main"><strong>{b.nameVi}</strong></span>
                  {b.hp != null && <span className="pg-tag">{b.hp} HP</span>}
                </button>
              </li>
            ))}
            {filtered.length === 0 && <li className="pg-sub" style={{ padding: 8 }}>Không có boss khớp "{q}".</li>}
          </ul>
        </aside>
      </div>
    </div>
  );
}
