import { getState, setState } from './store';
import { SCENES } from './scenes';

/** Scenes in the same group as `scene`: the main flow, or the appendix. */
export function groupIndexes(scene: number) {
  const appendix = !!SCENES[scene]?.appendix;
  return SCENES.map((s, i) => ({ s, i }))
    .filter(({ s }) => !!s.appendix === appendix)
    .map(({ i }) => i);
}

export const mainIndexes = () => groupIndexes(0);

function neighbour(dir: 1 | -1) {
  const st = getState();
  const list = groupIndexes(st.scene);
  return list[list.indexOf(st.scene) + dir];
}

export function next() {
  const st = getState();
  if (st.overview) return;
  if (st.timerStart === null) setState({ timerStart: Date.now() });
  if (!st.emergency && st.step < SCENES[st.scene].steps - 1) {
    setState({ step: st.step + 1 });
    return;
  }
  const t = neighbour(1);
  if (t !== undefined) setState({ scene: t, step: 0 });
}

export function prev() {
  const st = getState();
  if (st.overview) return;
  if (!st.emergency && st.step > 0) {
    setState({ step: st.step - 1 });
    return;
  }
  const t = neighbour(-1);
  if (t !== undefined) setState({ scene: t, step: st.emergency ? 0 : SCENES[t].steps - 1 });
}

export function goTo(scene: number, step = 0) {
  setState({ scene: Math.max(0, Math.min(SCENES.length - 1, scene)), step, overview: false });
}
