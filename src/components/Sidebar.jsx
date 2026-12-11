import React from "react";
import { m, Stagger, Item } from "../motion";

const GROUPS = [
  { title: "Khám phá", entries: [
    { id: "home", label: "Trang chủ", icon: "grass_block_side", to: "home" },
    { id: "progression", label: "Lộ trình chinh phục", icon: "map", to: "progression" },
    { id: "bosses", label: "Bách khoa Boss", icon: "nether_star", to: "bosses" },
    { id: "skilltree", label: "Cây kỹ năng bị động", icon: "nether_star", to: "skilltree" },
    { id: "tiers", label: "Tier & Thuộc tính", icon: "totem_of_undying", to: "tiers" },
    { id: "faq", label: "Hỏi đáp & Tối ưu", icon: "enchanted_book", to: "faq" },
  ] },
  { title: "Danh mục vật phẩm", entries: [
    { id: "weapon", label: "Vũ khí", icon: "diamond_sword", to: "items/all/weapon", kind: "weapon" },
    { id: "armor", label: "Giáp", icon: "iron_chestplate", to: "items/all/armor", kind: "armor" },
    { id: "spell", label: "Phép thuật", icon: "amethyst", to: "items/all/spell", kind: "spell" },
    { id: "enchantment", label: "Phù phép", icon: "enchanted_book", to: "items/all/enchantment", kind: "enchantment" },
    { id: "effect", label: "Hiệu ứng", icon: "potion", to: "items/all/effect", kind: "effect" },
    { id: "item", label: "Vật phẩm", icon: "emerald", to: "items/all/item", kind: "item" },
    { id: "block", label: "Khối", icon: "cobblestone", to: "items/all/block", kind: "block" },
  ] },
  { title: "Tra cứu", entries: [
    { id: "recipes", label: "Công thức chế tạo", icon: "crafting_table", to: "recipes" },
    { id: "particles", label: "Thư viện hạt", icon: "redstone", to: "particles" },
    { id: "patchouli", label: "Sách Patchouli", icon: "book", to: "patchouli" },
    { id: "mods", label: "Tất cả mod", icon: "bookshelf", to: "mods" },
  ] },
];

export default function Sidebar({ activeRoute, activeModId, activeKind, counts = {}, isOpen, onNavigate, onCloseMobile }) {
  const go = (to) => { onNavigate(to); onCloseMobile(); };
  const isActive = (e) => (e.kind ? activeRoute === "items" && activeKind === e.kind : activeRoute === e.id || (e.id === "mods" && activeRoute === "mod"));

  return (
    <aside className={`sidebar ${isOpen ? "open" : ""}`} aria-label="Điều hướng chính">
      {GROUPS.map((g) => (
        <div key={g.title}>
          <div className="sidebar-group-title">{g.title}</div>
          <Stagger as="nav" className="sidebar-nav" delay={0.03}>
            {g.entries.map((e) => {
                            return (
                <Item as="a" key={e.id} href={`#${e.to}`} className={`nav-item ${isActive(e) ? "active" : ""}`} whileHover={{ x: 3 }} whileTap={{ scale: 0.98 }}
                  onClick={(ev) => { ev.preventDefault(); go(e.to); }}>
                  <img src={`./assets/ui/${e.icon}.png`} alt="" className="nav-icon" />
                  <span>{e.label}</span>
                  {e.kind && counts[e.kind] != null && <span className="nav-count">{counts[e.kind]}</span>}
                </Item>
              );
            })}
          </Stagger>
        </div>
      ))}
    </aside>
  );
}
