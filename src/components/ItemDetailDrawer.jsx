import React, { useState } from "react";
import { Check, Copy, X } from "lucide-react";
import { m, modalBackdrop, modalPanel } from "../motion";
import CraftingGrid from "./CraftingGrid";
import { stripSectionCodes } from "../utils/search";

export default function ItemDetailDrawer({ item, recipes, itemsById, vanillaMap, onClose, onSelectItem, onOpenMod }) {
  const [copied, setCopied] = useState(false);
  if (!item) return null;

  const matchingRecipes = recipes.filter((r) => r.resultId === item.id).slice(0, 4);

  const copyId = () => {
    navigator.clipboard?.writeText(item.id);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <m.div className="modal-backdrop" {...modalBackdrop} onClick={onClose} role="dialog" aria-modal="true" aria-label={item.nameVi}>
      <m.div className="modal-panel" {...modalPanel} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header" style={{ justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", minWidth: 0 }}>
            {item.icon && (
              <img
                src={item.icon}
                alt={item.nameVi}
                className={`item-icon-lg ${item.animated ? "animated" : ""}`}
              />
            )}
            <div style={{ minWidth: 0 }}>
              <h3 style={{ fontSize: "20px" }}>{stripSectionCodes(item.nameVi)}</h3>
              {item.nameEn && item.nameEn !== item.nameVi && (
                <div className="mono-id">{stripSectionCodes(item.nameEn)}</div>
              )}
            </div>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Đóng">
            <X size={18} />
          </button>
        </div>

        <div className="modal-body" style={{ gap: "14px" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
            <button type="button" className="badge badge-accent" style={{ border: "none", cursor: "pointer" }} onClick={() => { onClose(); onOpenMod(item.modid); }}>
              Mod: {item.modid}
            </button>
            <span className="badge">{item.kind}</span>
            <button type="button" className="badge" style={{ border: "none", cursor: "pointer", gap: "5px" }} onClick={copyId}>
              {copied ? <Check size={13} /> : <Copy size={13} />}
              <span className="mono-id">{item.id}</span>
            </button>
          </div>

          {item.loreVi && item.loreVi.length > 0 && (
            <div className="prose-section">
              <strong style={{ fontSize: "13.5px" }}>Mô tả & Kỹ năng</strong>
              {item.loreVi.map((line, i) => (
                <p key={i} style={{ fontSize: "13.5px", color: "var(--ink-secondary)", whiteSpace: "pre-line" }}>
                  {stripSectionCodes(line)}
                </p>
              ))}
            </div>
          )}

          {matchingRecipes.length > 0 && (
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <strong style={{ fontSize: "13.5px" }}>Công thức chế tạo</strong>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                {matchingRecipes.map((rec, i) => (
                  <CraftingGrid
                    key={i}
                    recipe={rec}
                    itemsById={itemsById}
                    vanillaMap={vanillaMap}
                    onSelectItem={onSelectItem}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </m.div>
    </m.div>
  );
}
