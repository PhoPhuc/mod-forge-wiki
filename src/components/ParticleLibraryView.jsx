import React, { useEffect, useMemo, useState } from "react";
import { Stagger, Item } from "../motion";
import particles from "../data/particles.json";
import { PARTICLE_VI, usedBy } from "../data/attackFx.js";

const MODS = { all: "Tất cả", cataclysm: "Cataclysm", irons_spellbooks: "Iron's Spells", celestisynth: "Celestisynth" };

function Anim({ frames, size = 64, fps = 8 }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (frames.length < 2 || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return undefined;
    const t = setInterval(() => setI((v) => (v + 1) % frames.length), 1000 / fps);
    return () => clearInterval(t);
  }, [frames, fps]);
  return <img src={frames[i]} alt="" width={size} height={size} className="particle-img" />;
}

export default function ParticleLibraryView({ bosses = [], onNavigate }) {
  const [mod, setMod] = useState("all");
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(null);
  const list = useMemo(() => particles.filter((p) => (mod === "all" || p.mod === mod) && (`${p.name} ${PARTICLE_VI[p.name] || ""}`).toLowerCase().includes(q.trim().toLowerCase())), [mod, q]);
  const active = sel && particles.find((p) => p.id === sel);
  const users = active ? usedBy(active.id).map((id) => bosses.find((b) => b.id === id)).filter(Boolean) : [];
  return (
    <div className="particle-lib article-wrap pg">
      <header className="st-head">
        <h1>Thư viện hạt hiệu ứng</h1>
        <p>Hạt lấy từ texture gốc của mod, chạy theo từng khung hình như trong game. Chọn một hạt để xem lớn và biết boss nào dùng nó.</p>
      </header>
      <div className="pg-bar">
        <input type="search" className="st-search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Tìm hạt" aria-label="Tìm hạt" />
        <div className="pg-kinds" role="group" aria-label="Lọc theo mod">
          {Object.entries(MODS).map(([k, v]) => (
            <button key={k} type="button" className="pg-kind" aria-pressed={mod === k} onClick={() => setMod(k)}>{v}</button>
          ))}
        </div>
        <span className="pg-count" aria-live="polite">{list.length} hạt</span>
      </div>
      <div className="particle-layout">
        <Stagger as="ul" className="particle-grid" delay={0.015} key={list.length}>
          {list.map((p, idx) => {
            const Row = idx < 24 ? Item : "li";
            return (
            <Row as="li" key={p.id}>
              <button type="button" className={`particle-card ${sel === p.id ? "on" : ""}`} onClick={() => { setSel(p.id); if (window.innerWidth < 860) setTimeout(() => document.querySelector(".particle-detail")?.scrollIntoView({ block: "nearest", behavior: "smooth" }), 50); }}>
                <Anim frames={p.frames} />
                <strong>{PARTICLE_VI[p.name] || p.name}</strong>
                <span className="mono-id">{p.name}</span>
              </button>
            </Row>
            );
          })}
          {list.length === 0 && <li className="pg-sub" style={{ padding: 8 }}>Không có hạt khớp "{q}". Thử bỏ lọc mod.</li>}
        </Stagger>
        {active && (
          <aside className="infobox particle-detail">
            <div className="particle-preview"><Anim frames={active.frames} size={192} /></div>
            <h2 style={{ fontSize: 17 }}>{PARTICLE_VI[active.name] || active.name}</h2>
            <p className="mono-id">{active.id} · {active.frames.length} khung hình</p>
            <div className="particle-strip">{active.frames.map((f, i) => <img key={i} src={f} alt={`Khung ${i + 1}`} width={32} height={32} className="particle-img" />)}</div>
            <h3 style={{ fontSize: 14, marginTop: 10 }}>Dùng trong animation của</h3>
            {users.length === 0 ? <p style={{ fontSize: 13 }}>Chưa gắn vào đòn nào trong wiki.</p> : (
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {users.map((b) => <button key={b.id} type="button" className="mc-btn" onClick={() => onNavigate(`bosses/${b.id}`)}>{b.nameVi}</button>)}
              </div>
            )}
          </aside>
        )}
      </div>
    </div>
  );
}
