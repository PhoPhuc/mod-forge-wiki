import React, { useMemo, useState } from "react";
import { Stagger, Item } from "../motion";
import { normalizeText, stripSectionCodes } from "../utils/search";
import { useSticky } from "../utils/useSticky";

const KINDS = [["all", "Tất cả"], ["weapon", "Vũ khí"], ["armor", "Giáp"], ["spell", "Phép thuật"], ["enchantment", "Phù phép"], ["effect", "Hiệu ứng"], ["item", "Vật phẩm"], ["block", "Khối"]];
const PAGE = 60;

export default function ItemCatalogView({ items, mods, onSelectItem, initialMod, initialKind }) {
  const [q, setQ] = useSticky("items.q", "");
  const [modFilter, setModFilter] = useState(initialMod || "all");
  const [kindFilter, setKindFilter] = useState(initialKind || "all");
  const [limit, setLimit] = useSticky(`items.limit.${initialMod}.${initialKind}`, PAGE);

  const modName = useMemo(() => Object.fromEntries(mods.map((m) => [m.modid, m.name])), [mods]);
  const contentMods = useMemo(() => mods.filter((m) => m.itemCount > 0 && m.modid !== "minecraft"), [mods]);

  const kindCounts = useMemo(() => {
    const c = { all: 0 };
    for (const it of items) {
      if (modFilter !== "all" && it.modid !== modFilter) continue;
      c.all++; c[it.kind] = (c[it.kind] || 0) + 1;
    }
    return c;
  }, [items, modFilter]);
  const modCounts = useMemo(() => {
    const c = {};
    for (const it of items) if (kindFilter === "all" || it.kind === kindFilter) c[it.modid] = (c[it.modid] || 0) + 1;
    return c;
  }, [items, kindFilter]);

  const filtered = useMemo(() => {
    const nq = normalizeText(q);
    return items.filter((it) => {
      if (modFilter !== "all" && it.modid !== modFilter) return false;
      if (kindFilter !== "all" && it.kind !== kindFilter) return false;
      return !nq || normalizeText(`${it.nameVi} ${it.nameEn} ${it.id}`).includes(nq);
    });
  }, [items, q, modFilter, kindFilter]);

  const reset = () => { setQ(""); setModFilter("all"); setLimit(PAGE); };

  return (
    <div className="article-wrap pg">
      <header className="st-head">
        <h1>Vật phẩm</h1>
        <p>Tìm bằng tiếng Việt có dấu, không dấu hoặc tên gốc. Bấm một dòng để xem công dụng và công thức.</p>
      </header>

      <div className="pg-bar">
        <input type="search" className="st-search" placeholder="Tìm vật phẩm, ví dụ: thần kiếm, incinerator" aria-label="Tìm vật phẩm"
          value={q} onChange={(e) => { setQ(e.target.value); setLimit(PAGE); }} />
        <select className="pg-select" aria-label="Lọc theo mod" value={modFilter} onChange={(e) => { setModFilter(e.target.value); setLimit(PAGE); }}>
          <option value="all">Mọi mod</option>
          {contentMods.map((m) => <option key={m.modid} value={m.modid}>{m.name} ({modCounts[m.modid] || 0})</option>)}
        </select>
        <div className="pg-kinds" role="group" aria-label="Loại">
          {KINDS.map(([k, label]) => (
            <button key={k} type="button" className="pg-kind" aria-pressed={kindFilter === k}
              onClick={() => { setKindFilter(k); setLimit(PAGE); window.location.hash = `items/${modFilter}/${k}`; }}>
              {label} <small>{kindCounts[k] || 0}</small>
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="st-empty">
          <p>Không có vật phẩm khớp{q ? ` "${q}"` : ""}. Thử bỏ dấu, gõ tên tiếng Anh, hoặc chọn mod khác.</p>
          <button type="button" className="mc-btn" onClick={reset}>Xóa bộ lọc</button>
        </div>
      ) : (
        <>
          <p className="pg-count" style={{ margin: 0 }} aria-live="polite">{filtered.length} kết quả</p>
          <Stagger as="ul" className="pg-list" delay={0.02} key={`${q}|${filtered.length}`}>
            {filtered.slice(0, limit).map((it, idx) => {
              const Row = idx < 14 ? Item : "li";
              return (
              <Row as="li" key={it.id}>
                <a href={`#item/${it.id}`} className="pg-row" onClick={(e) => { e.preventDefault(); onSelectItem(it); }}>
                  {it.icon ? <img src={it.icon} alt="" width="32" height="32" loading="lazy" className={`pg-ico item-icon ${it.animated ? "animated" : ""}`} /> : <span className="pg-ico" />}
                  <span className="pg-main">
                    <strong>{stripSectionCodes(it.nameVi)}</strong>
                    <span className="pg-sub">{it.func ? it.func : stripSectionCodes(it.nameEn)}</span>
                  </span>
                  {it.tier?.game && ["weapon", "armor", "spell", "enchantment"].includes(it.kind) && <span className="rar-chip" title="Độ hiếm trong game">{it.tier.game}</span>}
                  {it.tier?.rank && <span className={`rank-chip rank-${it.tier.rank.toLowerCase()}`} title="Hạng trong pack">{it.tier.rank}</span>}
                  <span className="pg-tag">{modName[it.modid] || it.modid}</span>
                </a>
              </Row>
              );
            })}
          </Stagger>
          {filtered.length > limit && (
            <button type="button" className="mc-btn pg-more" onClick={() => setLimit((l) => l + PAGE)}>
              Xem thêm {Math.min(PAGE, filtered.length - limit)} mục ({filtered.length - limit} còn lại)
            </button>
          )}
        </>
      )}
    </div>
  );
}
