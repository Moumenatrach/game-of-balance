import { useEffect, useRef, useState } from 'react';
import { MAIN_TOTAL, SCENES } from '../scenes';
import { SOURCES } from '../data/sources';
import { goTo, groupIndexes, mainIndexes, next, prev } from '../deck';
import { freshInteractions, setInteractions, setState, useDeck } from '../store';
import { SceneView, Stage } from './Stage';
import { Cite } from './Art';

const mmss = (ms: number) => {
  const s = Math.max(0, Math.round(ms / 1000));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
};

export function openAudienceWindow() {
  const url = new URL(window.location.href);
  url.searchParams.set('view', 'audience');
  url.searchParams.delete('scene');
  url.searchParams.delete('step');
  window.open(url.toString(), 'gob-audience', 'popup=yes,width=1280,height=720');
}

/** Tracks how long was actually spent on each scene (this window only). */
function useSceneClock(scene: number) {
  const spent = useRef<Record<number, number>>({});
  const since = useRef(Date.now());
  const last = useRef(scene);
  if (last.current !== scene) {
    spent.current[last.current] = (spent.current[last.current] ?? 0) + (Date.now() - since.current);
    since.current = Date.now();
    last.current = scene;
  }
  return {
    inScene: (now: number) => (spent.current[scene] ?? 0) + (now - since.current),
    spentOn: (i: number) => spent.current[i] ?? 0,
    reset: () => {
      spent.current = {};
      since.current = Date.now();
    },
  };
}

export function Presenter({ onClose }: { onClose: () => void }) {
  const st = useDeck();
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(t);
  }, []);
  const clock = useSceneClock(st.scene);

  const def = SCENES[st.scene];
  const group = groupIndexes(st.scene);
  const nextIdx = group[group.indexOf(st.scene) + 1];
  const main = mainIndexes();
  const elapsed = st.timerStart ? now - st.timerStart : 0;
  const remaining = MAIN_TOTAL * 1000 - elapsed;
  const posInMain = main.indexOf(st.scene);
  const plannedStart = main.slice(0, Math.max(0, posInMain)).reduce((s, i) => s + SCENES[i].duration, 0);
  const drift = st.timerStart && !def.appendix ? Math.round(elapsed / 1000 - plannedStart) : 0;
  const inScene = clock.inScene(now);
  const sceneLeft = def.duration * 1000 - inScene;
  const sceneFrac = def.duration ? Math.min(1, inScene / (def.duration * 1000)) : 0;

  return (
    <div className="presenter">
      <header className="pr-top">
        <div className="pr-title">
          <span className="mono pr-code">{def.code}</span>
          <span className="pr-name">{def.title}</span>
          <span className="mono pr-step">
            STEP {Math.min(st.step + 1, def.steps)} / {def.steps}
          </span>
        </div>
        <div className="pr-timers mono">
          <div>
            <span>ELAPSED</span>
            <b className={remaining < 0 ? 'over' : ''}>{mmss(elapsed)}</b>
            <small>of {mmss(MAIN_TOTAL * 1000)}</small>
          </div>
          <div>
            <span>REMAINING</span>
            <b className={remaining < 0 ? 'over' : remaining < 60000 ? 'warn' : ''}>
              {remaining < 0 ? '+' + mmss(-remaining) : mmss(remaining)}
            </b>
            <small>{st.timerStart ? (remaining < 0 ? 'over time' : 'until 15:00') : 'starts on first →'}</small>
          </div>
          <div>
            <span>THIS SCENE</span>
            <b className={def.duration && sceneLeft < 0 ? 'over' : ''}>{mmss(inScene)}</b>
            <small>{def.duration ? `recommended ${mmss(def.duration * 1000)}` : 'appendix · untimed'}</small>
          </div>
          <div>
            <span>PACE</span>
            <b className={drift > 20 ? 'over' : drift < -20 ? 'under' : ''}>
              {!st.timerStart || def.appendix ? '—' : `${drift > 0 ? '+' : '−'}${mmss(Math.abs(drift) * 1000)}`}
            </b>
            <small>{drift > 20 ? 'behind plan' : drift < -20 ? 'ahead of plan' : 'on time'}</small>
          </div>
          <button
            className="pr-btn"
            onClick={() => {
              setState({ timerStart: Date.now() });
              clock.reset();
            }}
          >
            ↺ RESTART TIMER
          </button>
        </div>
      </header>
      {def.duration > 0 && (
        <div className="pr-scenebar" aria-hidden="true">
          <div className={sceneLeft < 0 ? 'over' : sceneLeft < 15000 ? 'warn' : ''} style={{ width: `${sceneFrac * 100}%` }} />
        </div>
      )}

      <div className="pr-main">
        <div className="pr-left">
          <div className="pr-current">
            <Stage>
              <SceneView scene={st.scene} step={st.step} isStatic={st.emergency} showHud />
            </Stage>
          </div>
          <div className="pr-nav">
            <button className="pr-btn big" onClick={prev}>
              ← PREV
            </button>
            <button className="pr-btn big primary" onClick={next}>
              NEXT →
            </button>
            <button className="pr-btn" onClick={() => setState({ overview: true })}>
              ▦ MISSIONS / APPENDIX (M)
            </button>
            <button className="pr-btn" onClick={openAudienceWindow}>
              ⧉ OPEN AUDIENCE WINDOW
            </button>
            <button className="pr-btn" onClick={onClose}>
              ✕ CLOSE CONSOLE (P)
            </button>
          </div>
        </div>

        <aside className="pr-right">
          <div className="pr-agenda">
            <div className="mono pr-label">AGENDA · RECOMMENDED TIME PER SCENE</div>
            {main.map((i, k) => {
              const s = SCENES[i];
              const startAt = main.slice(0, k).reduce((t, j) => t + SCENES[j].duration, 0);
              const done = posInMain > k;
              const actual = i === st.scene ? inScene : clock.spentOn(i);
              const overrun = actual > s.duration * 1000 + 5000;
              return (
                <button key={s.id} className={`pr-ag ${i === st.scene ? 'now' : done ? 'done' : ''}`} onClick={() => goTo(i)}>
                  <span className="mono pr-ag-at">{mmss(startAt * 1000)}</span>
                  <span className="pr-ag-t">{s.title}</span>
                  <span className="mono pr-ag-d">{mmss(s.duration * 1000)}</span>
                  <span className={`mono pr-ag-a ${overrun ? 'over' : ''}`}>{actual > 0 ? mmss(actual) : ''}</span>
                </button>
              );
            })}
          </div>

          <div className="pr-next">
            <div className="mono pr-label">NEXT</div>
            {nextIdx !== undefined ? (
              <div className="pr-next-row">
                <div className="pr-next-thumb">
                  <Stage>
                    <SceneView scene={nextIdx} step={0} isStatic={false} showHud={false} />
                  </Stage>
                </div>
                <div>
                  <div className="mono">{SCENES[nextIdx].code}</div>
                  <div className="pr-next-t">{SCENES[nextIdx].title}</div>
                </div>
              </div>
            ) : (
              <div>{def.appendix ? 'End of appendix' : 'End of presentation — questions'}</div>
            )}
          </div>

          <div className="pr-notes">
            <div className="mono pr-label">SPEAKER NOTES</div>
            <ol>
              {def.notes.map((n, i) => (
                <li key={i} className={i === Math.min(st.step, def.notes.length - 1) ? 'now' : ''}>
                  {n}
                </li>
              ))}
            </ol>
            {def.interactive && <p className="pr-interactive">⚑ {def.interactive}</p>}
          </div>

          <InteractionControls sceneId={def.id} />

          {def.sources.length > 0 && (
            <div className="pr-sources">
              <div className="mono pr-label">SOURCES FOR THIS SCENE</div>
              {def.sources.map((id) => (
                <div key={id} className="pr-src">
                  <Cite id={id} />
                  {SOURCES[id].note && <small> · {SOURCES[id].note}</small>}
                </div>
              ))}
            </div>
          )}

          <div className="pr-toggles">
            <Toggle label="Emergency mode (E)" on={st.emergency} set={(v) => setState({ emergency: v })} />
            <Toggle label="Reduced motion" on={st.reduced} set={(v) => setState({ reduced: v })} />
            <Toggle label="Sound effects (S)" on={st.sound} set={(v) => setState({ sound: v })} />
            <button className="pr-btn" onClick={() => setState({ interactions: freshInteractions() })}>
              ↺ RESET ALL INTERACTIONS
            </button>
            <button className="pr-btn" onClick={() => goTo(0)}>
              ⏮ BACK TO START
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Toggle({ label, on, set }: { label: string; on: boolean; set: (v: boolean) => void }) {
  return (
    <label className="pr-toggle">
      <input type="checkbox" checked={on} onChange={(e) => set(e.target.checked)} />
      <span>{label}</span>
    </label>
  );
}

function InteractionControls({ sceneId }: { sceneId: string }) {
  const it = useDeck().interactions;
  if (sceneId === 'challenge') {
    const presets = [3, 5, 7];
    return (
      <div className="pr-ctrl">
        <div className="mono pr-label">AUDIENCE INTERACTION · MAX 2 MINUTES</div>
        <label className="pr-range">
          Gaming hours: <b>{it.alloc.gaming}h</b>
          <input
            type="range"
            min={0}
            max={10}
            step={0.5}
            value={it.alloc.gaming}
            onChange={(e) => setInteractions((i) => ({ alloc: { ...i.alloc, gaming: Number(e.target.value) } }))}
          />
        </label>
        <div className="pr-vote">
          <span>Quick set:</span>
          {presets.map((h) => (
            <button key={h} className="pr-btn" onClick={() => setInteractions((i) => ({ alloc: { ...i.alloc, gaming: h } }))}>
              {h}h
            </button>
          ))}
        </div>
        <p className="mono small">Then use the −30m buttons on the main screen.</p>
      </div>
    );
  }
  if (sceneId === 'notification') {
    const bump = (k: 'votesA' | 'votesB', d: number) => setInteractions((i) => ({ [k]: Math.max(0, i[k] + d) }));
    return (
      <div className="pr-ctrl">
        <div className="mono pr-label">AUDIENCE INTERACTION · SHOW OF HANDS</div>
        {(['votesA', 'votesB'] as const).map((k) => (
          <div className="pr-vote" key={k}>
            <span>{k === 'votesA' ? 'A · Join the game' : 'B · Study first'}</span>
            <button className="pr-btn" onClick={() => bump(k, -1)}>
              −1
            </button>
            <b className="mono">{it[k]}</b>
            <button className="pr-btn" onClick={() => bump(k, 1)}>
              +1
            </button>
            <button className="pr-btn" onClick={() => bump(k, 5)}>
              +5
            </button>
          </div>
        ))}
      </div>
    );
  }
  return null;
}
