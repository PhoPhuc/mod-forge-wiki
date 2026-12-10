import React, { useEffect, useMemo, useRef, useState } from "react";
import { Stagger, Item, spring } from "../motion";
import dntData from "../data/dntData.json";

const thumb = (src) => src.replace("/dungeons_and_taverns/", "/dungeons_and_taverns/thumbs/");
const DIMS = ["Overworld", "Nether"];
const byId = Object.fromEntries(dntData.structures.map((s) => [s.id, s]));
const biomeById = Object.fromEntries(dntData.biomes.map((b) => [b.id, b]));

function Detail({ s, onClose, onBiome }) {
  const ref = useRef(null);
  useEffect(() => {
    const prev = document.activeElement;
    ref.current?.focus();
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); prev?.focus?.(); };
  }, [onClose]);
  const rows = [
    ["Độ hiếm", s.rarityVi],
    ["Quần xã", s.biomeIds.filter((id) => biomeById[id])],
    ["Biến thể", s.variantsVi],
    ["Sinh vật", s.mobsVi],
    ["Chiến lợi phẩm", s.lootVi],
  ].filter(([, v]) => v && (Array.isArray(v) ? v.length : true));
  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label={s.nameVi}>
      <div className="modal-panel st-detail" ref={ref} tabIndex={-1} onClick={(e) => e.stopPropagation()}>
        <img src={s.image} alt={s.nameVi} className="st-detail-img" width="1920" height="1080" />
        <div className="st-detail-body">
          <div className="st-detail-head">
            <div>
              <h2>{s.nameVi}</h2>
              <div className="mono-id">{s.nameEn} · {s.dimension}</div>
            </div>
            <button type="button" className="mc-btn" onClick={onClose}>Đóng</button>
          </div>
          <p className="st-summary">{s.summaryVi}</p>
          <dl className="st-facts">
            {rows.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>
                  {k === "Quần xã"
                    ? v.map((id) => <button key={id} type="button" className="st-chip" onClick={() => onBiome(id)}>{biomeById[id].nameVi}</button>)
                    : Array.isArray(v) ? v.join(", ") : v}
                </dd>
              </div>
            ))}
          </dl>
          {s.tipsVi && <p className="st-tip"><strong>Mẹo:</strong> {s.tipsVi}</p>}
        </div>
      </div>
    </div>
  );
}

export default function StructuresView({ embedded = false, onNavigate }) {
  const [tab, setTab] = useState("gallery");
  const [dim, setDim] = useState("all");
  const [biome, setBiome] = useState("all");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(null);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return dntData.structures.filter((s) => {
      if (dim !== "all" && s.dimension !== dim) return false;
      if (biome !== "all" && !s.biomeIds.includes(biome)) return false;
      return !q || `${s.nameVi} ${s.nameEn} ${s.biomesVi.join(" ")} ${s.lootVi.join(" ")} ${s.mobsVi?.join(" ") || ""}`.toLowerCase().includes(q);
    });
  }, [dim, biome, query]);

  const biomes = useMemo(() => dntData.biomes.filter((b) => dim === "all" || b.dimension === dim), [dim]);

  const showBiome = (id) => { setOpen(null); setBiome(id); setDim("all"); setQuery(""); setTab("gallery"); };
  const showStructure = (id) => { setTab("gallery"); setOpen(byId[id] || null); };
  const reset = () => { setDim("all"); setBiome("all"); setQuery(""); };
  const filtered = dim !== "all" || biome !== "all" || query;

  return (
    <div className={`${embedded ? "" : "article-wrap"} st`}>
      {!embedded && (
        <header className="st-head">
          <h1>Công trình và quần xã</h1>
          <p>{dntData.stats.structureFamilies} công trình của Dungeons and Taverns trong {dntData.stats.biomesCovered} quần xã. Bấm vào ảnh để xem chi tiết.</p>
        </header>
      )}

      <div className="st-tabs" role="tablist" aria-label="Nội dung">
        {[["gallery", "Công trình"], ["biomes", "Quần xã"], ["extra", "Ngoài công trình"]].map(([id, label]) => (
          <button key={id} type="button" role="tab" aria-selected={tab === id} className={`st-tab ${tab === id ? "on" : ""}`} onClick={() => setTab(id)}>
            {label}
          </button>
        ))}
        {!embedded && onNavigate && (
          <button type="button" className="st-tab st-tab-end" onClick={() => onNavigate("mod/dungeons_and_taverns")}>Trang mod</button>
        )}
      </div>

      {(tab === "gallery" || tab === "biomes") && (
        <div className="st-bar">
          <div className="st-seg" role="group" aria-label="Chiều không gian">
            {["all", ...DIMS].map((d) => (
              <button key={d} type="button" aria-pressed={dim === d} className={dim === d ? "on" : ""} onClick={() => setDim(d)}>
                {d === "all" ? "Tất cả" : d}
              </button>
            ))}
          </div>
          {tab === "gallery" && (
            <input type="search" className="st-search" placeholder="Tìm công trình, quái, vật phẩm" aria-label="Tìm công trình" value={query} onChange={(e) => setQuery(e.target.value)} />
          )}
          {biome !== "all" && (
            <button type="button" className="st-chip on" onClick={() => setBiome("all")} aria-label="Bỏ lọc quần xã">
              {biomeById[biome]?.nameVi}, bỏ lọc
            </button>
          )}
        </div>
      )}

      {tab === "gallery" && (
        list.length ? (
          <Stagger as="ul" className="st-grid" delay={0.03} key={list.length}>
            {list.map((s, idx) => {
              const Row = idx < 12 ? Item : "li";
              return (
              <Row as="li" key={s.id}>
                <button type="button" className="st-tile" onClick={() => setOpen(s)}>
                  <img src={thumb(s.image)} alt="" width="720" height="387" loading="lazy" decoding="async" />
                  <span className="st-tile-name">{s.nameVi}</span>
                  <span className="st-tile-sub">{s.dimension}</span>
                </button>
              </Row>
              );
            })}
          </Stagger>
        ) : (
          <div className="st-empty">
            <p>Không có công trình khớp bộ lọc hiện tại.</p>
            {filtered && <button type="button" className="mc-btn" onClick={reset}>Xóa bộ lọc</button>}
          </div>
        )
      )}

      {tab === "biomes" && (
        <ul className="st-list">
          {biomes.map((b) => (
            <li key={b.id}>
              <details className="st-row">
                <summary>
                  <span className="st-row-name">{b.nameVi}</span>
                  <span className="st-row-meta">{b.dimension} · {b.structureIds.length} công trình</span>
                </summary>
                <div className="st-row-body">
                  <p>{b.descriptionVi}</p>
                  <div className="st-chips">
                    {b.structureIds.map((id) => byId[id] && (
                      <button key={id} type="button" className="st-chip" onClick={() => showStructure(id)}>{byId[id].nameVi}</button>
                    ))}
                  </div>
                  <button type="button" className="st-link" onClick={() => showBiome(b.id)}>Chỉ xem công trình ở {b.nameVi}</button>
                </div>
              </details>
            </li>
          ))}
        </ul>
      )}

      {tab === "extra" && (
        <ul className="st-list">
          <li>
            <details className="st-row">
              <summary>
                <span className="st-row-name">Bản đồ Quán Trọ</span>
                <span className="st-row-meta">{dntData.tavernMaps.length} bản đồ</span>
              </summary>
              <div className="st-row-body">
                <p>Nâng cấp Dân làng trong Quán Trọ lên bậc Tập sự để mua bản đồ dẫn tới công trình.</p>
                <div className="st-chips">
                  {dntData.tavernMaps.map((m) => (
                    m.targetId && byId[m.targetId]
                      ? <button key={m.id} type="button" className="st-chip" onClick={() => showStructure(m.targetId)}>{m.nameVi}</button>
                      : <span key={m.id} className="st-chip static">{m.nameVi}</span>
                  ))}
                </div>
              </div>
            </details>
          </li>
          <li>
            <details className="st-row">
              <summary>
                <span className="st-row-name">Công trình gốc được làm lại</span>
                <span className="st-row-meta">{dntData.overhauls.length} thay đổi</span>
              </summary>
              <div className="st-row-body">
                <ul className="st-bullets">
                  {dntData.overhauls.map((o) => <li key={o.title}><strong>{o.title}.</strong> {o.detail}</li>)}
                </ul>
              </div>
            </details>
          </li>
          <li>
            <details className="st-row">
              <summary>
                <span className="st-row-name">Khảo cổ và chiến lợi phẩm đặc biệt</span>
                <span className="st-row-meta">{dntData.lootHighlights.archaeologySites.length} khu khảo cổ</span>
              </summary>
              <div className="st-row-body">
                <p><strong>Khu khảo cổ:</strong> {dntData.lootHighlights.archaeologySites.join(", ")}.</p>
                <p><strong>Khuôn rèn:</strong> {dntData.lootHighlights.smithingTemplates.join(", ")}.</p>
                <p><strong>Mảnh gốm:</strong> {dntData.lootHighlights.potterySherdsCount} loại.</p>
              </div>
            </details>
          </li>
          <li>
            <details className="st-row">
              <summary>
                <span className="st-row-name">Thành tựu</span>
                <span className="st-row-meta">{dntData.advancements.length} thành tựu</span>
              </summary>
              <div className="st-row-body">
                <ul className="st-adv">
                  {dntData.advancements.map((a) => (
                    <li key={a.id}>
                      {a.icon && <img src={a.icon} alt="" width="24" height="24" className="item-icon" />}
                      <div><strong>{a.titleVi}</strong><span>{a.descVi}</span></div>
                    </li>
                  ))}
                </ul>
              </div>
            </details>
          </li>
        </ul>
      )}

      {open && <Detail s={open} onClose={() => setOpen(null)} onBiome={showBiome} />}
    </div>
  );
}
