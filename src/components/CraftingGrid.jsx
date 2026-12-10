import React from "react";
import { m, Stagger, Item, spring } from "../motion";
import { ArrowRight } from "lucide-react";
import tagMap from "../data/tags.json";

export default function CraftingGrid({ recipe, itemsById, vanillaMap, onSelectItem }) {
  const resolve = (id) => {
    if (!id) return null;
    if (id.startsWith("#")) {
      const t = tagMap[id];
      const rep = t?.id ? itemsById[t.id] || vanillaMap[t.id] : null;
      if (rep) return { ...rep, tagLabel: t.label, nameVi: rep.nameVi };
      return { id, nameVi: t?.label || `Nhóm: ${id.slice(1).split(":").pop()}`, icon: null, animated: false, tag: true };
    }
    return itemsById[id] || vanillaMap[id] || { id, nameVi: id.split(":").pop(), icon: null, animated: false };
  };

  const resItem = resolve(recipe.resultId);

  return (
    <div className="craft-box">
      <Stagger className="craft-grid" delay={0.025} aria-label={`Công thức ${recipe.type}`}>
        {recipe.grid.map((ingId, idx) => {
          const info = resolve(ingId);
          return (
            <Item key={idx} className="craft-slot" title={info ? (info.tagLabel || `${info.nameVi} (${info.id})`) : ""}>
              {info && (
                <button
                  type="button"
                  className="craft-slot-btn"
                  onClick={() => itemsById[info.id] && onSelectItem(itemsById[info.id])}
                  title={info.tagLabel || `${info.nameVi} (${info.id})`}
                >
                  {info.icon ? (
                    <img
                      src={info.icon}
                      alt={info.nameVi}
                      className={`item-icon ${info.animated ? "animated" : ""}`}
                    />
                  ) : (
                    <span className="mono-id">{info.nameVi.replace(/^Nhóm: /, "").slice(0, 4)}</span>
                  )}
                </button>
              )}
            </Item>
          );
        })}
      </Stagger>

      <ArrowRight size={18} />

      <m.div className="craft-result-slot" initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ ...spring, delay: 0.2 }} whileHover={{ scale: 1.06 }} title={resItem ? `${resItem.nameVi} (${resItem.id})` : recipe.resultId}>
        {resItem?.icon ? (
          <img
            src={resItem.icon}
            alt={resItem.nameVi}
            className={`item-icon ${resItem.animated ? "animated" : ""}`}
          />
        ) : (
          <span className="mono-id">{(resItem?.nameVi || recipe.resultId).slice(0, 4)}</span>
        )}
        {recipe.count > 1 && <span className="craft-count">{recipe.count}</span>}
      </m.div>
    </div>
  );
}
