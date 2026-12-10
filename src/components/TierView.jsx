import React, { useMemo, useState } from "react";
import { LADDERS, WEAPON_STAGES } from "../data/tiers";
import gems from "../data/gems.json";
import attrGroups from "../data/attributes.json";
import { normalizeText } from "../utils/search";

const TABS = [
  { id: "ladder", label: "Bậc trong game", icon: "nether_star" },
  { id: "gem", label: "Xếp hạng ngọc", icon: "emerald" },
  { id: "weapon", label: "Xếp hạng vũ khí", icon: "diamond_sword" },
  { id: "boss", label: "Xếp hạng Boss", icon: "totem_of_undying" },
  { id: "attr", label: "Thuộc tính", icon: "enchanted_book" },
];

function ItemChip({ it, onNavigate }) {
  return (
    <a href={`#item/${it.id}`} className="faq-chip" onClick={(e) => { e.preventDefault(); onNavigate(`item/${it.id}`); }}>
      {it.icon && <img src={it.icon} alt="" />}<span>{it.nameVi}</span>
    </a>
  );
}

function TierRow({ tier, label, note, children }) {
  return (
    <div className={`tier-row tier-${tier.toLowerCase()}`}>
      <div className="tier-label"><strong>{tier}</strong><span>{label}</span></div>
      <div className="tier-body">
        {note && <p className="tier-note">{note}</p>}
        <div className="faq-chips">{children}</div>
      </div>
    </div>
  );
}

const gemTier = (g) => (g.lines.length >= 5 ? "S" : g.lines.length === 4 ? "A" : g.lines.length === 3 ? "B" : "C");
const GEM_LABEL = { S: "Phủ 5 loại đồ", A: "Phủ 4 loại đồ", B: "Phủ 3 loại đồ", C: "Chuyên biệt" };

const bossScore = (b) => (b.hp || 0) * (1 + (b.armor || 0) / 20) * (b.attack || 8);

export default function TierView({ initialTab, itemsById = {}, bosses = [], onNavigate }) {
  const [tab, setTab] = useState(TABS.some((t) => t.id === initialTab) ? initialTab : "ladder");
  const [q, setQ] = useState("");
  const nq = normalizeText(q);

  const gemRows = useMemo(() => {
    const out = { S: [], A: [], B: [], C: [] };
    gems.forEach((g) => out[gemTier(g)].push(g));
    return out;
  }, []);

  const bossRows = useMemo(() => {
    const pool = bosses.filter((b) => b.hp && (b.tier === "Đại Boss" || b.tier === "Boss Phép thuật" || b.tier === "Tiểu Boss"));
    const scored = pool.map((b) => ({ b, s: bossScore(b) })).sort((x, y) => y.s - x.s);
    const n = scored.length;
    const out = { S: [], A: [], B: [], C: [] };
    scored.forEach((r, i) => {
      const p = i / n;
      out[p < 0.15 ? "S" : p < 0.4 ? "A" : p < 0.7 ? "B" : "C"].push(r.b);
    });
    return out;
  }, [bosses]);

  const resolve = (ids) => ids.map((id) => itemsById[id]).filter((it) => it && it.nameVi);

  return (
    <div className="article-wrap tier-wrap">
      <div className="filter-bar" role="tablist" aria-label="Loại bậc">
        {TABS.map((t) => (
          <button key={t.id} type="button" role="tab" aria-selected={tab === t.id} className={`tab-btn ${tab === t.id ? "active" : ""}`} onClick={() => setTab(t.id)}>
            <img src={`./assets/ui/${t.icon}.png`} alt="" className="faq-cat-ico" />{t.label}
          </button>
        ))}
      </div>

      {tab === "ladder" && (
        <div className="tier-ladders">
          <p className="faq-note">Thứ tự bậc lấy từ công thức và dữ liệu của chính mod: bậc sau cần bậc trước hoặc mạnh hơn bậc trước.</p>
          {LADDERS.map((l) => (
            <section key={l.id} className="ladder">
              <h2 className="faq-h">{l.title}</h2>
              <p className="faq-note">{l.note}</p>
              <ol className="ladder-steps">
                {l.steps.map((s, i) => {
                  const its = resolve(s.items);
                  return (
                    <li key={s.label} className="ladder-step">
                      <span className="ladder-n">{i + 1}</span>
                      <strong>{s.label}</strong>
                      {s.note && <span className="ladder-sub">{s.note}</span>}
                      {its.length > 0 && <div className="faq-chips">{its.map((it) => <ItemChip key={it.id} it={it} onNavigate={onNavigate} />)}</div>}
                    </li>
                  );
                })}
              </ol>
            </section>
          ))}
        </div>
      )}

      {tab === "gem" && (
        <div>
          <p className="faq-note">Xếp theo số loại trang bị mà ngọc cho chỉ số (độ phủ), tính ở mức Hoàn hảo. Ngọc chuyên biệt vẫn rất mạnh trên đúng loại đồ của nó, nên hãy xem bảng đầy đủ khi chọn.</p>
          {["S", "A", "B", "C"].map((t) => gemRows[t].length > 0 && (
            <TierRow key={t} tier={t} label={GEM_LABEL[t]}>
              {gemRows[t].map((g) => (
                <a key={g.id} href="#faq/gem-table" className="faq-chip" onClick={(e) => { e.preventDefault(); onNavigate("faq/gem-table"); }}>
                  <span>{g.nameVi}</span>{g.unique && <em className="tier-flag">Độc nhất</em>}
                </a>
              ))}
            </TierRow>
          ))}
          <button type="button" className="tab-btn" onClick={() => onNavigate("faq/gem-table")}>Xem bảng 21 ngọc</button>
        </div>
      )}

      {tab === "weapon" && (
        <div>
          <p className="faq-note">Xếp theo giai đoạn game đạt được vũ khí, tức nguyên liệu và công đoạn cần có, không phải số sát thương. Vũ khí Độc nhất của Simply Swords nằm trong rương hầm ngục nên không xếp theo giai đoạn.</p>
          {WEAPON_STAGES.map((s) => (
            <TierRow key={s.tier} tier={s.tier} label={s.label} note={s.note}>
              {resolve(s.items).map((it) => <ItemChip key={it.id} it={it} onNavigate={onNavigate} />)}
            </TierRow>
          ))}
        </div>
      )}

      {tab === "boss" && (
        <div>
          <p className="faq-note">Xếp theo độ đe dọa: máu × (1 + giáp/20) × sát thương đòn đánh, lấy từ dữ liệu từng Boss. Chưa tính cơ chế (Damage Cap, chống bắn xa, pha đánh), nên hãy đọc trang Boss trước khi vào.</p>
          {["S", "A", "B", "C"].map((t) => bossRows[t].length > 0 && (
            <TierRow key={t} tier={t} label={t === "S" ? "Khó nhất" : t === "A" ? "Khó" : t === "B" ? "Vừa" : "Dễ hơn"}>
              {bossRows[t].map((b) => (
                <a key={b.id} href={`#bosses/${b.id}`} className="faq-chip" onClick={(e) => { e.preventDefault(); onNavigate(`bosses/${b.id}`); }}>
                  <span>{b.nameVi}</span><em className="tier-flag">{b.hp} HP, {b.attack ?? "?"} dmg</em>
                </a>
              ))}
            </TierRow>
          ))}
        </div>
      )}

      {tab === "attr" && (
        <div>
          <input type="search" className="input-ctrl faq-search" placeholder="Tìm thuộc tính: chí mạng, mana, giáp, lộn né…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Tìm thuộc tính" />
          {attrGroups.map((g) => {
            const list = g.list.filter((a) => !nq || normalizeText(`${a.name} ${a.desc} ${a.id}`).includes(nq));
            if (!list.length) return null;
            return (
              <section key={g.id} className="attr-group">
                <h2 className="faq-h">{g.title}<span className="faq-count">{list.length} thuộc tính</span></h2>
                <p className="faq-note">{g.note}</p>
                <div className="attr-grid">
                  {list.map((a) => (
                    <div key={a.id} className="attr-card">
                      <strong>{a.name}</strong>
                      {a.desc && <span>{a.desc}</span>}
                      <code>{a.id}</code>
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
