import React, { Suspense, lazy, useMemo, useState } from "react";
import { m, Stagger, Item, spring } from "../motion";
import CraftingGrid from "./CraftingGrid";
const Entity3DViewer = lazy(() => import("./Entity3DViewer"));
import particles from "../data/particles.json";
import { envFor } from "../data/viewerEnv.js";
import { stripSectionCodes } from "../utils/search";

const ICON = (n) => `./assets/ui/${n}.png`;
const nf = (n) => n.toLocaleString("vi-VN");

export default function HomeView({ mods, items, recipes, entities, patchouliCount, itemsById, vanillaMap, onSelectItem }) {
  const translatedCount = mods.filter((m) => m.translated).length;
  const featuredBoss = entities.find((e) => e.id === "cataclysm:ignis") || entities[0];

  const sampleRecipes = useMemo(
    () => recipes.filter((r) => itemsById[r.resultId]?.icon).slice(0, 24),
    [recipes, itemsById]
  );
  const [recIdx, setRecIdx] = useState(0);
  const activeRecipe = sampleRecipes.length ? sampleRecipes[recIdx % sampleRecipes.length] : null;
  const resultItem = activeRecipe ? itemsById[activeRecipe.resultId] : null;

  // Why: gear and bosses are what players open most, so they get the wide entries;
  // the rest are quieter one-line rows.
  const main = [
    { to: "items", icon: "diamond_pickaxe", name: "Vũ khí và vật phẩm", note: `${nf(items.length)} mục: vũ khí, giáp, phép thuật, bùa, hiệu ứng, khối.` },
    { to: "bosses", icon: "diamond_sword", name: "Boss và mô hình 3D", note: `${entities.length} boss và quái, có chỉ số, các đòn đánh và hiệu ứng.` },
  ];
  const minor = [
    { to: "recipes", icon: "crafting_table", name: "Công thức chế tạo", note: `${nf(recipes.length)} công thức, tra theo thành phẩm.` },
    { to: "progression", icon: "map", name: "Lộ trình chinh phục", note: "4 giai đoạn đến 8 Đại Boss của L_Ender's Cataclysm." },
    { to: "mechanics", icon: "redstone", name: "Cơ chế và kích hoạt boss", note: "Kỹ năng phụ, nội tại, cách triệu hồi." },
    { to: "particles", icon: "ender_eye", name: "Thư viện hạt", note: `${particles.length} hạt hiệu ứng lấy từ texture của mod.` },
    { to: "structures", icon: "grass_block_side", name: "Công trình và quần xã", note: "Dungeons and Taverns: vị trí và nội dung." },
    { to: "patchouli", icon: "book", name: "Sách Patchouli", note: `Sách hướng dẫn trong game${patchouliCount ? `, ${patchouliCount} trang` : ""}.` },
    { to: "mods", icon: "bookshelf", name: "Danh sách mod", note: `${mods.length} mod, ${translatedCount} đã Việt hóa.` },
  ];

  return (
    <div className="article-wrap home">
      <Stagger as="section" className="home-hero" aria-labelledby="home-title" delay={0.12}>
        <Item className="home-hero-text">
          <h1 id="home-title" className="home-title">Wiki modpack Forge 1.20.1</h1>
          <p className="home-lede">
            Tra vật phẩm, công thức và boss của {mods.length} mod trong server, đã Việt hóa và đối chiếu với mã nguồn mod.
          </p>
          <div className="home-actions">
            <a className="mc-btn home-primary" href="#bosses">Xem hồ sơ boss</a>
            <a className="mc-btn" href="#recipes">Tra công thức</a>
          </div>
          <dl className="home-facts">
            <div><dt>Vật phẩm và phép</dt><dd>{nf(items.length)}</dd></div>
            <div><dt>Công thức</dt><dd>{nf(recipes.length)}</dd></div>
            <div><dt>Boss và quái</dt><dd>{entities.length}</dd></div>
            <div><dt>Mod đã Việt hóa</dt><dd>{translatedCount}/{mods.length}</dd></div>
          </dl>
        </Item>

        {featuredBoss && (
          <Item as="figure" className="home-stage">
            <Suspense fallback={<div className="home-stage-ph" style={{ height: 360 }} role="status">Đang dựng mô hình {featuredBoss.nameVi}</div>}>
              <Entity3DViewer
                modelPath={featuredBoss.modelPath}
                skinPath={featuredBoss.skinPath}
                env={envFor(featuredBoss.id)}
                title={featuredBoss.nameVi}
                height={360}
                compact
              />
            </Suspense>
            <figcaption>
              <strong>{featuredBoss.nameVi}</strong>
              {featuredBoss.tacticVi && <span>{featuredBoss.tacticVi}</span>}
              <a href={`#bosses/${featuredBoss.id}`}>Đọc hồ sơ {featuredBoss.nameVi}</a>
            </figcaption>
          </Item>
        )}
      </Stagger>

      <nav className="home-routes" aria-labelledby="routes-title">
        <h2 id="routes-title" className="home-h2">Bạn cần tra gì?</h2>
        <Stagger className="home-routes-main">
          {main.map((r) => (
            <Item as="a" key={r.to} className="route-wide" href={`#${r.to}`} whileHover={{ y: -3 }} whileTap={{ scale: 0.98 }} transition={spring}>
              <img src={ICON(r.icon)} alt="" width="40" height="40" />
              <span className="route-name">{r.name}</span>
              <span className="route-note">{r.note}</span>
            </Item>
          ))}
        </Stagger>
        <Stagger as="ul" className="home-routes-minor" delay={0.025}>
          {minor.map((r) => (
            <Item as="li" key={r.to}>
              <a className="route-row" href={`#${r.to}`}>
                <img src={ICON(r.icon)} alt="" width="24" height="24" />
                <span className="route-name">{r.name}</span>
                <span className="route-note">{r.note}</span>
              </a>
            </Item>
          ))}
        </Stagger>
      </nav>

      <section className="home-try" aria-labelledby="try-title">
        <div className="home-try-text">
          <h2 id="try-title" className="home-h2">Thử một công thức</h2>
          <p>Mỗi lần đổi là một công thức khác trong kho. Bấm vào ô nguyên liệu hoặc thành phẩm để mở trang vật phẩm.</p>
          <button type="button" className="mc-btn" onClick={() => setRecIdx((i) => i + 1)} disabled={sampleRecipes.length < 2}>
            Đổi công thức khác
          </button>
        </div>
        {activeRecipe ? (
          <div className="home-try-body">
            <CraftingGrid recipe={activeRecipe} itemsById={itemsById} vanillaMap={vanillaMap} onSelectItem={onSelectItem} />
            <button type="button" className="row-btn" onClick={() => resultItem && onSelectItem(resultItem)}>
              {resultItem?.icon && <img src={resultItem.icon} alt="" width="24" height="24" className="item-icon" />}
              <span>{stripSectionCodes(resultItem?.nameVi || activeRecipe.resultId)}</span>
            </button>
          </div>
        ) : (
          <p className="home-try-empty">Chưa có công thức nào có icon để hiển thị. Mở mục Công thức chế tạo để xem toàn bộ.</p>
        )}
      </section>
    </div>
  );
}
