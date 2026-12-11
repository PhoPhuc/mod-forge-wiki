import React, { useMemo, useState } from "react";
import { m, Stagger, Item, spring } from "../motion";
import CraftingGrid from "./CraftingGrid";
import tagMap from "../data/tags.json";
import { stripSectionCodes } from "../utils/search";

const KIND_VI = {
  weapon: "Vũ khí", armor: "Giáp", spell: "Phép thuật", enchantment: "Phù phép",
  effect: "Hiệu ứng", item: "Vật phẩm", block: "Khối",
};

const Link = ({ to, onNavigate, children, className = "wiki-link" }) => (
  <a href={`#${to}`} className={className} onClick={(e) => { e.preventDefault(); onNavigate(to); }}>
    {children}
  </a>
);

export default function ItemPageView({ itemId, items, itemsById, mods, recipes, vanillaMap, onNavigate }) {
  const [copied, setCopied] = useState(false);
  const item = itemsById[itemId];

  const { made, usedIn, related, siblings } = useMemo(() => {
    if (!item) return { made: [], usedIn: [], related: [], siblings: [] };
    const made = recipes.filter((r) => r.resultId === item.id);
    const usedIn = recipes.filter((r) => r.resultId !== item.id && r.grid.includes(item.id));
    const sameMod = items.filter((i) => i.modid === item.modid && i.id !== item.id);
    const siblings = sameMod.filter((i) => i.kind === item.kind).slice(0, 18);
    const base = item.id.split(":")[1].replace(/_(sword|axe|spear|helmet|chestplate|leggings|boots|\d+)$/, "");
    const related = sameMod.filter((i) => i.id.includes(base) && i.kind !== item.kind).slice(0, 8);
    return { made, usedIn, related, siblings };
  }, [item, items, recipes]);

  if (!item) {
    return (
      <div className="article-wrap pg">
        <header className="st-head"><h1>Không tìm thấy mục này</h1><p>Mã <code>{itemId}</code> chưa có trong wiki. Có thể vật phẩm đã bị đổi tên hoặc chỉ là chuỗi dịch của game.</p></header>
        <div className="st-chips"><button type="button" className="mc-btn" onClick={() => onNavigate("items")}>Về danh sách vật phẩm</button><button type="button" className="mc-btn" onClick={() => onNavigate("recipes")}>Tìm công thức</button></div>
      </div>
    );
  }

  const mod = item.modid === "minecraft" ? { name: "Minecraft", modid: "minecraft" } : mods.find((m) => m.modid === item.modid);
  const name = stripSectionCodes(item.nameVi);
  const copyId = () => { navigator.clipboard?.writeText(item.id); setCopied(true); setTimeout(() => setCopied(false), 1200); };
  const func = item.func;
  const lore = (item.loreVi || []).map(stripSectionCodes).filter(Boolean);

  return (
    <Stagger className="article-wrap pg" delay={0.06}>
      <Item as="nav" className="breadcrumb">
        <Link to="home" onNavigate={onNavigate}>Trang chủ</Link> /{" "}
        <Link to="mods" onNavigate={onNavigate}>Mod</Link> /{" "}
        {item.modid === "minecraft" ? <span>Minecraft</span> : <Link to={`mod/${item.modid}`} onNavigate={onNavigate}>{mod?.name || item.modid}</Link>} /{" "}
        <Link to={`items/${item.modid}/${item.kind}`} onNavigate={onNavigate}>{KIND_VI[item.kind] || item.kind}</Link> / <b>{name}</b>
      </Item>

      <Item as="header" className="md-head">
        {item.icon && <m.img src={item.icon} alt={name} className={`item-icon-lg ${item.animated ? "animated" : ""}`} initial={{ scale: 0.6, opacity: 0, rotate: -8 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} transition={spring} whileHover={{ scale: 1.08, rotate: 3 }} />}
        <div>
          <h1>{name}</h1>
          {item.nameEn && item.nameEn !== item.nameVi && <div className="mono-id">{stripSectionCodes(item.nameEn)}</div>}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 8 }}>
            {item.modid === "minecraft" ? <span className="badge badge-accent">Minecraft</span> : <Link to={`mod/${item.modid}`} onNavigate={onNavigate} className="badge badge-accent">Mod: {mod?.name || item.modid}</Link>}
            <Link to={`items/${item.modid}/${item.kind}`} onNavigate={onNavigate} className="badge">{KIND_VI[item.kind] || item.kind}</Link>
            <button type="button" className="badge" style={{ border: "none", cursor: "pointer", gap: 5 }} onClick={copyId}>
              <span className="mono-id">{item.id}</span><span>{copied ? "Đã chép" : "Sao chép"}</span>
            </button>
          </div>
        </div>
      </Item>

      {item.tier && (
        <Item as="section" className="tier-card" aria-label="Hạng và thông số">
          {item.tier.rank && <div className={`rank-badge rank-${item.tier.rank.toLowerCase()}`} title={`Hạng ${item.tier.rank}`}><strong>{item.tier.rank}</strong><span>Hạng</span></div>}
          <div className="tier-card-body">
            <div className="tier-card-tags">
              {item.tier.game && <span className="badge badge-boss">{item.kind === "effect" ? "Loại" : item.tier.game.startsWith("Cấp ") ? "Kệ" : "Độ hiếm"}: {item.tier.game}</span>}
              {item.tier.material && <span className="badge">Vật liệu: {item.tier.material}</span>}
            </div>
            {item.tier.info && item.tier.info.length > 0 && (
              <dl className="tier-info">{item.tier.info.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            )}
            {item.tier.basis && <p className="tier-basis">{item.tier.basis}. Số liệu đọc từ mã nguồn mod, giá trị mặc định (server có thể chỉnh).</p>}
          </div>
        </Item>
      )}

      <Item as="section" className="prose-section">
        <h2 className="sec-h"><img src="./assets/ui/enchanted_book.png" alt="" width="24" height="24" className="sec-ico" />Công dụng</h2>
        {func ? <p>{func}</p> : <p style={{ color: "var(--ink-secondary)" }}>Chưa có mô tả công dụng cho mục này.</p>}
        {item.conf === "low" && <p className="mono-id">Lưu ý: Mô tả suy ra từ tên và loại, chưa có dữ liệu gốc xác nhận chi tiết.</p>}
        {item.obtain && (<><h3 className="sec-h"><img src="./assets/ui/map.png" alt="" width="24" height="24" className="sec-ico" />Cách có được</h3><p>{item.obtain}</p></>)}
      </Item>

      {item.skills && item.skills.length > 0 && (
        <Item as="section" className="prose-section">
          <h2 className="sec-h"><img src="./assets/ui/nether_star.png" alt="" width="24" height="24" className="sec-ico" />Kỹ năng phụ và nội tại</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {item.skills.map((s, i) => (
              <div key={i} className="skill-row">
                <span className={`trigger-badge ${s.kind === "Nội tại" ? "trigger-passive" : ""}`}>
                  {s.kind} · {s.condition}
                </span>
                <strong>{s.name}</strong>
                {s.desc && <span style={{ color: "var(--ink-secondary)", fontSize: "13.5px" }}>— {s.desc}</span>}
              </div>
            ))}
          </div>
        </Item>
      )}

      {((item.stats && item.stats.length > 0) || lore.length > 0) && (!item.skills || item.skills.length === 0) && (
        <Item as="section" className="prose-section">
          <h2 className="sec-h"><img src="./assets/ui/iron_sword.png" alt="" width="24" height="24" className="sec-ico" />Chỉ số và kỹ năng</h2>
          <ul>{(item.stats || []).map((s, i) => <li key={"s" + i}>{stripSectionCodes(s)}</li>)}</ul>
          {lore.map((l, i) => <p key={i} style={{ whiteSpace: "pre-line", color: "var(--ink-secondary)" }}>{l}</p>)}
        </Item>
      )}

      {made.length > 0 && (
        <Item as="section" className="prose-section">
          <h2 className="sec-h"><img src="./assets/ui/crafting_table.png" alt="" width="24" height="24" className="sec-ico" />Công thức chế tạo</h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
            {made.slice(0, 4).map((r, i) => {
              const counts = {};
              for (const ingId of r.grid) {
                if (!ingId) continue;
                counts[ingId] = (counts[ingId] || 0) + 1;
              }
              return (
                <div key={i} className="craft-card-row">
                  <CraftingGrid recipe={r} itemsById={itemsById} vanillaMap={vanillaMap} onSelectItem={(it) => onNavigate(`item/${it.id}`)} />
                  <ul className="prose-list" style={{ margin: 0, fontSize: "13px" }}>
                    {Object.entries(counts).map(([ingId, qty]) => {
                      const t = ingId.startsWith("#") ? tagMap[ingId] : null;
                      const info = t?.id ? (itemsById[t.id] || vanillaMap[t.id]) : (itemsById[ingId] || vanillaMap[ingId]);
                      const label = t?.label || stripSectionCodes(info?.nameVi || ingId.split(":").pop());
                      return <li key={ingId}>{qty}x {label}</li>;
                    })}
                  </ul>
                </div>
              );
            })}
          </div>
        </Item>
      )}

      {usedIn.length > 0 && (
        <Item as="details" className="st-row">
          <summary><span className="st-row-name sec-h"><img src="./assets/ui/redstone.png" alt="" width="24" height="24" className="sec-ico" />Dùng làm nguyên liệu cho</span><span className="st-row-meta">{[...new Set(usedIn.map((r) => r.resultId))].length} công thức</span></summary>
          <div className="st-row-body">
          <ul>
            {[...new Map(usedIn.map((r) => [r.resultId, r])).values()].slice(0, 30).map((r) => {
              const res = itemsById[r.resultId] || vanillaMap[r.resultId];
              return (
                <li key={r.resultId}>
                  {itemsById[r.resultId]
                    ? <Link to={`item/${r.resultId}`} onNavigate={onNavigate}>{stripSectionCodes(res.nameVi)}</Link>
                    : (res?.nameVi || r.resultId)}
                </li>
              );
            })}
          </ul>
        </div>
        </Item>
      )}

      {related.length > 0 && (
        <Item as="details" className="st-row">
          <summary><span className="st-row-name sec-h"><img src="./assets/ui/bookshelf.png" alt="" width="24" height="24" className="sec-ico" />Mục liên quan</span><span className="st-row-meta">{related.length} mục</span></summary>
          <div className="st-row-body">
          <ul>{related.map((i) => <li key={i.id}><Link to={`item/${i.id}`} onNavigate={onNavigate}>{stripSectionCodes(i.nameVi)}</Link> <span className="badge">{KIND_VI[i.kind] || i.kind}</span></li>)}</ul>
        </div>
        </Item>
      )}

      {siblings.length > 0 && (
        <Item as="details" className="st-row">
          <summary><span className="st-row-name sec-h"><img src="./assets/ui/emerald.png" alt="" width="24" height="24" className="sec-ico" />Xem thêm {KIND_VI[item.kind] || item.kind} của {mod?.name || item.modid}</span><span className="st-row-meta">{siblings.length} mục</span></summary>
          <div className="st-row-body">
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {siblings.map((i) => <Link key={i.id} to={`item/${i.id}`} onNavigate={onNavigate} className="badge">{stripSectionCodes(i.nameVi)}</Link>)}
          </div>
        </div>
        </Item>
      )}

      <Item as="p"><Link to={`items/${item.modid}/${item.kind}`} onNavigate={onNavigate}>Danh sách {KIND_VI[item.kind] || item.kind} của {mod?.name || item.modid}</Link></Item>
    </Stagger>
  );
}
