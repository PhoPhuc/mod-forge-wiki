import React, { useEffect, useMemo, useState } from "react";
import { m, Stagger, Item, AnimatePresence, ease } from "../motion";
import { FAQ, FAQ_CATS, POWER_PATH } from "../data/faq";
import gems from "../data/gems.json";
import { normalizeText } from "../utils/search";

const DIM = { any: "Mọi chiều", overworld: "Overworld", the_nether: "Nether", the_end: "The End", twilight_forest: "Twilight Forest" };
const RARITY = { uncommon: "từ Ít gặp", rare: "từ Hiếm", epic: "từ Sử thi" };

const faqIndex = FAQ.map((f) => ({
  f,
  head: normalizeText(`${f.q} ${f.kw}`),
  body: normalizeText(`${f.a} ${(f.steps || []).join(" ")} ${(f.tips || []).join(" ")}`),
}));
const gemIndex = gems.map((g) => ({
  g,
  text: normalizeText(`${g.nameVi} ${g.lines.map((l) => `${l.cls} ${l.text}`).join(" ")} ${DIM[g.dim[0]] || ""}`),
}));
const gemClasses = [...new Set(gems.flatMap((g) => g.lines.map((l) => l.cls)))].sort((a, b) => a.localeCompare(b, "vi"));

const tokens = (q) => normalizeText(q).split(/\s+/).filter(Boolean);

function linkify(text, names, go) {
  if (!names.length) return text;
  const esc = names.map((n) => n.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).sort((a, b) => b.length - a.length);
  const re = new RegExp(`(${esc.join("|")})`, "g");
  const map = new Map(names.map((n) => [n.name, n.to]));
  return text.split(re).map((part, i) => {
    const to = map.get(part);
    return to ? <a key={i} href={`#${to}`} className="faq-link" onClick={(e) => { e.preventDefault(); go(to); }}>{part}</a> : part;
  });
}

export default function FaqView({ initialId, onNavigate, itemsById = {}, bosses = [] }) {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("all");
  const [openIds, setOpenIds] = useState(() => new Set(initialId && initialId !== "gem-table" ? [initialId] : []));
  const [gemClass, setGemClass] = useState("all");
  const toks = useMemo(() => tokens(query), [query]);

  const results = useMemo(() => {
    return faqIndex
      .filter(({ f }) => cat === "all" || f.cat === cat)
      .map(({ f, head, body }) => {
        if (!toks.length) return { f, score: 0 };
        let score = 0;
        for (const t of toks) {
          if (head.includes(t)) score += 3;
          else if (body.includes(t)) score += 1;
          else return null;
        }
        return { f, score };
      })
      .filter(Boolean)
      .sort((a, b) => b.score - a.score);
  }, [toks, cat]);

  const gemHits = useMemo(
    () => gemIndex
      .filter(({ g, text }) => toks.every((t) => text.includes(t)) && (gemClass === "all" || g.lines.some((l) => l.cls === gemClass)))
      .map(({ g }) => g),
    [toks, gemClass]
  );

  useEffect(() => {
    if (!initialId) return;
    const el = document.getElementById(initialId === "gem-table" ? "gem-table" : `faq-${initialId}`);
    if (el) requestAnimationFrame(() => el.scrollIntoView({ block: "start" }));
    if (initialId !== "gem-table") setOpenIds((s) => new Set(s).add(initialId));
  }, [initialId]);

  const toggle = (id) => setOpenIds((s) => { const n = new Set(s); if (n.has(id)) n.delete(id); else n.add(id); return n; });
  const jump = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  const searching = toks.length > 0;
  const autoOpen = searching && results.length <= 3;

  return (
    <div className="article-wrap faq-wrap">
      <input
        type="search"
        className="input-ctrl faq-search"
        placeholder="Hỏi nhanh: khảm ngọc, cây kỹ năng, điểm kỹ năng, eterna, damage cap, mana…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="Tìm trong hỏi đáp"
      />
      <div className="filter-bar" role="group" aria-label="Lọc theo chủ đề">
        <button type="button" className={`tab-btn ${cat === "all" ? "active" : ""}`} onClick={() => setCat("all")}>Tất cả ({FAQ.length})</button>
        {FAQ_CATS.map((c) => (
          <button key={c.id} type="button" className={`tab-btn ${cat === c.id ? "active" : ""}`} onClick={() => setCat(c.id)}>
            <img src={`./assets/ui/${c.icon}.png`} alt="" className="faq-cat-ico" />{c.label}
          </button>
        ))}
      </div>

      {!searching && cat === "all" && (
        <section className="faq-power" aria-label="Lộ trình tối ưu sức mạnh">
          <h2>Lộ trình tối ưu sức mạnh</h2>
          <Stagger as="ol" delay={0.05}>
            {POWER_PATH.map((p) => (
              <Item as="li" key={p.step}><strong>{p.step}</strong><span>{p.text}</span></Item>
            ))}
          </Stagger>
        </section>
      )}

      <section aria-label="Câu hỏi thường gặp">
        <h2 className="faq-h">Câu hỏi thường gặp {searching && <span className="faq-count">{results.length} kết quả</span>}</h2>
        {results.length === 0 && <p className="faq-empty">Chưa có mục nào khớp. Thử từ khóa khác, hoặc tìm trong bảng ngọc bên dưới.</p>}
        <Stagger className="faq-list" delay={0.03} key={`${cat}|${toks.join(" ")}`}>
          {results.map(({ f }, ridx) => {
            const Card = ridx < 10 ? Item : "article";
            const open = openIds.has(f.id) || autoOpen;
            const catInfo = FAQ_CATS.find((c) => c.id === f.cat);
            const related = [
              ...(f.items || []).map((id) => itemsById[id]).filter((it) => it && it.nameVi).map((it) => ({ key: it.id, name: it.nameVi, icon: it.icon, to: `item/${it.id}` })),
              ...(f.bosses || []).map((id) => bosses.find((b) => b.id === id)).filter(Boolean).map((b) => ({ key: b.id, name: b.nameVi, icon: b.icon || "./assets/ui/nether_star.png", to: `bosses/${b.id}` })),
            ];
            const lk = (t) => (open ? linkify(t, related, onNavigate) : t);
            return (
              <Card as="article" key={f.id} id={`faq-${f.id}`} className={`faq-item ${open ? "open" : ""}`}>
                <button type="button" className="faq-q" aria-expanded={open} aria-controls={`faq-body-${f.id}`} onClick={() => toggle(f.id)}>
                  <img src={`./assets/ui/${catInfo?.icon || "book"}.png`} alt="" />
                  <span>{f.q}</span>
                </button>
                <AnimatePresence initial={false}>
                {open && (
                  <m.div className="faq-body" id={`faq-body-${f.id}`} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0, transition: { duration: 0.22, ease } }} exit={{ opacity: 0, transition: { duration: 0.1 } }}>
                    <p className="faq-a">{lk(f.a)}</p>
                    {f.steps?.length > 0 && (
                      <>
                        <h3>Chi tiết</h3>
                        <ul>{f.steps.map((s, i) => <li key={i}>{lk(s)}</li>)}</ul>
                      </>
                    )}
                    {f.tips?.length > 0 && (
                      <div className="faq-tips">
                        <h3><img src="./assets/ui/iron_sword.png" alt="" />Tối ưu sức mạnh</h3>
                        <ul>{f.tips.map((s, i) => <li key={i}>{lk(s)}</li>)}</ul>
                      </div>
                    )}
                    {related.length > 0 && (
                      <div className="faq-related">
                        <h3>Vật phẩm và Boss liên quan</h3>
                        <div className="faq-chips">
                          {related.map((r) => (
                            <a key={r.key} href={`#${r.to}`} className="faq-chip" onClick={(e) => { e.preventDefault(); onNavigate(r.to); }}>
                              {r.icon && <img src={r.icon} alt="" />}<span>{r.name}</span>
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                    {f.links?.length > 0 && (
                      <div className="faq-links">
                        {f.links.map((l) => (
                          <button key={l.label} type="button" className="tab-btn" onClick={() => (l.hash ? jump(l.hash) : onNavigate(l.to))}>{l.label}</button>
                        ))}
                      </div>
                    )}
                  </m.div>
                )}
                </AnimatePresence>
              </Card>
            );
          })}
        </Stagger>
      </section>

      <section id="gem-table" aria-label="Bảng ngọc khảm" className="faq-gems">
        <h2 className="faq-h">Bảng ngọc khảm Apotheosis <span className="faq-count">{gemHits.length}/{gems.length}</span></h2>
        <p className="faq-note">Giá trị ở mức Hoàn hảo (cao nhất); hạng thấp hơn yếu hơn. Ngọc theo chiều chỉ xuất hiện ở chiều đó.</p>
        <div className="filter-bar" role="group" aria-label="Lọc theo loại trang bị">
          <button type="button" className={`tab-btn ${gemClass === "all" ? "active" : ""}`} onClick={() => setGemClass("all")}>Mọi loại đồ</button>
          {gemClasses.map((c) => (
            <button key={c} type="button" className={`tab-btn ${gemClass === c ? "active" : ""}`} onClick={() => setGemClass(c)}>{c}</button>
          ))}
        </div>
        <Stagger className="gem-grid" delay={0.02} key={`${gemClass}|${gemHits.length}`}>
          {gemHits.map((g, gi) => {
            const Gem = gi < 18 ? Item : "div";
            return (
            <Gem key={g.id} className="gem-card">
              <div className="gem-head">
                <strong>{g.nameVi}</strong>
                <span className="gem-tags">
                  <span className="badge">{DIM[g.dim[0]] || g.dim[0]}</span>
                  {g.unique && <span className="badge badge-boss">Độc nhất</span>}
                  {g.minRarity && <span className="badge">{RARITY[g.minRarity] || g.minRarity}</span>}
                </span>
              </div>
              <ul>
                {g.lines
                  .filter((l) => gemClass === "all" || l.cls === gemClass)
                  .map((l, i) => (<li key={i}><span className="gem-cls">{l.cls}</span><span>{l.text}</span></li>))}
              </ul>
            </Gem>
            );
          })}
        </Stagger>
        {gemHits.length === 0 && <p className="faq-empty">Không có ngọc nào khớp bộ lọc.</p>}
      </section>
    </div>
  );
}
