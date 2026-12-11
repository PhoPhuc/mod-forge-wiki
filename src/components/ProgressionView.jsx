import React, { useEffect, useState } from "react";
import { m, Stagger, Item, ease } from "../motion";
import { STAGES as PROGRESSION_STAGES } from "../data/progression";
import entities from "../data/entities.json";

const KEY = "wiki_progress_v2";
// One Minecraft texture per stage, in order; a stage past the list falls back to a map.
const STAGE_ICON = ["crafting_table", "iron_sword", "enchanted_book", "amethyst", "deepslate", "diamond_sword", "nether_star", "ender_eye", "totem_of_undying", "emerald"];
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };

export default function ProgressionView({ onNavigate }) {
  const [done, setDone] = useState(load);
  const [cur, setCur] = useState(() => {
    // Open the first stage that still has unchecked goals: that is where the player is.
    const d = load();
    const i = PROGRESSION_STAGES.findIndex((s, si) => s.goals.some((_, gi) => !d[`${si}.${gi}`]));
    return i < 0 ? 0 : i;
  });
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(done)); } catch { /* storage blocked: progress just is not kept */ } }, [done]);

  const st = PROGRESSION_STAGES[cur];
  const count = (si) => PROGRESSION_STAGES[si].goals.filter((_, gi) => done[`${si}.${gi}`]).length;
  const toggle = (gi) => setDone((d) => ({ ...d, [`${cur}.${gi}`]: !d[`${cur}.${gi}`] }));
  const total = PROGRESSION_STAGES.reduce((n, s) => n + s.goals.length, 0);
  const finished = PROGRESSION_STAGES.reduce((n, _, si) => n + count(si), 0);
  const go = (to) => (e) => { e.preventDefault(); onNavigate(to); };
  const short = (s) => s.stage.replace(/^Giai đoạn \d+:\s*/, "");

  return (
    <div className="article-wrap pg">
      <header className="st-head">
        <h1>Lộ trình chinh phục</h1>
        <p>{PROGRESSION_STAGES.length} giai đoạn, {total} mục tiêu. Tick để lưu tiến độ trên trình duyệt.</p>
        <div className="pg-overall" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={finished} aria-label="Tiến độ toàn lộ trình">
          <span style={{ transform: `scaleX(${total ? finished / total : 0})` }} />
        </div>
        <p className="pg-overall-text">Đã xong {finished}/{total} mục tiêu.</p>
      </header>

      <div className="pg-stages" role="group" aria-label="Giai đoạn">
        {PROGRESSION_STAGES.map((s, i) => (
          <button key={i} type="button" className="pg-kind" aria-pressed={cur === i} onClick={() => setCur(i)}>
            <img src={`./assets/ui/${STAGE_ICON[i] || "map"}.png`} alt="" width="28" height="28" className="sec-ico" /><span className="pg-stage-name"><b>{i + 1}</b>{short(s)}</span><small>{count(i)}/{s.goals.length}</small>
          </button>
        ))}
      </div>

      <m.section className="pg-stage-body" aria-label={st.stage} key={cur} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0, transition: { duration: 0.26, ease } }}>
        <h2>{st.stage}</h2>
        <p className="pg-gear">Trang bị nên có: <strong>{st.gear}</strong></p>
        <Stagger as="ul" className="pg-goals" delay={0.04} key={`g${cur}`}>
          {st.goals.map((g, gi) => (
            <Item as="li" key={gi}>
              <label className="pg-goal">
                <input type="checkbox" checked={!!done[`${cur}.${gi}`]} onChange={() => toggle(gi)} />
                <span>{g.t}</span>
              </label>
              {(g.faq || g.to) && onNavigate && (
                <span className="pg-go-row">
                  {g.faq && <a className="pg-go" href={`#faq/${g.faq}`} onClick={go(`faq/${g.faq}`)}>Hướng dẫn</a>}
                  {g.to && <a className="pg-go" href={`#${g.to}`} onClick={go(g.to)}>Xem trong wiki</a>}
                </span>
              )}
            </Item>
          ))}
        </Stagger>
        {st.skills?.length > 0 && onNavigate && (
          <div className="pg-skills">
            <h3>Kỹ năng cần nắm ở giai đoạn này</h3>
            <div className="faq-chips">
              {st.skills.map((k) => <a key={k.name} className="faq-chip" href={`#faq/${k.faq}`} onClick={go(`faq/${k.faq}`)}><span>{k.name}</span></a>)}
            </div>
          </div>
        )}
        {st.bosses?.length > 0 && onNavigate && (
          <div className="pg-skills">
            <h3>Boss của giai đoạn</h3>
            <div className="faq-chips">
              {st.bosses.map((id) => { const b = entities.find((e) => e.id === id); return b ? (
                <a key={id} className="faq-chip" href={`#bosses/${id}`} onClick={go(`bosses/${id}`)}><span>{b.nameVi}</span><em className="tier-flag">{b.hp} HP</em></a>
              ) : null; })}
            </div>
          </div>
        )}
        <p className="pg-progress" aria-live="polite">Đã xong {count(cur)}/{st.goals.length} mục tiêu của giai đoạn này.</p>
        {st.quickLinks?.length > 0 && onNavigate && (
          <div className="st-chips">
            {st.quickLinks.map((ql) => <button key={ql.label} type="button" className="mc-btn" onClick={() => onNavigate(ql.to)}>{ql.label}</button>)}
          </div>
        )}
        {cur < PROGRESSION_STAGES.length - 1 && count(cur) === st.goals.length && (
          <button type="button" className="mc-btn" onClick={() => setCur(cur + 1)}>Sang giai đoạn {cur + 2}</button>
        )}
      </m.section>
    </div>
  );
}
