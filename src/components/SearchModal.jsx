import React, { useEffect, useMemo, useRef, useState } from "react";
import { FAQ } from "../data/faq";
import gemsData from "../data/gems.json";
import { Search, X } from "lucide-react";
import { m, modalBackdrop, modalPanel, Stagger, Item } from "../motion";
import { normalizeText, stripSectionCodes } from "../utils/search";

const PAGES = [
  { to: "skilltree", q: "Hướng dẫn Cây kỹ năng bị động (Passive Skill Tree)", k: "cay ky nang bi dong passive skill tree huong dan diem ky nang" },
  { to: "skilltree/hunter", q: "Cây Thợ săn: cung, giáp da, chiến lợi phẩm", k: "tho san hunter cung giap da cay ky nang" },
  { to: "skilltree/alchemist", q: "Cây Nhà giả kim: thuốc, độc, phép thuật", k: "nha gia kim alchemist thuoc doc cay ky nang" },
  { to: "skilltree/cook", q: "Cây Đầu bếp: tay không, ăn uống, câu cá", k: "dau bep cook tay khong an uong cau ca cay ky nang" },
  { to: "skilltree/mkp", q: "Skill Tree MKP: điểm kỹ năng theo sát thương", k: "mkp mob kill points diem ky nang sat thuong skill tree" },
  { to: "tiers/ladder", q: "Bậc trong game: độ hiếm, ngọc, kệ sách, vũ khí", k: "tier bac bac trong game do hiem ladder rarity" },
  { to: "tiers/gem", q: "Tier list ngọc khảm", k: "tier list ngoc khảm xep hang gem" },
  { to: "tiers/weapon", q: "Tier list vũ khí theo giai đoạn game", k: "tier list vu khi xep hang weapon" },
  { to: "tiers/boss", q: "Tier list Boss theo độ đe dọa", k: "tier list boss xep hang kho" },
  { to: "tiers/attr", q: "Danh sách thuộc tính (chỉ số) của các mod", k: "thuoc tinh chi so attribute attributes stat" },
].map((p) => ({ ...p, k: normalizeText(p.k) }));

export default function SearchModal({ isOpen, onClose, mods, items, bosses, patchouliBooks, onSelectMod, onSelectItem, onNavigate }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 20);
    } else {
      setQuery("");
    }
  }, [isOpen]);

  const results = useMemo(() => {
    const q = normalizeText(query);
    if (!q) return { mods: mods.slice(0, 5), items: [], bosses: [], patchouli: [], faq: [] };

    const toks = q.split(/\s+/).filter(Boolean);
    const pageHits = PAGES.filter((p) => toks.every((t) => p.k.includes(t)));
    const fHits = FAQ.map((f) => {
      const head = normalizeText(`${f.q} ${f.kw}`);
      const body = normalizeText(`${f.a} ${(f.steps || []).join(" ")} ${(f.tips || []).join(" ")}`);
      let score = 0;
      for (const t of toks) { if (head.includes(t)) score += 3; else if (body.includes(t)) score += 1; else return null; }
      return { id: f.id, q: f.q, score };
    }).filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 5);
    const gemHit = gemsData.some((g) => toks.every((t) => normalizeText(`${g.nameVi} ${g.lines.map((l) => l.text).join(" ")}`).includes(t)));
    if (gemHit && fHits.length < 5 && toks.some((t) => /^(ngoc|gem)/.test(t))) fHits.push({ id: "gem-table", q: "Bảng 21 loại ngọc khảm và chỉ số", score: 0 });

    const mHits = mods.filter((md) => normalizeText(`${md.name} ${md.modid} ${md.category}`).includes(q)).slice(0, 6);
    const iHits = items.filter((it) => normalizeText(`${it.nameVi} ${it.nameEn} ${it.id}`).includes(q)).slice(0, 14);
    const bHits = bosses.filter((b) => normalizeText(`${b.nameVi} ${b.nameEn} ${b.biome}`).includes(q)).slice(0, 5);
    const pHits = [];
    for (const bk of patchouliBooks) {
      for (const ent of bk.entries) {
        if (normalizeText(ent.name).includes(q)) {
          pHits.push({ modid: bk.modid, ...ent });
          if (pHits.length >= 6) break;
        }
      }
    }
    return { mods: mHits, items: iHits, bosses: bHits, patchouli: pHits, faq: [...pageHits.map((h) => ({ id: h.to, q: h.q, page: true })), ...fHits] };
  }, [query, mods, items, bosses, patchouliBooks]);

  return (
    <m.div className="modal-backdrop" {...modalBackdrop} onClick={onClose} role="dialog" aria-modal="true" aria-label="Tìm kiếm Bách khoa">
      <m.div className="modal-panel" {...modalPanel} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <Search size={17} />
          <input
            ref={inputRef}
            type="text"
            className="input-ctrl"
            style={{ border: "none", background: "transparent", padding: 0 }}
            placeholder="Nhập tên tiếng Việt, không dấu hoặc tiếng Anh (vd: incinerator, eterna, dai kiem)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Đóng tìm kiếm">
            <X size={16} />
          </button>
        </div>

        <div className="modal-body">
          {results.faq.length > 0 && (
            <div>
              <div className="sidebar-group-title">Hỏi đáp, Tier và Thuộc tính ({results.faq.length})</div>
              {results.faq.map((f) => (
                <m.button whileHover={{ x: 3 }} whileTap={{ scale: 0.985 }} transition={{ duration: 0.12 }} key={f.id} type="button" className="nav-item" onClick={() => { onNavigate(f.page ? f.id : `faq/${f.id}`); onClose(); }}>
                  <img src="./assets/ui/book.png" alt="" className="nav-icon" />
                  <span>{f.q}</span>
                </m.button>
              ))}
            </div>
          )}

          {results.mods.length > 0 && (
            <div>
              <div className="sidebar-group-title">Mod ({results.mods.length})</div>
              {results.mods.map((md) => (
                <m.button whileHover={{ x: 3 }} whileTap={{ scale: 0.985 }} transition={{ duration: 0.12 }}
                  key={md.modid}
                  type="button"
                  className="nav-item"
                  onClick={() => { onSelectMod(md.modid); onClose(); }}
                >
                  <span>{md.name}</span>
                  <span className="badge">{md.category}</span>
                </m.button>
              ))}
            </div>
          )}

          {results.bosses.length > 0 && (
            <div>
              <div className="sidebar-group-title">Boss ({results.bosses.length})</div>
              {results.bosses.map((b) => (
                <m.button whileHover={{ x: 3 }} whileTap={{ scale: 0.985 }} transition={{ duration: 0.12 }}
                  key={b.id}
                  type="button"
                  className="nav-item"
                  onClick={() => { onNavigate(`bosses/${b.id}`); onClose(); }}
                >
                  <span>{b.nameVi}</span>
                  <span className="badge badge-boss">{b.nameEn}</span>
                </m.button>
              ))}
            </div>
          )}

          {results.items.length > 0 && (
            <div>
              <div className="sidebar-group-title">Vật phẩm, Vũ khí & Phép ({results.items.length})</div>
              {results.items.map((it) => (
                <m.button whileHover={{ x: 3 }} whileTap={{ scale: 0.985 }} transition={{ duration: 0.12 }}
                  key={it.id}
                  type="button"
                  className="nav-item"
                  onClick={() => { onSelectItem(it); onClose(); }}
                >
                  {it.icon && <img src={it.icon} alt="" className={`item-icon ${it.animated ? "animated" : ""}`} style={{ width: 22, height: 22 }} />}
                  <span>{stripSectionCodes(it.nameVi)}</span>
                  <span className="mono-id">{it.nameEn !== it.nameVi ? stripSectionCodes(it.nameEn) : it.modid}</span>
                </m.button>
              ))}
            </div>
          )}

          {results.patchouli.length > 0 && (
            <div>
              <div className="sidebar-group-title">Sách Patchouli ({results.patchouli.length})</div>
              {results.patchouli.map((p) => (
                <m.button whileHover={{ x: 3 }} whileTap={{ scale: 0.985 }} transition={{ duration: 0.12 }}
                  key={`${p.modid}:${p.id}`}
                  type="button"
                  className="nav-item"
                  onClick={() => { onNavigate(`patchouli/${p.modid}/${p.id}`); onClose(); }}
                >
                  <span>{p.name}</span>
                  <span className="badge">{p.modid}</span>
                </m.button>
              ))}
            </div>
          )}

          {query && results.mods.length === 0 && results.items.length === 0 && results.bosses.length === 0 && results.patchouli.length === 0 && results.faq.length === 0 && (
            <p style={{ padding: "16px", color: "var(--ink-muted)" }}>Không tìm thấy kết quả phù hợp.</p>
          )}
        </div>
      </m.div>
    </m.div>
  );
}
