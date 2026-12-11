import React, { useMemo, useState } from "react";
import tree from "../data/skilltree.json";
import { INTRO, START_STEPS, POINTS, TREES, ITEMS, CONFIG, MKP, MISTAKES } from "../data/skillGuide";
import { FAQ } from "../data/faq";
import { normalizeText } from "../utils/search";

const TABS = [
  { id: "guide", label: "Hướng dẫn", icon: "map" },
  { id: "alchemist", label: "Nhà giả kim", icon: "potion" },
  { id: "cook", label: "Đầu bếp", icon: "cooked_beef" },
  { id: "hunter", label: "Thợ săn", icon: "bow" },
  { id: "items", label: "Vật phẩm và cấu hình", icon: "crafting_table" },
  { id: "mkp", label: "Skill Tree MKP", icon: "emerald" },
];

function TreePanel({ id }) {
  const info = TREES[id];
  const data = tree[id];
  const [q, setQ] = useState("");
  const [gated, setGated] = useState(false);
  const nq = normalizeText(q);
  const byN = useMemo(() => Object.fromEntries(data.skills.map((s) => [s.n, s])), [data]);
  const rows = data.skills.filter((s) => {
    if (gated && !s.need.length) return false;
    if (!nq) return true;
    return normalizeText(`${s.name} ${s.effects.join(" ")} ${s.need.join(" ")}`).includes(nq);
  });
  return (
    <div className="st-tree">
      <p className="faq-note"><strong>{data.name}.</strong> {info.tagline}. {info.play}</p>

      <h2 className="faq-h">Mốc cần đạt để mở nút</h2>
      <p className="faq-note">Các kỹ năng bị khóa bằng thống kê của nhân vật. Mốc dưới đây lấy từ dữ liệu cây.</p>
      <div className="attr-grid">
        {info.milestones.map((m) => (
          <div key={m.label} className="attr-card"><strong>{m.label}</strong><span>{m.list}</span></div>
        ))}
      </div>

      <h2 className="faq-h">Nút đáng nhắm tới</h2>
      <ol className="st-picks">
        {info.picks.map((p) => (
          <li key={p.n}><strong>{byN[p.n]?.name}</strong><span>{p.why}</span></li>
        ))}
      </ol>
      <p className="faq-note">{info.note}</p>

      <h2 className="faq-h">Toàn bộ {data.skills.length} kỹ năng<span className="faq-count">{rows.length} hiển thị</span></h2>
      <div className="st-tools">
        <input type="search" className="input-ctrl faq-search" placeholder="Tìm kỹ năng: chí mạng, hồi máu, độc…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Tìm kỹ năng" />
        <label className="st-check"><input type="checkbox" checked={gated} onChange={(e) => setGated(e.target.checked)} /> Chỉ nút có yêu cầu mở</label>
      </div>
      <div className="st-table-wrap">
        <table className="wiki-table st-table">
          <thead><tr><th>#</th><th>Kỹ năng</th><th>Hiệu ứng</th><th>Yêu cầu mở</th></tr></thead>
          <tbody>
            {rows.map((s) => (
              <tr key={s.id}>
                <td>{s.n}</td>
                <td><strong>{s.name}</strong>{s.start && <em className="tier-flag"> nút gốc</em>}</td>
                <td>{s.effects.length ? s.effects.map((e, i) => <div key={i}>{e}</div>) : <span className="tier-flag">Mở cây</span>}</td>
                <td>{s.need.length ? s.need.join("; ") : <span className="tier-flag">Không</span>}</td>
              </tr>
            ))}
            {!rows.length && <tr><td colSpan={4}>Không có kỹ năng khớp.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function SkillTreeView({ initialTab, itemsById = {}, onNavigate }) {
  const [tab, setTab] = useState(TABS.some((t) => t.id === initialTab) ? initialTab : "guide");
  const faqs = useMemo(() => FAQ.filter((f) => f.cat === "skill"), []);
  const go = (to) => (e) => { e.preventDefault(); onNavigate(to); };

  return (
    <div className="article-wrap tier-wrap">
      <div className="filter-bar" role="tablist" aria-label="Phần của hướng dẫn">
        {TABS.map((t) => (
          <button key={t.id} type="button" role="tab" aria-selected={tab === t.id} className={`tab-btn ${tab === t.id ? "active" : ""}`} onClick={() => setTab(t.id)}>
            <img src={`./assets/ui/${t.icon}.png`} alt="" className="faq-cat-ico" />{t.label}
          </button>
        ))}
      </div>

      {tab === "guide" && (
        <div>
          <p className="faq-note">{INTRO}</p>
          <h2 className="faq-h">Bắt đầu</h2>
          <ol className="st-steps">{START_STEPS.map((s, i) => <li key={i}>{s.t}</li>)}</ol>
          <h2 className="faq-h">Bốn nguồn điểm kỹ năng</h2>
          <div className="attr-grid">
            {POINTS.map((p) => <div key={p.t} className="attr-card"><strong>{p.t}</strong><span>{p.d}</span></div>)}
          </div>
          <h2 className="faq-h">Lỗi hay gặp</h2>
          <div className="attr-grid">
            {MISTAKES.map((p) => <div key={p.t} className="attr-card"><strong>{p.t}</strong><span>{p.d}</span></div>)}
          </div>
          <h2 className="faq-h">Hỏi đáp về cây kỹ năng<span className="faq-count">{faqs.length} câu</span></h2>
          <ul className="st-faqs">
            {faqs.map((f) => (
              <li key={f.id}><a href={`#faq/${f.id}`} className="faq-link" onClick={go(`faq/${f.id}`)}>{f.q}</a></li>
            ))}
          </ul>
        </div>
      )}

      {(tab === "alchemist" || tab === "cook" || tab === "hunter") && <TreePanel key={tab} id={tab} />}

      {tab === "items" && (
        <div>
          <h2 className="faq-h">Vật phẩm của mod</h2>
          <div className="st-items">
            {ITEMS.map((it) => {
              const meta = itemsById[it.id];
              return (
                <article key={it.id} className="st-item">
                  <a href={`#item/${it.id}`} className="faq-chip" onClick={go(`item/${it.id}`)}>
                    {meta?.icon && <img src={meta.icon} alt="" />}<span>{meta?.nameVi || it.id}</span>
                  </a>
                  <em className="tier-flag">{it.role}</em>
                  <p>{it.use}</p>
                  <p className="tier-note">{it.how}</p>
                </article>
              );
            })}
          </div>
          <h2 className="faq-h">Cấu hình server mặc định</h2>
          <p className="faq-note">Các giá trị lấy từ file cấu hình mặc định của mod. Server có thể đã chỉnh; hãy tin vào chú giải trong game.</p>
          <div className="st-table-wrap">
            <table className="wiki-table st-table">
              <thead><tr><th>Tùy chọn</th><th>Ý nghĩa</th><th>Mặc định</th></tr></thead>
              <tbody>{CONFIG.map((c) => <tr key={c.k}><td><code>{c.k}</code></td><td>{c.d}</td><td>{c.v}</td></tr>)}</tbody>
            </table>
          </div>
        </div>
      )}

      {tab === "mkp" && (
        <div>
          <p className="faq-note">{MKP.intro}</p>
          <h2 className="faq-h">Luật mặc định</h2>
          <div className="attr-grid">
            {MKP.rules.map((r) => <div key={r.k} className="attr-card"><strong>{r.k}</strong><span>{r.v}</span></div>)}
          </div>
          <h2 className="faq-h">Thuộc tính mod thêm</h2>
          <div className="faq-chips">{MKP.attrs.map((a) => <span key={a} className="faq-chip"><span>{a}</span></span>)}</div>
          <p className="faq-note"><a href="#faq/st-mkp" className="faq-link" onClick={go("faq/st-mkp")}>Xem câu hỏi đáp chi tiết về MKP</a></p>
        </div>
      )}
    </div>
  );
}
