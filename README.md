# The Game of Balance

**Are you controlling the game, or is the game controlling you?**

An interactive argumentative presentation (strict 15 minutes, 14 main scenes in the original designs + appendix) about the effects of modern video games on young people, with GTA VI as a case study. Position: *against excessive gaming, not against video games.*

---

## Quick start (no installation)

Open **`dist-single/index.html`** in Chrome or Edge. Everything (code, fonts, artwork) is inside this one file and works offline.

Then press **F** for fullscreen and **→** to begin.

## Running from source

Requires Node.js 18+.

```bash
npm install
npm run dev            # development server (http://localhost:5173)
npm run build          # type-check + production build in dist/
npm run build:single   # one self-contained HTML file in dist-single/
npm run preview        # serve dist/ locally (best for two-window presenter mode)
npm run pdf            # static PDF, one page per scene -> The-Game-of-Balance.pdf (needs Edge or Chrome)
npm run shots          # screenshots of every scene at 1920x1080 and 1280x720 -> screenshots/
npm run test:ui        # automated click/keyboard test of every interaction (needs Edge or Chrome)
```

## Keyboard controls

| Key | Action |
|---|---|
| → / Space / Page Down | Next step |
| ← / Page Up | Previous step |
| F | Fullscreen on/off |
| P | Presenter console on/off |
| M | Mission overview: main flow + appendix (jump to any scene) |
| E | Emergency mode (static, no animation, no interaction) |
| S | Sound effects on/off (off by default) |
| Esc | Close overlay / leave a slider or button / exit fullscreen |
| H | Show the key help bar |

Interactive controls never trigger navigation: Space on a focused button presses the button, arrows on the slider move the slider. Press **Esc** to leave a control, then → continues. Clicking the background does nothing (no accidental advances). Most clickers send Page Down / Page Up, which always navigate.

## Structure: 15-minute main flow + appendix

| # | Scene | Section | Recommended |
|---|---|---|---|
| 1 | Press Start | Hook | 0:15 |
| 2 | The Most Valuable Resource | Hook | 0:45 |
| 3 | Choose Your Player + Thesis | Introduction | 1:00 |
| 4 | Level Up | Positive effects | 2:00 |
| 5 | The Hidden Cost (definitions) | Negative effects | 0:30 |
| 6 | Education | Negative effects | 0:50 |
| 7 | Health | Negative effects | 0:50 |
| 8 | Daily Life | Negative effects | 0:50 |
| 9 | Enter Vice City | GTA VI case study | 2:00 |
| 10 | The 24-Hour Challenge | Interaction (max 2:00) | 2:00 |
| 11 | The Other Side | Counterargument | 0:40 |
| 12 | The Boss Battle | Rebuttal | 1:20 |
| 13 | Real Life Settings | Solutions | 1:00 |
| 14 | Mission Complete | Conclusion | 1:00 |
| | **Total** | | **15:00** |

**Appendix** (never reached with → from the main flow; open with **M**): A · Reality Check research files · B · Notification Experiment · C · Two Possible Futures · D · Student survey · E · Research Credits. Arrow keys inside the appendix stay inside the appendix.

## Presenter mode

Press **P**. The console shows:
- **Timers:** elapsed, remaining until 15:00, time in this scene vs. its recommended time, and **PACE** (ahead / on time / behind plan). A bar under the header fills up for the current scene and turns orange in the last 15 s, red when over.
- **Agenda:** all 14 scenes with their planned start time, recommended duration and actual time spent (red if over). Click a row to jump.
- The live current scene, the next scene, speaker notes (current step highlighted), sources, and audience controls (gaming slider with 3h/5h/7h quick-set, show-of-hands counters for the appendix experiment).
- Toggles: emergency mode, reduced motion, sound, reset interactions, restart timer.

The timer starts on the first →.

**Two screens (laptop + projector):** press **P**, then **Open audience window**, drag it to the projector and press **F** there. Scene, step and all interactions stay in sync. The automated test confirmed sync both over `http://localhost` and when opened directly from `file://` in Edge.

## Emergency mode

**E**: every scene appears complete and static, animations and interactions are off, and → moves one scene at a time. the 24-hour challenge shows a labelled example choice. **Reduced motion** follows the operating-system setting and can be toggled in the console.

## Deep links (rehearsal)

`index.html?scene=9&step=1` opens a specific scene/step. Add `&static=1` for emergency mode. `?mode=print` shows the static all-scenes layout used for the PDF.

## Project structure

```
src/
  App.tsx              modes (main, audience, presenter, print), keyboard, overview
  store.ts             shared state + window sync
  deck.ts              navigation (steps, scenes, short route)
  scenes/              one component per mission + index.tsx (order, timing, notes, sources)
  components/          Stage (16:9 scaling), Presenter console, original SVG artwork
  data/sources.ts      all references (APA 7) and links
  data/players.ts      fictional schedules for Maya and Omar
  data/survey.ts       real survey results go here (empty = placeholder)
  styles.css           design system and scene layouts
docs/                  research table, APA list, scripts, survey, Q&A, attribution
scripts/               PDF export and screenshot tools (headless Edge/Chrome)
```

## Deliverables

| # | Deliverable | Location |
|---|---|---|
| 1 | Interactive presentation | `dist-single/index.html` (offline), `dist/` |
| 2 | Source code | `src/`, config files |
| 3 | Research evidence document | `docs/research-evidence.md` |
| 4 | APA 7 references | `docs/references-apa7.md` (also on the Research Credits screen) |
| 5 | Full speaker script (15 min, ≈1,400 spoken words) | `docs/speaker-script.md` |
| 6 | Backup script (≈10 min) | `docs/backup-script.md` |
| 7 | Presenter mode | Press **P** |
| 8 | Static PDF version | `The-Game-of-Balance.pdf` (19 pages: 14 main + 5 appendix, 1920×1080) |
| 9 | Anonymous survey | `docs/survey.md` |
| 10 | Professor Q&A preparation | `docs/qa-prep.md` |
| 11 | Asset attribution | `docs/asset-attribution.md` |
| 12 | This README | `README.md` |

## Before you present: checklist

- [ ] Open the file on the classroom computer once and press F (check the projector shows 16:9 without cropping).
- [ ] Rehearse the 24-hour challenge: drag to 5 h, then use −30m until 00:00.
- [ ] Rehearse once with the presenter console and watch the PACE indicator.
- [ ] If you collected survey data, enter it in `src/data/survey.ts` and rebuild (it appears in Appendix E).
- [ ] Re-check GTA VI facts on the official sites if presenting much later (ratings, platforms).
- [ ] Keep the PDF on a USB stick as a fallback.
