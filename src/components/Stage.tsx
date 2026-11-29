import { useEffect, useRef, useState, type ReactNode } from 'react';
import { SCENES } from '../scenes';
import { groupIndexes } from '../deck';

export const W = 1920;
export const H = 1080;

/** Scales a fixed 1920×1080 canvas to fit its container (letterboxed, never overflowing). */
export function Stage({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const r = el.getBoundingClientRect();
      setScale(Math.min(r.width / W, r.height / H));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener('resize', update);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', update);
    };
  }, []);
  return (
    <div className={`stage-wrap ${className}`} ref={ref}>
      <div className="stage" style={{ width: W, height: H, transform: `translate(-50%, -50%) scale(${scale})` }}>
        {children}
      </div>
    </div>
  );
}

export function SceneView({ scene, step, isStatic, showHud }: { scene: number; step: number; isStatic: boolean; showHud: boolean }) {
  const def = SCENES[scene];
  const C = def.Component;
  const s = isStatic ? def.steps - 1 : step;
  return (
    <div className={`scene-host mood-${def.mood}`} data-scene={def.id}>
      <div className="scene-anim" key={def.id}>
        <C step={s} isStatic={isStatic} />
      </div>
      <div className="grain" aria-hidden="true" />
      {showHud && def.hud !== false && <Hud scene={scene} step={s} />}
    </div>
  );
}

function Hud({ scene, step }: { scene: number; step: number }) {
  const def = SCENES[scene];
  const list = groupIndexes(scene);
  const pos = list.indexOf(scene);
  return (
    <div className="hud" aria-hidden="true">
      <div className="hud-brand mono">
        <span className="hud-diamond">◆</span> {def.appendix ? `APPENDIX · ${def.title.toUpperCase()}` : 'THE GAME OF BALANCE'}
      </div>
      <div className="hud-steps">
        {def.steps > 1 &&
          Array.from({ length: def.steps }).map((_, i) => <span key={i} className={i <= step ? 'on' : ''} />)}
      </div>
      <div className="hud-progress">
        {list.map((i, k) => (
          <span key={i} className={k < pos ? 'done' : k === pos ? 'now' : ''} />
        ))}
      </div>
    </div>
  );
}
