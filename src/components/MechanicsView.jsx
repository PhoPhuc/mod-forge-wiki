import React, { useMemo, useState } from "react";
import { m as mo, Stagger, Item, AnimatePresence, ease } from "../motion";
import mechanicsData from "../data/mechanics.json";
import { CRAFTING_STATIONS, MASTER_KEYBINDS } from "../data/wikiGuides";
import { normalizeText, stripSectionCodes } from "../utils/search";

const GROUPS = [
  ["all", "Tất cả"], ["celestisynth", "Celestisynth"], ["cataclysm", "Cataclysm"], ["simplyswords", "Simply Swords"], ["backpack", "Ba lô"],
];
const PAGE = 40;

// Every skill source becomes one shape: a name, one line of "when does it fire", and the details behind a click.
function skillRows() {
  const rows = [];
  for (const w of mechanicsData.celestisynthWeapons) {
    rows.push({ key: `c-${w.id}`, group: "celestisynth", id: w.id, icon: w.icon, animated: w.animated, name: w.nameVi,
      sub: `${w.skills.length} kỹ năng, ${w.passives.length} nội tại`,
      body: [...w.passives.map((p) => ({ tag: `Nội tại: ${p.name}`, text: p.desc })), ...w.skills.map((s) => ({ tag: s.condition, text: [s.name, s.desc].filter(Boolean).join(": ") }))] });
  }
  for (const c of mechanicsData.cataclysmAbilities) {
    rows.push({ key: `k-${c.id}`, group: "cataclysm", id: c.id, icon: c.icon, animated: c.animated, name: c.nameVi, sub: c.triggerVi, body: [{ tag: c.category, text: c.lines.join(" ") }] });
  }
  for (const u of mechanicsData.simplySwords.uniqueEffects) {
    rows.push({ key: `u-${u.id}`, group: "simplyswords", id: u.id, icon: u.icon, name: stripSectionCodes(u.nameVi), sub: u.effectName, body: [{ tag: u.effectName, text: u.lines.join(" ") }] });
  }
  for (const r of mechanicsData.simplySwords.runicPowers) {
    rows.push({ key: `r-${r.id}`, group: "simplyswords", id: null, icon: null, name: r.effectName, sub: "Sức mạnh cổ ngữ", body: [{ tag: "Cổ ngữ", text: r.lines.join(" ") }] });
  }
  for (const b of mechanicsData.backpackAbilities) {
    rows.push({ key: `b-${b.id}`, group: "backpack", id: b.id, icon: b.icon, name: b.nameVi, sub: b.abilityVi, body: [{ tag: "Kỹ năng", text: b.abilityVi }] });
  }
  return rows;
}
const ALL_SKILLS = skillRows();

function Section({ title, meta, open = false, children }) {
  return (
    <details className="st-row" open={open}>
      <summary><span className="st-row-name">{title}</span>{meta && <span className="st-row-meta">{meta}</span>}</summary>
      <div className="st-row-body">{children}</div>
    </details>
  );
}

export default function MechanicsView({ entities, onNavigate }) {
  const [tab, setTab] = useState("skills");
  const [group, setGroup] = useState("all");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(() => new Set());
  const [limit, setLimit] = useState(PAGE);

  const majorBosses = useMemo(() => entities.filter((e) => e.tier === "Đại Boss" || e.tier === "Boss Phép thuật"), [entities]);
  const skills = useMemo(() => {
    const nq = normalizeText(q);
    return ALL_SKILLS.filter((r) => (group === "all" || r.group === group) && (!nq || normalizeText(`${r.name} ${r.sub} ${r.body.map((b) => `${b.tag} ${b.text}`).join(" ")}`).includes(nq)));
  }, [group, q]);
  const toggle = (k) => setOpen((s) => { const n = new Set(s); n.has(k) ? n.delete(k) : n.add(k); return n; });
  const sp = mechanicsData.apotheosisSpawner;

  const tabs = [["skills", "Kỹ năng vũ khí và giáp"], ["bosses", "Triệu hồi boss"], ["spawner", "Lồng triệu hồi"], ["stations", "Trạm chế tạo và phím"]];

  return (
    <div className="article-wrap pg">
      <header className="st-head">
        <h1>Cơ chế và kỹ năng</h1>
        <p>Tra nhanh kỹ năng vũ khí, cách triệu hồi boss, lồng triệu hồi Apotheosis và các phím điều khiển.</p>
      </header>

      <div className="st-tabs" role="tablist" aria-label="Chủ đề">
        {tabs.map(([id, label]) => (
          <button key={id} type="button" role="tab" aria-selected={tab === id} className={`st-tab ${tab === id ? "on" : ""}`} onClick={() => setTab(id)}>{label}</button>
        ))}
      </div>

      {tab === "skills" && (
        <>
          <div className="pg-bar">
            <input type="search" className="st-search" placeholder="Tìm vũ khí, phím kích hoạt, hiệu ứng" aria-label="Tìm kỹ năng" value={q} onChange={(e) => { setQ(e.target.value); setLimit(PAGE); }} />
            <div className="pg-kinds" role="group" aria-label="Nguồn kỹ năng">
              {GROUPS.map(([id, label]) => (
                <button key={id} type="button" className="pg-kind" aria-pressed={group === id} onClick={() => { setGroup(id); setLimit(PAGE); }}>{label}</button>
              ))}
            </div>
          </div>
          {skills.length === 0 ? (
            <div className="st-empty"><p>Không có kỹ năng khớp "{q}".</p><button type="button" className="mc-btn" onClick={() => { setQ(""); setGroup("all"); }}>Xóa bộ lọc</button></div>
          ) : (
            <>
              <p className="pg-count" style={{ margin: 0 }} aria-live="polite">{skills.length} mục</p>
              <Stagger as="ul" className="pg-list" delay={0.02} key={`${group}|${q}`}>
                {skills.slice(0, limit).map((r, idx) => {
                  const o = open.has(r.key);
                  const Row = idx < 14 ? Item : "li";
                  return (
                    <Row as="li" key={r.key}>
                      <button type="button" className="pg-row" aria-expanded={o} onClick={() => toggle(r.key)}>
                        {r.icon ? <img src={r.icon} alt="" width="32" height="32" loading="lazy" className={`pg-ico item-icon ${r.animated ? "animated" : ""}`} /> : <span className="pg-ico" />}
                        <span className="pg-main"><strong>{r.name}</strong><span className="pg-sub">{r.sub}</span></span>
                        <span className="pg-tag">{o ? "Thu gọn" : "Chi tiết"}</span>
                      </button>
                      <AnimatePresence initial={false}>
                        {o && (
                          <mo.div className="pg-detail" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0, transition: { duration: 0.22, ease } }} exit={{ opacity: 0, transition: { duration: 0.1 } }}>
                            <dl className="st-facts">{r.body.map((b, i) => <div key={i}><dt>{b.tag}</dt><dd>{b.text}</dd></div>)}</dl>
                            {r.id && <button type="button" className="st-link" onClick={() => onNavigate(`item/${r.id}`)}>Mở trang vật phẩm</button>}
                          </mo.div>
                        )}
                      </AnimatePresence>
                    </Row>
                  );
                })}
              </Stagger>
              {skills.length > limit && <button type="button" className="mc-btn pg-more" onClick={() => setLimit((l) => l + PAGE)}>Xem thêm ({skills.length - limit} còn lại)</button>}
            </>
          )}
        </>
      )}

      {tab === "bosses" && (
        <>
          <p className="st-tip"><strong>Mẹo cho server:</strong> dùng Bộ Hồi sinh Trùm để đánh lại boss của L_Ender's Cataclysm mà không phải dựng lại nghi thức. Chi tiết đòn đánh và cách khắc chế nằm ở trang từng boss.</p>
          <Stagger as="ul" className="pg-list" delay={0.04}>
            {majorBosses.map((b) => {
              const k = `boss-${b.id}`; const o = open.has(k);
              return (
                <Item as="li" key={b.id}>
                  <button type="button" className="pg-row" aria-expanded={o} onClick={() => toggle(k)}>
                    <span className="pg-main"><strong>{b.nameVi}</strong><span className="pg-sub">{b.locatorVi || b.biomeVi}</span></span>
                    <span className="pg-tag">{o ? "Thu gọn" : "Các bước"}</span>
                  </button>
                  <AnimatePresence initial={false}>
                  {o && (
                    <mo.div className="pg-detail bs-sec" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0, transition: { duration: 0.22, ease } }} exit={{ opacity: 0, transition: { duration: 0.1 } }}>
                      {b.biomeVi && <p><strong>Khu vực:</strong> {b.biomeVi}</p>}
                      <ol className="st-bullets">{(b.summonStepsVi?.length ? b.summonStepsVi : [b.summonVi]).filter(Boolean).map((s, i) => <li key={i}>{s}</li>)}</ol>
                      {b.respawnVi && <p className="bs-note"><strong>Triệu hồi lại:</strong> {b.respawnVi}</p>}
                      <button type="button" className="st-link" onClick={() => onNavigate(`bosses/${b.id}`)}>Xem mô hình 3D và cách khắc chế</button>
                    </mo.div>
                  )}
                  </AnimatePresence>
                </Item>
              );
            })}
          </Stagger>
        </>
      )}

      {tab === "spawner" && (
        <>
          <div className="bs-sec">
            <p><strong>Thu thập và đổi quái:</strong> {sp.silkTouchNoteVi}</p>
            <p><strong>Đảo ngược hiệu ứng:</strong> {sp.invertItem.noteVi}</p>
            <p className="bs-note">Cầm vật phẩm ở tay chính rồi bấm vào lồng để đổi chỉ số tương ứng.</p>
          </div>
          <Stagger as="ul" className="pg-list" delay={0.03}>
            {sp.modifiers.map((m) => (
              <Item as="li" key={m.key}>
                <div className="pg-row" style={{ cursor: "default" }}>
                  {m.icon ? <img src={m.icon} alt="" width="32" height="32" loading="lazy" className="pg-ico item-icon" /> : <span className="pg-ico" />}
                  <span className="pg-main"><strong>{m.itemNameVi}</strong><span className="pg-sub">{m.statVi}</span></span>
                  <span className="pg-tag vi">{m.effectVi}</span>
                </div>
              </Item>
            ))}
          </Stagger>
        </>
      )}

      {tab === "stations" && (
        <Stagger className="st-list" delay={0.05}>
          {CRAFTING_STATIONS.map((st, i) => (
            <Item key={st.modid}><Section key={st.modid} title={`${st.mod}: ${st.title}`} meta={`${st.steps.length} bước`} open={i === 0}>
              <ol className="st-bullets">{st.steps.map((s, j) => <li key={j}><strong>{s.station}.</strong> {s.role}</li>)}</ol>
              <button type="button" className="st-link" onClick={() => onNavigate(`mod/${st.modid}`)}>Xem trang {st.mod}</button>
            </Section></Item>
          ))}
          {MASTER_KEYBINDS.map((g) => (
            <Item key={g.group}><Section key={g.group} title={`Phím: ${g.group}`} meta={`${g.items.length} phím`}>
              <dl className="st-facts">{g.items.map((it, i) => <div key={i}><dt>{it.key}</dt><dd>{it.action}</dd></div>)}</dl>
            </Section></Item>
          ))}
        </Stagger>
      )}
    </div>
  );
}
