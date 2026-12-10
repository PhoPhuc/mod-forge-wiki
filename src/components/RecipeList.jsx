import React, { useState } from "react";
import { Stagger, Item, m, AnimatePresence, ease } from "../motion";
import CraftingGrid from "./CraftingGrid";

export const TYPE_VI = { crafting_shaped: "Bàn chế tạo", crafting_shapeless: "Chế tạo không khuôn", smithing_transform: "Bàn rèn", smithing_reroll: "Bàn rèn", stonecutting: "Máy cắt đá", smelting: "Lò nung", backpack_shaped: "Ba lô", backpack_upgrade: "Nâng cấp ba lô" };

// One line per recipe (result + station); the ingredient grid opens on click.
// `rows` is [{ r, i }] so callers can filter and still keep a stable key.
export default function RecipeList({ rows, itemsById, vanillaMap, onSelectItem, open, onToggle, autoOpen = false, pageSize = 40 }) {
  const [limit, setLimit] = useState(pageSize);
  const info = (id) => itemsById[id] || vanillaMap[id] || { nameVi: id.split(":").pop(), icon: null };
  return (
    <>
      <Stagger as="ul" className="pg-list" delay={0.02} key={rows.length}>
        {rows.slice(0, limit).map(({ r, i }, idx) => {
          const Row = idx < 14 ? Item : "li";
          const it = info(r.resultId);
          const o = autoOpen || open.has(i);
          return (
            <Row as="li" key={i}>
              <button type="button" className="pg-row" aria-expanded={o} onClick={() => onToggle(i)}>
                {it.icon ? <img src={it.icon} alt="" width="32" height="32" loading="lazy" className="pg-ico item-icon" /> : <span className="pg-ico" />}
                <span className="pg-main">
                  <strong>{it.nameVi}{r.count > 1 ? ` ×${r.count}` : ""}</strong>
                  <span className="pg-sub">{TYPE_VI[r.type] || r.type}</span>
                </span>
                <span className="pg-tag">{o ? "Thu gọn" : "Xem lưới"}</span>
              </button>
              <AnimatePresence initial={false}>
                {o && (
                  <m.div className="pg-detail" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0, transition: { duration: 0.22, ease } }} exit={{ opacity: 0, transition: { duration: 0.1 } }}>
                    <CraftingGrid recipe={r} itemsById={itemsById} vanillaMap={vanillaMap} onSelectItem={onSelectItem} />
                  </m.div>
                )}
              </AnimatePresence>
            </Row>
          );
        })}
      </Stagger>
      {rows.length > limit && (
        <button type="button" className="mc-btn pg-more" onClick={() => setLimit((l) => l + pageSize)}>
          Xem thêm {Math.min(pageSize, rows.length - limit)} công thức ({rows.length - limit} còn lại)
        </button>
      )}
    </>
  );
}
