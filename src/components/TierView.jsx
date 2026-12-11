import React, { useMemo, useState } from "react";
import { LADDERS, WEAPON_STAGES } from "../data/tiers";
import gems from "../data/gems.json";
import attrGroups from "../data/attributes.json";
import { Stagger, Item } from "../motion";
import { normalizeText } from "../utils/search";

const TABS = [
  { id: "ladder", label: "Bậc trong game", icon: "nether_star" },
  { id: "gem", label: "Xếp hạng ngọc", icon: "emerald" },
  { id: "weapon", label: "Xếp hạng vật phẩm", icon: "diamond_sword" },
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

const CATS = [
  { id: "weapon", label: "Vũ khí", test: (it) => it.kind === "weapon" || it.tier?.info?.some(([k]) => k === "DPS lý thuyết"), how: "Xếp theo DPS (sát thương × tốc độ đánh) so với mọi vũ khí có số liệu; vũ khí không có số chiến đấu xếp theo độ hiếm trong game." },
  { id: "armor", label: "Giáp", test: (it) => it.kind === "armor" || it.tier?.info?.some(([k]) => k === "Cả bộ"), how: "Xếp theo tổng giáp, độ cứng và kháng đẩy lùi của cả bộ; cùng một bộ thì mọi mảnh cùng hạng." },
  { id: "spell", label: "Phép thuật", test: (it) => it.kind === "spell", how: "Xếp theo độ hiếm phép trong game (Thường, Ít gặp, Hiếm, Sử thi, Huyền thoại)." },
  { id: "enchantment", label: "Phù phép", test: (it) => it.kind === "enchantment", how: "Xếp theo độ hiếm phù phép trong game (Thường đến Rất hiếm)." },
  { id: "shelf", label: "Kệ sách", test: (it) => it.kind === "block" && it.tier?.info?.some(([k]) => k === "Cấp phù phép tối đa"), how: "Xếp theo cấp phù phép tối đa của kệ (gấp đôi Eterna tối đa)." },
  { id: "item", label: "Vật phẩm khác", test: (it) => (it.kind === "item" || it.kind === "block") && it.tier?.rank, how: "Xếp theo độ hiếm trong game, hoặc bậc nguyên liệu và nâng cấp của mod." },
];
const RANK_LABEL = { S: "Đỉnh cao", A: "Mạnh", B: "Khá", C: "Cơ bản", D: "Thấp" };
const SHOW = 36;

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

  const [cat, setCat] = useState("weapon");
  const [mode, setMode] = useState("data");
  const [more, setMore] = useState({});
  const catRows = useMemo(() => {
    const c = CATS.find((x) => x.id === cat);
    const rows = { S: [], A: [], B: [], C: [], D: [] };
    const taken = new Set();
    for (const cc of CATS) for (const it of Object.values(itemsById)) {
      if (!it.tier?.rank || taken.has(it.id)) continue;
      if (cc.test(it)) { taken.add(it.id); if (cc.id === cat) rows[it.tier.rank]?.push(it); }
    }
    return { c, rows };
  }, [cat, itemsById]);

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
          <div className="filter-bar" role="group" aria-label="Loại vật phẩm">
            {CATS.map((c) => (
              <button key={c.id} type="button" className={`tab-btn ${cat === c.id ? "active" : ""}`} onClick={() => setCat(c.id)}>{c.label}</button>
            ))}
          </div>
          {cat === "weapon" && (
            <div className="filter-bar" role="group" aria-label="Cách xếp">
              <button type="button" className={`tab-btn ${mode === "data" ? "active" : ""}`} onClick={() => setMode("data")}>Theo chỉ số</button>
              <button type="button" className={`tab-btn ${mode === "stage" ? "active" : ""}`} onClick={() => setMode("stage")}>Theo giai đoạn đạt được</button>
            </div>
          )}
          {cat === "weapon" && mode === "stage" ? (
            <>
              <p className="faq-note">Xếp theo giai đoạn game đạt được vũ khí, tức nguyên liệu và công đoạn cần có, không phải số sát thương. Vũ khí Độc nhất của Simply Swords nằm trong rương hầm ngục nên không xếp theo giai đoạn.</p>
              {WEAPON_STAGES.map((s) => (
                <TierRow key={s.tier} tier={s.tier} label={s.label} note={s.note}>
                  {resolve(s.items).map((it) => <ItemChip key={it.id} it={it} onNavigate={onNavigate} />)}
                </TierRow>
              ))}
            </>
          ) : (
            <>
              <p className="faq-note">{catRows.c.how} Số liệu đọc từ mã nguồn các mod; mở từng vật phẩm để xem chi tiết.</p>
              <Stagger delay={0.05} key={cat}>
                {["S", "A", "B", "C", "D"].map((t) => {
                  const list = catRows.rows[t];
                  if (!list.length) return null;
                  const key = `${cat}-${t}`; const all = more[key];
                  return (
                    <Item key={t}>
                      <TierRow tier={t} label={`${RANK_LABEL[t]} (${list.length})`}>
                        {(all ? list : list.slice(0, SHOW)).map((it) => <ItemChip key={it.id} it={it} onNavigate={onNavigate} />)}
                        {!all && list.length > SHOW && <button type="button" className="tab-btn" onClick={() => setMore((m) => ({ ...m, [key]: true }))}>Xem thêm {list.length - SHOW}</button>}
                      </TierRow>
                    </Item>
                  );
                })}
              </Stagger>
            </>
          )}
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
