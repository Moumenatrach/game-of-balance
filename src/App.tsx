import { useEffect, useState } from 'react';
import { MAIN_TOTAL, SCENES } from './scenes';
import { goTo, next, prev } from './deck';
import { announce, getState, setState, useDeck } from './store';
import { SceneView, Stage } from './components/Stage';
import { Presenter } from './components/Presenter';
import { blip } from './sound';

const params = new URLSearchParams(window.location.search);
const hash = window.location.hash.replace('#', '');
export const VIEW = params.get('view') ?? (hash === 'presenter' || hash === 'audience' || hash === 'print' ? hash : 'main');
const MODE_PRINT = params.get('mode') === 'print' || hash === 'print';

// Deep link for screenshots and rehearsal: ?scene=5&step=2&static=1
if (params.has('scene')) {
  setState({ scene: Number(params.get('scene')) || 0, step: Number(params.get('step')) || 0, emergency: params.get('static') === '1' }, false);
}

function useKeyboard(togglePresenter: () => void) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      const tag = t?.tagName;
      const isField = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
      const isRange = tag === 'INPUT' && (t as HTMLInputElement).type === 'range';
      const isButton = tag === 'BUTTON';
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      // Escape: leave a control, close overlays, exit fullscreen.
      if (e.key === 'Escape') {
        if (isField || isButton) (t as HTMLElement).blur();
        if (getState().overview) setState({ overview: false });
        return;
      }
      // Never steal keys from text fields; let sliders keep their arrows.
      if (isField && !isRange) return;
      if (isRange && (e.key.startsWith('Arrow') || e.key === 'Home' || e.key === 'End')) return;

      switch (e.key) {
        case 'ArrowRight':
        case 'PageDown':
          e.preventDefault();
          next();
          blip(1);
          break;
        case ' ':
          if (isButton) return; // Space on a focused button activates it, never navigates.
          e.preventDefault();
          next();
          blip(1);
          break;
        case 'ArrowLeft':
        case 'PageUp':
          e.preventDefault();
          prev();
          blip(-1);
          break;
        case 'Home':
          goTo(0);
          break;
        case 'f':
        case 'F':
          if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => undefined);
          else document.exitFullscreen?.();
          break;
        case 'p':
        case 'P':
          togglePresenter();
          break;
        case 'm':
        case 'M':
          setState((s) => ({ overview: !s.overview }));
          break;
        case 'e':
        case 'E':
          setState((s) => ({ emergency: !s.emergency }));
          break;
        case 's':
        case 'S':
          setState((s) => ({ sound: !s.sound }));
          break;
        case '?':
        case 'h':
        case 'H':
          window.dispatchEvent(new CustomEvent('gob-help'));
          break;
      }
    };
    window.addEventListener('keydown', onKey);
    // After a mouse click on a button, drop focus so Space/→ keep navigating.
    const onPointerUp = (e: PointerEvent) => {
      const b = (e.target as HTMLElement)?.closest?.('button');
      if (b && e.pointerType === 'mouse') setTimeout(() => b.blur(), 0);
    };
    window.addEventListener('pointerup', onPointerUp);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerup', onPointerUp);
    };
  }, [togglePresenter]);
}

function Overview() {
  const st = useDeck();
  if (!st.overview) return null;
  const mmss = (sec: number) => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
  let clock = 0;
  const item = (i: number) => {
    const s = SCENES[i];
    const startAt = clock;
    if (!s.appendix) clock += s.duration;
    return (
      <button key={s.id} className={`ov-item ${i === st.scene ? 'now' : ''} ${s.appendix ? 'opt' : ''}`} onClick={() => goTo(i)}>
        <span className="mono ov-code">{s.code}</span>
        <span className="ov-title">{s.title}</span>
        <span className="mono ov-meta">{s.appendix ? 'OUTSIDE MAIN FLOW' : `${mmss(s.duration)} · starts ${mmss(startAt)}`}</span>
      </button>
    );
  };
  const main = SCENES.map((s, i) => (s.appendix ? -1 : i)).filter((i) => i >= 0);
  const appx = SCENES.map((s, i) => (s.appendix ? i : -1)).filter((i) => i >= 0);
  return (
    <div className="overview" role="dialog" aria-label="Mission overview">
      <div className="overview-head">
        <span className="display">MISSION SELECT</span>
        <span className="mono">CLICK A SCENE · ESC TO CLOSE</span>
      </div>
      <div className="ov-section mono">MAIN FLOW · {main.length} SCENES · {mmss(MAIN_TOTAL)}</div>
      <div className="overview-grid">{main.map(item)}</div>
      <div className="ov-section mono">APPENDIX · EXTRA EVIDENCE & INTERACTIONS · NOT IN THE 15-MINUTE FLOW</div>
      <div className="overview-grid">{appx.map(item)}</div>
    </div>
  );
}

function Help() {
  const [show, setShow] = useState(VIEW === 'main');
  useEffect(() => {
    const t = setTimeout(() => setShow(false), 6000);
    const on = () => setShow((v) => !v);
    window.addEventListener('gob-help', on);
    return () => {
      clearTimeout(t);
      window.removeEventListener('gob-help', on);
    };
  }, []);
  if (!show) return null;
  return (
    <div className="help mono" onClick={() => setShow(false)}>
      → / SPACE next · ← back · F fullscreen · P presenter · M missions · E emergency · S sound · ESC close · H help
    </div>
  );
}

function PrintView() {
  return (
    <div className="print-root">
      {SCENES.map((s, i) => (
        <section className="print-page" key={s.id}>
          <div className="stage print-stage">
            <SceneView scene={i} step={s.steps - 1} isStatic showHud={false} />
          </div>
        </section>
      ))}
    </div>
  );
}

export default function App() {
  const st = useDeck();
  const [presenter, setPresenter] = useState(VIEW === 'presenter');
  useKeyboard(() => {
    if (VIEW !== 'audience') setPresenter((p) => !p);
  });

  useEffect(() => {
    announce();
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('reduced', st.reduced || st.emergency);
    document.documentElement.classList.toggle('emergency', st.emergency);
  }, [st.reduced, st.emergency]);

  if (MODE_PRINT) return <PrintView />;

  return (
    <>
      {presenter ? (
        <Presenter onClose={() => setPresenter(false)} />
      ) : (
        <Stage className="main-stage">
          <SceneView scene={st.scene} step={st.step} isStatic={st.emergency} showHud />
        </Stage>
      )}
      <Overview />
      {VIEW !== 'audience' && <Help />}
      {st.emergency && !presenter && <div className="emergency-badge mono">EMERGENCY MODE · STATIC</div>}
    </>
  );
}
