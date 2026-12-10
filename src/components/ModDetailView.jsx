import React, { useMemo, useState } from "react";
import { Stagger, Item } from "../motion";
import { MOD_ARTICLES } from "../data/wikiGuides";
import RecipeList from "./RecipeList";
import StructuresView from "./StructuresView";
import { normalizeText, stripSectionCodes } from "../utils/search";

function Section({ title, meta, open = false, children }) {
  return (
    <details className="st-row" open={open}>
      <summary>
        <span className="st-row-name">{title}</span>
        {meta && <span className="st-row-meta">{meta}</span>}
      </summary>
      <div className="st-row-body">{children}</div>
    </details>
  );
}

export default function ModDetailView({ mod, items, recipes, bosses, itemsById, vanillaMap, onBack, onSelectItem, onNavigate }) {
  const isDnT = mod.modid === "dungeons_and_taverns";
  const [tab, setTab] = useState(isDnT ? "structures" : "overview");
  const [q, setQ] = useState("");
  const [itemLimit, setItemLimit] = useState(60);
  const [open, setOpen] = useState(() => new Set());

  const modItems = useMemo(() => items.filter((i) => i.modid === mod.modid), [items, mod.modid]);
  const modRecipes = useMemo(() => recipes.map((r, i) => ({ r, i })).filter(({ r }) => r.modid === mod.modid), [recipes, mod.modid]);
  const modBosses = useMemo(() => bosses.filter((b) => b.modid === mod.modid), [bosses, mod.modid]);
  const guide = MOD_ARTICLES[mod.modid];
  const shown = useMemo(() => {
    const nq = normalizeText(q);
    return nq ? modItems.filter((it) => normalizeText(`${it.nameVi} ${it.nameEn}`).includes(nq)) : modItems;
  }, [modItems, q]);

  const tabs = [
    ...(isDnT ? [["structures", "Công trình và quần xã"]] : []),
    ["overview", "Giới thiệu"],
    ...(modItems.length ? [["items", `Vật phẩm (${modItems.length})`]] : []),
    ...(modRecipes.length ? [["recipes", `Công thức (${modRecipes.length})`]] : []),
    ...(modBosses.length ? [["bosses", `Boss (${modBosses.length})`]] : []),
  ];
  const toggle = (i) => setOpen((s) => { const n = new Set(s); n.has(i) ? n.delete(i) : n.add(i); return n; });

  return (
    <div className="article-wrap pg">
      <button type="button" className="st-link" onClick={onBack}>Tất cả mod</button>

      <header className="md-head">
        {(mod.logoPath || mod.iconUrl) && <img src={mod.logoPath || mod.iconUrl} alt="" width="56" height="56" className="md-logo" />}
        <div>
          <h1>{mod.name}</h1>
          <p>{mod.summaryVi}</p>
          <div className="md-meta">
            <span>{mod.category}</span>
            <span>{mod.translated ? "Đã Việt hóa" : "Bản gốc"}</span>
          </div>
        </div>
      </header>

      <div className="st-tabs" role="tablist" aria-label="Nội dung mod">
        {tabs.map(([id, label]) => (
          <button key={id} type="button" role="tab" aria-selected={tab === id} className={`st-tab ${tab === id ? "on" : ""}`} onClick={() => setTab(id)}>{label}</button>
        ))}
        {mod.patchouliCount > 0 && (
          <button type="button" className="st-tab st-tab-end" onClick={() => onNavigate(`patchouli/${mod.modid}`)}>Sách trong game ({mod.patchouliCount})</button>
        )}
      </div>

      {tab === "structures" && isDnT && <StructuresView embedded onNavigate={onNavigate} />}

      {tab === "overview" && (
        <div className="st-list">
          {guide ? (
            <>
              <Section title="Tổng quan" open><p>{guide.overview}</p></Section>
              {guide.gettingStarted?.length > 0 && (
                <Section title="Bắt đầu nhanh" meta={`${guide.gettingStarted.length} bước`} open>
                  <ol className="st-bullets">{guide.gettingStarted.map((g, i) => <li key={i}>{g}</li>)}</ol>
                </Section>
              )}
              {guide.keybinds?.length > 0 && (
                <Section title="Phím tắt" meta={`${guide.keybinds.length} phím`}>
                  <ul className="st-bullets">{guide.keybinds.map((k, i) => <li key={i}><strong>{k.key}.</strong> {k.action}</li>)}</ul>
                </Section>
              )}
              <Section title="Cơ chế cốt lõi" meta={`${guide.mechanics.length} mục`}>
                <ul className="st-bullets">{guide.mechanics.map((m, i) => <li key={i}>{typeof m === "string" ? m : <><strong>{m.title}.</strong> {m.detail}</>}</li>)}</ul>
              </Section>
              {guide.synergies?.length > 0 && (
                <Section title="Kết hợp với mod khác" meta={`${guide.synergies.length} mục`}>
                  <ul className="st-bullets">{guide.synergies.map((s, i) => <li key={i}>{s}</li>)}</ul>
                </Section>
              )}
              {guide.tips && <Section title="Mẹo thực chiến"><p>{guide.tips}</p></Section>}
            </>
          ) : (
            <Section title="Giới thiệu" open><p>{mod.summaryVi}</p></Section>
          )}
          <Section title="Thông tin kỹ thuật">
            <dl className="st-facts">
              <div><dt>Mod ID</dt><dd>{mod.modid}</dd></div>
              <div><dt>Phiên bản</dt><dd>{mod.version}</dd></div>
              {mod.authors && <div><dt>Tác giả</dt><dd>{mod.authors}</dd></div>}
              <div><dt>Tệp JAR</dt><dd>{mod.jar}</dd></div>
            </dl>
            {(mod.wikiUrl || mod.modrinthUrl) && (
              <a className="st-link" href={mod.modrinthUrl || mod.wikiUrl} target="_blank" rel="noreferrer">Mở trang chính thức của mod (tab mới)</a>
            )}
          </Section>
        </div>
      )}

      {tab === "items" && (
        <>
          {modItems.length > 30 && (
            <input type="search" className="st-search" placeholder={`Tìm trong ${mod.name}`} aria-label="Tìm vật phẩm của mod" value={q} onChange={(e) => { setQ(e.target.value); setItemLimit(60); }} />
          )}
          {shown.length === 0 ? <div className="st-empty"><p>Không có vật phẩm khớp "{q}".</p></div> : (
            <Stagger as="ul" className="pg-list" delay={0.02} key={`${q}|${shown.length}`}>
              {shown.slice(0, itemLimit).map((it, idx) => {
                const Row = idx < 14 ? Item : "li";
                return (
                <Row as="li" key={it.id}>
                  <a href={`#item/${it.id}`} className="pg-row" onClick={(e) => { e.preventDefault(); onSelectItem(it); }}>
                    {it.icon ? <img src={it.icon} alt="" width="32" height="32" loading="lazy" className={`pg-ico item-icon ${it.animated ? "animated" : ""}`} /> : <span className="pg-ico" />}
                    <span className="pg-main">
                      <strong>{stripSectionCodes(it.nameVi)}</strong>
                      <span className="pg-sub">{it.func || stripSectionCodes(it.nameEn)}</span>
                    </span>
                  </a>
                </Row>
                );
              })}
            </Stagger>
          )}
          {shown.length > itemLimit && (
            <button type="button" className="mc-btn pg-more" onClick={() => setItemLimit((l) => l + 60)}>Xem thêm ({shown.length - itemLimit} còn lại)</button>
          )}
        </>
      )}

      {tab === "recipes" && (
        <RecipeList rows={modRecipes} itemsById={itemsById} vanillaMap={vanillaMap} onSelectItem={onSelectItem} open={open} onToggle={toggle} />
      )}

      {tab === "bosses" && (
        <Stagger as="ul" className="pg-list" delay={0.04}>
          {modBosses.map((b) => (
            <Item as="li" key={b.id}>
              <a href={`#bosses/${b.id}`} className="pg-row" onClick={(e) => { e.preventDefault(); onNavigate(`bosses/${b.id}`); }}>
                <span className="pg-main">
                  <strong>{b.nameVi}</strong>
                  <span className="pg-sub">{b.biomeVi}</span>
                </span>
                <span className="pg-tag">{b.hp} HP</span>
              </a>
            </Item>
          ))}
        </Stagger>
      )}
    </div>
  );
}
