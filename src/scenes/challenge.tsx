import { rv } from '../components/Art';
import { ACTIVITY, fmtH } from '../data/players';
import { BASE_DAY, setInteractions, useDeck, type ActivityKey } from '../store';
import type { SceneProps } from './types';

const ORDER: ActivityKey[] = ['sleep', 'uni', 'study', 'care', 'social', 'exercise', 'gaming'];
const TRADABLE: ActivityKey[] = ['sleep', 'uni', 'study', 'care', 'social', 'exercise'];

/** Example used in emergency / print mode, clearly labelled as one possible choice. */
const STATIC_EXAMPLE: Record<ActivityKey, number> = { sleep: 6.5, uni: 5, study: 1.5, care: 2.5, social: 2, exercise: 0, gaming: 6.5 };

function arc(cx: number, cy: number, r: number, a0: number, a1: number) {
  const p = (a: number) => [cx + r * Math.sin(a), cy - r * Math.cos(a)];
  const [x0, y0] = p(a0);
  const [x1, y1] = p(a1);
  const large = a1 - a0 > Math.PI ? 1 : 0;
  return `M ${x0} ${y0} A ${r} ${r} 0 ${large} 1 ${x1} ${y1}`;
}

export function DayClock({ alloc, size = 760 }: { alloc: Record<ActivityKey, number>; size?: number }) {
  const total = ORDER.reduce((s, k) => s + alloc[k], 0);
  const scale = Math.max(24, total);
  let acc = 0;
  const R = 300;
  return (
    <svg viewBox="-450 -450 900 900" width={size} height={size} className="dayclock">
      <circle r={R} className="dayclock-track" />
      {ORDER.map((k) => {
        const h = alloc[k];
        if (h <= 0) return null;
        const a0 = (acc / scale) * Math.PI * 2;
        acc += h;
        const a1 = (acc / scale) * Math.PI * 2 - 0.012;
        const mid = (a0 + a1) / 2;
        return (
          <g key={k}>
            <path d={arc(0, 0, R, a0, a1)} stroke={ACTIVITY[k].color} className={`dayclock-seg ${k === 'gaming' ? 'is-game' : ''}`} />
            {h >= 1 && (
              <text
                x={Math.sin(mid) * (R + 48)}
                y={-Math.cos(mid) * (R + 48) + 7}
                textAnchor={Math.sin(mid) > 0.25 ? 'start' : Math.sin(mid) < -0.25 ? 'end' : 'middle'}
                className="dayclock-lbl"
              >
                {ACTIVITY[k].short} {h}h
              </text>
            )}
          </g>
        );
      })}
      {total > 24 && (
        <path d={arc(0, 0, R - 46, (24 / scale) * Math.PI * 2, Math.PI * 2 - 0.01)} className="dayclock-debt" />
      )}
      {Array.from({ length: 24 }).map((_, i) => (
        <line key={i} x1="0" y1={-R + 40} x2="0" y2={-R + (i % 6 === 0 ? 62 : 50)} transform={`rotate(${i * 15})`} className="dayclock-tick" />
      ))}
    </svg>
  );
}

const MESSAGES = ['You can earn more XP, but you cannot earn another hour.', 'Every extra hour has an opportunity cost.'];

export function Challenge({ step, isStatic }: SceneProps) {
  const live = useDeck().interactions.alloc;
  const alloc = isStatic ? STATIC_EXAMPLE : live;
  const total = ORDER.reduce((s, k) => s + alloc[k], 0);
  const left = 24 - total;
  const balanced = Math.abs(left) < 0.01;

  const setGaming = (v: number) => setInteractions((i) => ({ alloc: { ...i.alloc, gaming: v } }));
  const adjust = (k: ActivityKey, d: number) =>
    setInteractions((i) => ({ alloc: { ...i.alloc, [k]: Math.max(0, Math.min(14, i.alloc[k] + d)) } }));
  const reset = () => setInteractions({ alloc: { ...BASE_DAY } });

  const changes = TRADABLE.filter((k) => alloc[k] !== BASE_DAY[k]).map((k) => [k, alloc[k] - BASE_DAY[k]] as const);
  const gainedGame = alloc.gaming - BASE_DAY.gaming;

  return (
    <div className="scene sc-challenge">
      <div className="challenge-bg" />
      <div className="challenge-head">
        <div className="mono kicker">MISSION 05 · INTERACTIVE</div>
        <h2 className="display h-xl">THE 24-HOUR CHALLENGE</h2>
        <p className="lead">You decide where the extra gaming time comes from.</p>
      </div>

      <div className="challenge-clock">
        <DayClock alloc={alloc} />
        <div className={`clock-center ${left < 0 ? 'is-debt' : balanced ? 'is-ok' : 'is-free'}`}>
          <span className="mono">{left < 0 ? 'OVERDRAWN' : balanced ? 'DAY IS FULL' : 'UNASSIGNED'}</span>
          <span className="display clock-left">{fmtH(left)}</span>
          <span className="mono clock-sub">{left < 0 ? 'take time from something' : balanced ? '24:00 used' : 'hours left'}</span>
        </div>
      </div>

      <div className="challenge-panel">
        <label className="slider-block">
          <span className="mono slider-label">
            GAMING TIME <b>{alloc.gaming}h</b>
          </span>
          <input
            type="range"
            min={0}
            max={10}
            step={0.5}
            value={alloc.gaming}
            disabled={isStatic}
            onChange={(e) => setGaming(Number(e.target.value))}
            className="big-range"
            aria-label="Gaming hours per day"
            style={{ ['--p' as string]: `${(alloc.gaming / 10) * 100}%` }}
          />
          <span className="slider-scale mono">
            <span>0h</span>
            <span>5h</span>
            <span>10h</span>
          </span>
        </label>

        <div className="trade-list">
          {TRADABLE.map((k) => {
            const d = alloc[k] - BASE_DAY[k];
            return (
              <div key={k} className="trade-row">
                <span className="trade-swatch" style={{ background: ACTIVITY[k].color }} />
                <span className="trade-name">{ACTIVITY[k].label}</span>
                <span className="mono trade-h">{alloc[k]}h</span>
                <span className={`mono trade-d ${d < 0 ? 'neg' : d > 0 ? 'pos' : ''}`}>{d === 0 ? '' : (d > 0 ? '+' : '−') + Math.abs(d) + 'h'}</span>
                {!isStatic && (
                  <span className="trade-btns">
                    <button onClick={() => adjust(k, -0.5)} aria-label={`Take 30 minutes from ${ACTIVITY[k].label}`}>
                      −30m
                    </button>
                    <button onClick={() => adjust(k, 0.5)} aria-label={`Give 30 minutes to ${ACTIVITY[k].label}`}>
                      +30m
                    </button>
                  </span>
                )}
              </div>
            );
          })}
        </div>
        {!isStatic && (
          <button className="ghost-btn mono" onClick={reset}>
            ↺ RESET DAY
          </button>
        )}
      </div>

      <div className="challenge-msg">
        <p className="display">{gainedGame > 0 ? MESSAGES[step >= 1 ? 1 : 0] : 'Move the slider. Then balance the day.'}</p>
      </div>

      <div className={rv(step, 1, 'receipt')}>
        <div className="mono receipt-head">TRADE RECEIPT</div>
        {gainedGame === 0 && changes.length === 0 ? (
          <p className="mono">No trades yet.</p>
        ) : (
          <ul className="mono">
            <li className="pos">
              GAMING <span>{gainedGame >= 0 ? '+' : '−'}{Math.abs(gainedGame)}h</span>
            </li>
            {changes.map(([k, d]) => (
              <li key={k} className={d < 0 ? 'neg' : 'pos'}>
                {ACTIVITY[k].label.toUpperCase()} <span>{d > 0 ? '+' : '−'}{Math.abs(d)}h</span>
              </li>
            ))}
            {left !== 0 && (
              <li className="neg">
                {left < 0 ? 'UNPAID TIME' : 'UNUSED'} <span>{fmtH(left)}</span>
              </li>
            )}
          </ul>
        )}
        {alloc.sleep < 7 && <p className="receipt-warn">Sleep is now under 7 hours, below the adult recommendation.</p>}
      </div>

      <div className="illus-label mono">
        {isStatic ? 'EXAMPLE CHOICE · ' : ''}ILLUSTRATIVE SCENARIO · NOT A SCIENTIFIC PREDICTION · THE STARTING DAY IS FICTIONAL
      </div>
    </div>
  );
}
