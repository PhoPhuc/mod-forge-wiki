import React from "react";
import { m } from "../motion";
import { BookOpen, Menu, Search } from "lucide-react";

export default function TopBar({ onOpenSearch, onToggleSidebar, onNavigate }) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <m.button
          whileTap={{ scale: 0.92 }}
          type="button"
          className="icon-btn mobile-menu-btn"
          onClick={onToggleSidebar}
          aria-label="Mở danh mục"
        >
          <Menu size={18} />
        </m.button>
        <m.button whileHover={{ x: 2 }} whileTap={{ scale: 0.97 }} type="button" className="brand-btn" onClick={() => onNavigate("home")}>
          <BookOpen size={20} />
          <span className="brand-text">Bách Khoa Modpack 1.20.1</span>
        </m.button>
      </div>

      <div className="topbar-actions">
        <m.button whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }} type="button" className="search-trigger" onClick={onOpenSearch} aria-label="Tìm kiếm">
          <span className="search-trigger-left">
            <Search size={15} />
            <span className="search-text">Tìm vật phẩm, mod, phép...</span>
          </span>
          <span className="kbd-chip">Ctrl+K</span>
        </m.button>
      </div>
    </header>
  );
}
