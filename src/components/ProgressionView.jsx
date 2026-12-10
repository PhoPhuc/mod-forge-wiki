import React, { useEffect, useState } from "react";
import { m, Stagger, Item, ease } from "../motion";
import { PROGRESSION_STAGES } from "../data/wikiGuides";

const KEY = "wiki_progress_v1";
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
  const short = (s) => s.stage.replace(/^Giai đoạn \d+:\s*/, "");

  return (
    <div className="article-wrap pg">
      <header className="st-head">
        <h1>Lộ trình chinh phục</h1>
        <p>{PROGRESSION_STAGES.length} giai đoạn. Tick mục tiêu đã làm, trình duyệt sẽ nhớ để lần sau mở đúng chỗ bạn đang chơi.</p>
      </header>

      <div className="pg-stages" role="group" aria-label="Giai đoạn">
        {PROGRESSION_STAGES.map((s, i) => (
          <button key={i} type="button" className="pg-kind" aria-pressed={cur === i} onClick={() => setCur(i)}>
            {i + 1}. {short(s)} <small>{count(i)}/{s.goals.length}</small>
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
                <span>{g}</span>
              </label>
            </Item>
          ))}
        </Stagger>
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
