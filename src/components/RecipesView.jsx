import React, { useMemo, useState } from "react";
import RecipeList from "./RecipeList";
import { normalizeText } from "../utils/search";
import { useSticky } from "../utils/useSticky";

const TYPES = [["all", "Mọi loại"], ["crafting", "Chế tạo"], ["smithing", "Rèn"], ["other", "Khác"]];
const typeGroup = (t) => (t.startsWith("crafting") || t.startsWith("backpack") ? "crafting" : t.startsWith("smithing") ? "smithing" : "other");

export default function RecipesView({ recipes, itemsById, vanillaMap, onSelectItem }) {
  const [q, setQ] = useSticky("rec.q", "");
  const [type, setType] = useSticky("rec.type", "all");
  const [open, setOpen] = useSticky("rec.open", new Set());

  const filtered = useMemo(() => {
    const nq = normalizeText(q);
    return recipes.map((r, i) => ({ r, i })).filter(({ r }) => {
      if (type !== "all" && typeGroup(r.type) !== type) return false;
      if (!nq) return true;
      const it = itemsById[r.resultId] || vanillaMap[r.resultId];
      return normalizeText(`${r.resultId} ${it?.nameVi || ""} ${it?.nameEn || ""}`).includes(nq);
    });
  }, [recipes, q, type, itemsById, vanillaMap]);

  // A search that narrows to a few recipes is a "how do I craft this" question: show the grids at once.
  const autoOpen = q.trim() && filtered.length > 0 && filtered.length <= 3;
  const toggle = (i) => setOpen((s) => { const n = new Set(s); n.has(i) ? n.delete(i) : n.add(i); return n; });
  const reset = () => { setQ(""); setType("all"); };

  return (
    <div className="article-wrap pg">
      <header className="st-head">
        <h1>Công thức chế tạo</h1>
        <p>Gõ tên thứ bạn muốn làm. Bấm một dòng để xem lưới nguyên liệu, bấm nguyên liệu để mở trang của nó.</p>
      </header>

      <div className="pg-bar">
        <input type="search" className="st-search" placeholder="Tìm theo thành phẩm, ví dụ: ba lô, trụ dịch chuyển" aria-label="Tìm công thức"
          value={q} onChange={(e) => { setQ(e.target.value); }} />
        <div className="pg-kinds" role="group" aria-label="Loại công thức">
          {TYPES.map(([k, label]) => (
            <button key={k} type="button" className="pg-kind" aria-pressed={type === k} onClick={() => { setType(k); }}>{label}</button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="st-empty">
          <p>Không có công thức khớp{q ? ` "${q}"` : ""}. Một số vật phẩm chỉ rơi từ boss hoặc rương, không có công thức chế tạo.</p>
          <button type="button" className="mc-btn" onClick={reset}>Xóa bộ lọc</button>
        </div>
      ) : (
        <>
          <p className="pg-count" style={{ margin: 0 }} aria-live="polite">{filtered.length} công thức</p>
          <RecipeList rows={filtered} itemsById={itemsById} vanillaMap={vanillaMap} onSelectItem={onSelectItem} open={open} onToggle={toggle} autoOpen={autoOpen} />
        </>
      )}
    </div>
  );
}
