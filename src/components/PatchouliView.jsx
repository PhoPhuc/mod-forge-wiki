import React, { useEffect, useMemo, useState } from "react";
import { Stagger, Item } from "../motion";
import { formatPatchouliText, normalizeText } from "../utils/search";

export default function PatchouliView({ books, initialModId, initialEntryId }) {
  const [bookIdx, setBookIdx] = useState(0);
  const [selectedEntryId, setSelectedEntryId] = useState(null);
  const [q, setQ] = useState("");

  useEffect(() => {
    if (initialModId) {
      const idx = books.findIndex((b) => b.modid === initialModId);
      if (idx >= 0) setBookIdx(idx);
    }
    if (initialEntryId) setSelectedEntryId(initialEntryId);
  }, [initialModId, initialEntryId, books]);

  const book = books[bookIdx] || books[0];
  const entries = useMemo(() => {
    const nq = normalizeText(q);
    return book ? book.entries.filter((e) => !nq || normalizeText(e.name).includes(nq)) : [];
  }, [book, q]);
  if (!book) return null;

  const current = book.entries.find((e) => e.id === selectedEntryId) || book.entries[0];
  const pick = (id) => { setSelectedEntryId(id); window.scrollTo({ top: 0 }); };

  return (
    <div className="article-wrap pg">
      <header className="st-head">
        <h1>Sách hướng dẫn trong game</h1>
        <p>Nội dung sách Patchouli đã Việt hóa. Chọn sách, tìm mục cần đọc.</p>
      </header>

      <div className="st-tabs" role="tablist" aria-label="Sách">
        {books.map((b, idx) => (
          <button key={b.modid} type="button" role="tab" aria-selected={bookIdx === idx} className={`st-tab ${bookIdx === idx ? "on" : ""}`}
            onClick={() => { setBookIdx(idx); setSelectedEntryId(b.entries[0]?.id || null); setQ(""); }}>
            {b.title} ({b.entries.length})
          </button>
        ))}
      </div>

      <div className="bs-layout">
        <Stagger as="article" className="bs-main" aria-label={current.name} key={`${book.modid}/${current.id}`} delay={0.05}>
          <select className="pg-select bs-select" aria-label="Chọn mục" value={current.id} onChange={(e) => pick(e.target.value)}>
            {book.entries.map((e) => <option key={e.id} value={e.id}>{e.name}</option>)}
          </select>
          <Item as="h2" className="pb-title">{current.name}</Item>
          {current.pages.map((pg, idx) => (
            <Item as="section" key={idx} className="pb-page">
              {pg.title && <h3>{pg.title}</h3>}
              {pg.text && <p>{formatPatchouliText(pg.text, book.macros)}</p>}
              {pg.recipe && <p className="pb-ref">Công thức liên quan: {pg.recipe}</p>}
              {pg.item && <p className="pb-ref">Vật phẩm minh họa: {pg.item}</p>}
            </Item>
          ))}
        </Stagger>

        <aside className="bs-list" aria-label="Mục lục sách">
          <input type="search" className="st-search" placeholder="Tìm mục" aria-label="Tìm mục trong sách" value={q} onChange={(e) => setQ(e.target.value)} />
          <ul className="pg-list">
            {entries.map((e) => (
              <li key={e.id}>
                <button type="button" className="pg-row bs-item" aria-current={current.id === e.id ? "true" : undefined} onClick={() => pick(e.id)}>
                  <span className="pg-main"><strong>{e.name}</strong></span>
                </button>
              </li>
            ))}
            {entries.length === 0 && <li className="pg-sub" style={{ padding: 8 }}>Không có mục khớp "{q}".</li>}
          </ul>
        </aside>
      </div>
    </div>
  );
}
