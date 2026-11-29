import { Apa, Avatar, Cite, Palm, Skyline, Sun, rv } from '../components/Art';
import { REFERENCE_ORDER, SOURCES } from '../data/sources';
import { setInteractions, useDeck } from '../store';
import type { SceneProps } from './types';

/* ───────────────────────── MISSION 10: REAL LIFE SETTINGS ───────────────────────── */

const SETTINGS = [
  { id: 'schedule', name: 'Gaming Schedule', tip: 'Decide when you will play before you start: after your important tasks, not instead of them.' },
  { id: 'study', name: 'Study Priorities', tip: 'Do the hardest task first. Use the game as a reward, not as an escape.' },
  { id: 'sleep', name: 'Sleep Protection', tip: 'Set a "last match" time well before bed. Adults are advised to sleep 7 or more hours a night.', cite: 'watson' },
  { id: 'breaks', name: 'Break Reminders', tip: 'Stand up, stretch and move between sessions. WHO advises all age groups to limit sedentary time.', cite: 'whoPA' },
  { id: 'age', name: 'Age-Appropriate Content', tip: 'Check ESRB or PEGI ratings. GTA VI is rated M (17+) by the ESRB, so it is not for younger siblings.', cite: 'esrb' },
  { id: 'offline', name: 'Offline Activities', tip: 'Keep at least one sport, hobby or weekly meetup that has nothing to do with a screen.' },
  { id: 'notifs', name: 'Notification Management', tip: 'Mute game and chat notifications during study time and at night. You decide when to check.' },
  { id: 'control', name: 'Self-Control Check', tip: 'Ask yourself: Can I stop when I planned to? Is gaming pushing out things I care about?', cite: 'who' },
];

export function Settings({ step, isStatic }: SceneProps) {
  const it = useDeck().interactions;
  const sel = it.selectedSetting ?? 'schedule';
  const active = SETTINGS.find((s) => s.id === sel)!;
  const isOn = (id: string) => isStatic || !!it.settings[id];
  const toggle = (id: string) =>
    setInteractions((i) => ({ settings: { ...i.settings, [id]: !i.settings[id] }, selectedSetting: id }));
  const count = SETTINGS.filter((s) => isOn(s.id)).length;

  return (
    <div className="scene sc-settings">
      <div className="settings-bg" />
      <div className="settings-head">
        <div className="mono kicker">MISSION 08 · TAKE BACK CONTROL</div>
        <h2 className="display h-xl">REAL LIFE SETTINGS</h2>
      </div>

      <div className="settings-menu" role="list">
        {SETTINGS.map((s, i) => (
          <button
            key={s.id}
            className={`setting ${sel === s.id && !isStatic ? 'sel' : ''} ${isOn(s.id) ? 'is-on' : ''}`}
            onClick={() => !isStatic && toggle(s.id)}
            onMouseEnter={() => !isStatic && setInteractions({ selectedSetting: s.id })}
            disabled={isStatic}
          >
            <span className="mono setting-n">{String(i + 1).padStart(2, '0')}</span>
            <span className="setting-name">{s.name}</span>
            <span className={`toggle ${isOn(s.id) ? 'on' : ''}`}>
              <span />
            </span>
            <span className="mono setting-state">{isOn(s.id) ? 'ON' : 'OFF'}</span>
          </button>
        ))}
        <div className="settings-count mono">
          {count} / {SETTINGS.length} SETTINGS ACTIVE
        </div>
      </div>

      {isStatic ? (
        <div className="settings-detail static">
          {SETTINGS.map((s) => (
            <p key={s.id}>
              <b>{s.name}.</b> {s.tip}
            </p>
          ))}
        </div>
      ) : (
        <div className="settings-detail" key={active.id}>
          <div className="mono kicker">SETTING · {isOn(active.id) ? 'ACTIVE' : 'INACTIVE'}</div>
          <h3 className="display">{active.name}</h3>
          <p>{active.tip}</p>
          {active.cite && <Cite id={active.cite} />}
        </div>
      )}

      <div className={rv(step, 1, 'settings-notes')}>
        <div className="settings-note">
          <span className="mono label-info">NO MAGIC NUMBER</span>
          <p>
            Healthy limits depend on age, responsibilities and personal needs. There is <b>no universal, scientifically proven</b> daily gaming limit.
          </p>
        </div>
        <div className="settings-note">
          <span className="mono label-warn">NEED SUPPORT?</span>
          <p>
            If you keep losing control, or gaming is seriously hurting your studies, health or relationships over time, talk to someone: the
            university counselling service, a doctor, or a person you trust.
          </p>
        </div>
      </div>

      <div className={rv(step, 2, 'settings-quote')}>
        <p className="display">
          You do not need to quit the game. <span className="orange">You need to control your relationship with it.</span>
        </p>
      </div>
    </div>
  );
}

/* ───────────────────────── FINAL MISSION: TWO POSSIBLE FUTURES ───────────────────────── */

export function Futures({ step }: SceneProps) {
  return (
    <div className="scene sc-futures">
      <div className="futures-bg" />
      <div className="futures-head">
        <div className="mono kicker">APPENDIX C</div>
        <h2 className="display h-xl">TWO POSSIBLE FUTURES</h2>
        <p className="mono fiction-inline">THE SAME FICTIONAL STUDENTS FROM MISSION 01 · ILLUSTRATIVE, NOT A PREDICTION</p>
      </div>

      <div className="future future-a">
        <div className="future-avatar">
          <Avatar variant="A" size={210} />
        </div>
        <div className="mono">PLAYER A · MAYA · END OF SEMESTER</div>
        <ul>
          <li>Assignments submitted on time</li>
          <li>Rested, healthy routine</li>
          <li>Still gaming: weekends, with friends</li>
        </ul>
        <div className="future-state mono ok">STATUS: IN CONTROL</div>
      </div>

      <div className="future future-b">
        <div className="future-avatar">
          <Avatar variant="B" size={210} />
        </div>
        <div className="mono">PLAYER B · OMAR · END OF SEMESTER</div>
        <div className="future-branches">
          <div className="branch-box">
            <span className="mono label-warn">IF NOTHING CHANGES</span>
            <p>Deadlines pile up. Tired every morning. The game feels less fun, but harder to stop.</p>
          </div>
          <div className={rv(step, 1, 'branch-box respawn')}>
            <span className="mono label-ok">RESPAWN POINT</span>
            <p>He changes his settings, asks for support, and plays on his own terms.</p>
          </div>
        </div>
      </div>

      <div className={rv(step, 1, 'futures-note')}>
        Neither future is guaranteed. Habits, choices, support from others and personal circumstances all shape the outcome.
      </div>

      <div className={rv(step, 2, 'futures-quote')}>
        <p className="display">
          Your character is not defined by what you play, <span className="pink">but by the choices you make.</span>
        </p>
      </div>
    </div>
  );
}

/* ───────────────────────── EPILOGUE: MISSION COMPLETE ───────────────────────── */

export function Epilogue({ step, isStatic }: SceneProps) {
  // 0 recap · 1–3 closing lines · 4 PLAY THE GAME · 5 MISSION COMPLETE
  const phase = isStatic ? 5 : step;
  return (
    <div className="scene sc-epilogue">
      <div className={`epi-dawn ${phase >= 5 ? 'on' : ''}`}>
        <div className="epi-sun">
          <Sun size={520} />
        </div>
        <div className="epi-city">
          <Skyline seed={3} height={300} color="#14121E" />
        </div>
        <Palm height={520} lean={-30} style={{ position: 'absolute', left: 60, bottom: 40 }} />
        <Palm height={600} lean={40} style={{ position: 'absolute', right: 40, bottom: 30 }} />
      </div>
      {phase === 0 && (
        <div className="epi-recap">
          <div className="mono kicker">SAVE FILE · WHAT WE LEARNED</div>
          <p>
            <span className="mono ok">+ BENEFITS</span> Games can sharpen some skills, connect friends and help us relax.
          </p>
          <p>
            <span className="mono warn">− COSTS</span> Excessive gaming can cost sleep, grades and real-life relationships.
          </p>
          <p className="epi-recap-key">
            <span className="mono">= THE DIFFERENCE</span>
            <span>
              Not the game. <b>The balance.</b>
            </span>
          </p>
          <p className="epi-recap-pos mono">I am not against video games. I am against excessive gaming.</p>
        </div>
      )}
      {phase >= 1 && phase < 4 && (
        <div className="epi-lines">
          <p className={rv(phase, 1, 'epi-l')}>The game can wait.</p>
          <p className={rv(phase, 2, 'epi-l accent')}>Your future cannot.</p>
          <p className={rv(phase, 3, 'epi-l small')}>Winning in the game means nothing if you are losing control of your real life.</p>
        </div>
      )}
      {phase === 4 && (
        <div className="epi-big">
          <p className="display">PLAY THE GAME.</p>
          <p className="display pink">DON'T LET IT PLAY YOU.</p>
        </div>
      )}
      {phase >= 5 && (
        <div className="epi-complete">
          <div className="mono kicker">THE GAME OF BALANCE</div>
          <p className="display epi-mc">MISSION COMPLETE</p>
          <p className="epi-thanks">Thank you for playing.</p>
          <p className="mono epi-q">▶ CONTINUE? QUESTIONS & DISCUSSION</p>
        </div>
      )}
    </div>
  );
}

/* ───────────────────────── BONUS: RESEARCH CREDITS ───────────────────────── */

export function Credits(_: SceneProps) {
  return (
    <div className="scene sc-credits">
      <div className="credits-head">
        <div className="mono kicker">APPENDIX E</div>
        <h2 className="display h-lg">RESEARCH CREDITS</h2>
      </div>
      <div className="credits-body">
        <section>
          <h3 className="mono">REFERENCES · APA 7</h3>
          <ol className="refs">
            {REFERENCE_ORDER.map((id) => (
              <li key={id}>
                <Apa text={SOURCES[id].apa} />
                {SOURCES[id].note && <span className="ref-note"> Note: {SOURCES[id].note}</span>}
              </li>
            ))}
          </ol>
        </section>
        <section className="credits-assets">
          <h3 className="mono">VISUALS, FONTS & MEDIA</h3>
          <ul>
            <li>All illustrations, skylines, palm trees, characters, charts and interface elements are original SVG/CSS artwork made for this project.</li>
            <li>No game screenshots, trailers, logos or music are used. This project is not affiliated with or endorsed by Rockstar Games.</li>
            <li>Bebas Neue by Ryoichi Tsunekawa (Dharma Type), SIL Open Font License 1.1.</li>
            <li>Inter by Rasmus Andersson, SIL Open Font License 1.1.</li>
            <li>Space Mono by Colophon Foundry for Google Fonts, SIL Open Font License 1.1.</li>
            <li>Fonts bundled locally via the Fontsource project.</li>
            <li>Optional sound effects are generated live in the browser (Web Audio). No recorded audio is used.</li>
            <li>Students "Maya" and "Omar" and all schedules, documents, notifications and scenarios are fictional.</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
