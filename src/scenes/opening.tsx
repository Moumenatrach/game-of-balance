import { Avatar, Palm, Skyline, Sun, rv } from '../components/Art';
import { next } from '../deck';
import { ACTIVITY, PLAYERS, fmtH, totals, type Seg } from '../data/players';
import type { SceneProps } from './types';

/* ───────────────────────── PROLOGUE: PRESS START ───────────────────────── */

export function PressStart({ isStatic }: SceneProps) {
  return (
    <div className="scene sc-start">
      <div className="sky-sunset" />
      <div className="start-sun">
        <Sun size={640} />
      </div>
      <div className="start-city start-city-far">
        <Skyline seed={11} height={300} color="#3B2A55" />
      </div>
      <div className="start-city">
        <Skyline seed={3} height={380} color="#14121E" windows windowColor="#FFAC76" />
      </div>
      <div className="start-water" />
      <Palm height={760} lean={-40} style={{ position: 'absolute', left: -60, bottom: 120 }} />
      <Palm height={600} lean={30} style={{ position: 'absolute', left: 170, bottom: 160 }} />
      <Palm height={820} lean={50} style={{ position: 'absolute', right: -90, bottom: 110 }} />

      <div className="start-copy">
        <div className="mono kicker">AN ARGUMENTATIVE PRESENTATION · 2026</div>
        <h1 className="display start-title">
          THE GAME
          <br />
          OF BALANCE
        </h1>
        <p className="start-q">Are you controlling the game, or is the game controlling you?</p>
        <p className="start-tag mono">Every game has a cost. What are you willing to trade?</p>
        {!isStatic && (
          <button className="start-btn" onClick={() => next()}>
            <span className="start-blink">▶</span> PRESS START TO CONTINUE
          </button>
        )}
      </div>
      <div className="start-legal mono">Original artwork. Not affiliated with or endorsed by Rockstar Games.</div>
    </div>
  );
}

/* ───────────────────────── PROLOGUE: THE QUESTION ───────────────────────── */

export function Question({ step }: SceneProps) {
  const reveal = step >= 2;
  return (
    <div className={`scene sc-question ${reveal ? 'is-revealed' : ''}`}>
      <div className="q-glow" />
      <div className={rv(step, 0, 'q-head')}>
        <div className="mono kicker">LOADING SAVE FILE… QUESTION 01</div>
        <h2 className="q-title">
          What is the most valuable thing you spend while playing a video game?
        </h2>
      </div>
      <div className="q-options">
        {[
          ['01', 'MONEY'],
          ['02', 'ENERGY'],
          ['03', 'TIME'],
        ].map(([n, w], i) => (
          <div key={w} className={rv(step, 1, `q-opt ${w === 'TIME' ? 'q-time' : 'q-other'}`)} style={{ transitionDelay: `${i * 140}ms` }}>
            <span className="mono">OPTION {n}</span>
            <span className="display">{w}</span>
          </div>
        ))}
      </div>
      <div className={rv(step, 3, 'q-foot')}>
        <p className="q-explain">
          Money can be earned again. Energy comes back after sleep.
          <br />
          <strong>Time is the only resource you cannot respawn.</strong>
        </p>
        <div className="q-topic">
          <span className="mono">TODAY'S TOPIC</span>
          <span>The effects of modern video games on young people, with GTA VI as a case study.</span>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── MISSION 01: CHOOSE YOUR PLAYER ───────────────────────── */

export function DayStrip({ day, height = 34, labels = true }: { day: Seg[]; height?: number; labels?: boolean }) {
  return (
    <div className="daystrip">
      <div className="daystrip-bar" style={{ height }}>
        {day.map(([a, b, k], i) => (
          <div
            key={i}
            className="daystrip-seg"
            title={`${ACTIVITY[k].label} ${fmtH(a)}–${fmtH(b)}`}
            style={{ left: `${(a / 24) * 100}%`, width: `${((b - a) / 24) * 100}%`, background: ACTIVITY[k].color }}
          />
        ))}
      </div>
      {labels && (
        <div className="daystrip-ticks mono">
          {[0, 6, 12, 18, 24].map((h) => (
            <span key={h} style={{ left: `${(h / 24) * 100}%` }}>
              {String(h).padStart(2, '0')}:00
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

function PlayerCard({ id, show, dim }: { id: 'A' | 'B'; show: boolean; dim: boolean }) {
  const p = PLAYERS[id];
  const t = totals(p.day);
  const stats: [string, number, string][] = [
    ['SLEEP', t.sleep ?? 0, ACTIVITY.sleep.color],
    ['STUDY', t.study ?? 0, ACTIVITY.study.color],
    ['GAMING', t.gaming ?? 0, ACTIVITY.gaming.color],
    ['OFFLINE SOCIAL', t.social ?? 0, ACTIVITY.social.color],
  ];
  return (
    <div className={`pcard pcard-${id} ${show ? 'is-open' : ''} ${dim ? 'is-dim' : ''}`}>
      <div className="pcard-avatar">
        <Avatar variant={id} size={300} />
      </div>
      <div className="pcard-body">
        <div className="mono pcard-id">PLAYER {id}</div>
        <div className="display pcard-name">{p.name}</div>
        <div className="pcard-role mono">{p.role}</div>
        <ul className="pcard-traits">
          {p.traits.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <div className="pcard-more">
          <div className="mono pcard-label">A TYPICAL WEEKDAY</div>
          <DayStrip day={p.day} />
          <div className="pcard-stats">
            {stats.map(([l, h, c]) => (
              <div key={l} className="pstat">
                <span className="mono">{l}</span>
                <div className="pstat-bar">
                  <div style={{ width: `${(h / 10) * 100}%`, background: c }} />
                </div>
                <span className="mono pstat-v">{h}h</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ChoosePlayer({ step }: SceneProps) {
  return (
    <div className="scene sc-choose">
      <div className="choose-floor" />
      <div className="choose-head">
        <div className="mono kicker">MISSION 01</div>
        <h2 className="display h-xl">CHOOSE YOUR PLAYER</h2>
      </div>
      <div className="choose-same mono">
        <span>SAME GAMES</span>
        <span>SAME UNIVERSITY</span>
        <span>SAME 24 HOURS</span>
      </div>
      <div className="choose-cards">
        <PlayerCard id="A" show={step >= 1} dim={step === 2} />
        <div className="choose-vs display">VS</div>
        <PlayerCard id="B" show={step >= 2} dim={step === 1} />
      </div>
      <div className="fiction-label mono">FICTIONAL CHARACTERS · ILLUSTRATIVE SCHEDULES · NOT A SCIENTIFIC CASE STUDY</div>

      <div className={rv(step, 3, 'choose-statement')}>
        <span>Same game.</span> <span>Different habits.</span> <span className="accent">Different outcomes.</span>
      </div>

      <div className={rv(step, 4, 'thesis-overlay')}>
        <div className="thesis-box">
          <div className="mono kicker">MY POSITION</div>
          <p className="thesis-text">
            Video games can provide meaningful benefits, but <mark>excessive</mark> gaming can negatively affect young people's education, health,
            and daily lives.
          </p>
          <p className="thesis-sub mono">I am not against video games. I am against losing balance.</p>
        </div>
      </div>
    </div>
  );
}
