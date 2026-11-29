import { Cite, rv } from '../components/Art';
import { ACTIVITY, PLAYERS, totals } from '../data/players';
import type { SceneProps } from './types';

/* ───────────────────────── MISSION 03: THE HIDDEN COST (spectrum) ───────────────────────── */

const STAGES = [
  {
    name: 'Ordinary gaming',
    color: '#8ED8AE',
    text: 'A hobby that fits around life. Fun, social, relaxing.',
  },
  {
    name: 'Excessive gaming',
    color: '#FFAC76',
    text: 'Gaming starts to take time from sleep, study or people. This is the zone my argument is about.',
  },
  {
    name: 'Problematic gaming',
    color: '#E87BAE',
    text: 'A research term: repeated harm and difficulty controlling play, measured with screening questionnaires.',
  },
  {
    name: 'Gaming disorder',
    color: '#F57878',
    text: 'A clinical diagnosis (WHO, ICD-11). Only a health professional can make it.',
  },
];

export function Spectrum({ step }: SceneProps) {
  return (
    <div className="scene sc-spectrum">
      <div className="spectrum-bg" />
      <div className="spectrum-head">
        <div className="mono kicker">MISSION 03</div>
        <h2 className="display h-xxl">THE HIDDEN COST</h2>
        <p className="lead">When does a game stop being just a game?</p>
      </div>
      <div className="spectrum">
        <div className="spectrum-line" />
        {STAGES.map((s, i) => (
          <div key={s.name} className={rv(step, i + 1, 'spectrum-stop')} style={{ left: `${i * 25.5}%` }}>
            <span className="spectrum-dot" style={{ background: s.color, boxShadow: `0 0 30px ${s.color}` }} />
            <span className="mono spectrum-n">0{i + 1}</span>
            <span className="spectrum-name" style={{ color: s.color }}>
              {s.name}
            </span>
            <span className="spectrum-text">{s.text}</span>
          </div>
        ))}
      </div>
      <div className={rv(step, 5, 'spectrum-note')}>
        <span className="mono label-warn">IMPORTANT</span>
        <p>
          <b>Hours alone are not a diagnosis.</b> WHO describes gaming disorder through impaired control, gaming taking priority over other activities,
          and continuing despite negative consequences, with significant impairment, normally for at least 12 months. <Cite id="who" />
        </p>
      </div>
    </div>
  );
}

/* ───────────────────────── ARGUMENT 1: EDUCATION ───────────────────────── */

export function Education({ step }: SceneProps) {
  return (
    <div className="scene sc-edu">
      <div className="edu-bg" />
      <div className="edu-doc">
        <div className="edu-doc-bar mono">
          <span>● ● ●</span>
          <span>ENGL_Argumentative_Essay_FINAL_v2.docx</span>
          <span className="edu-due">DUE TOMORROW 09:00</span>
        </div>
        <div className="edu-doc-page">
          <div className="edu-doc-title">The Impact of Social Media on Communication</div>
          <div className="edu-doc-meta mono">Draft · Last edited 19:02</div>
          <p>
            In today's world, technology has changed the way people communicate. Some people believe this change is positive, while others argue
            that it has created new problems. In this essay, I will argue that
            <span className="edu-cursor" />
          </p>
          <div className="edu-ghost" />
          <div className="edu-ghost short" />
          <div className="edu-ghost" />
        </div>
        <div className="edu-doc-foot mono">
          <span>WORDS 52 / 1,500</span>
          <span className="edu-progress">
            <span style={{ width: '3.5%' }} />
          </span>
          <span>3%</span>
        </div>
        <div className="edu-stickies">
          <div className="sticky s1">19:05 · "Just one match first."</div>
          <div className="sticky s2">21:40 · "OK, one more."</div>
          <div className="sticky s3">00:15 · "I'll wake up early and finish it."</div>
        </div>
        <div className="fiction-label mono">FICTIONAL EXAMPLE</div>
      </div>

      <div className="arg-side">
        <div className="mono kicker">ARGUMENT 01</div>
        <h2 className="display h-xl">EDUCATION</h2>
        <ul className={rv(step, 1, 'arg-list')}>
          <li>
            <b>Displaced study time.</b> An hour spent gaming is an hour not spent studying.
          </li>
          <li>
            <b>Poor time management.</b> "One more match" quietly moves the deadline closer.
          </li>
          <li>
            <b>Less engagement.</b> Tired students participate less in class.
          </li>
        </ul>
        <div className={rv(step, 2, 'evidence-card')}>
          <div className="mono label-ok">EVIDENCE · META-ANALYSIS</div>
          <p>
            Across studies of children and adolescents (ages 4–18), video game playing was linked with <b>slightly lower</b> overall academic
            performance (effect size −0.15). The link appeared in adolescents, not in younger children.
          </p>
          <div className="mini-scale">
            <div className="mini-zero" />
            <div className="mini-ci" style={{ left: `${50 + (-0.22 / 0.5) * 50}%`, width: `${(0.14 / 0.5) * 50}%` }} />
            <div className="mini-pt" style={{ left: `${50 + (-0.15 / 0.5) * 50}%` }} />
            <span className="mono mini-l">−0.5</span>
            <span className="mono mini-m">0</span>
            <span className="mono mini-r">+0.5</span>
          </div>
          <p className="ev-limit">
            Small effect. Cross-sectional studies, so it shows an <b>association, not proof of cause</b>. School-age samples, not university
            students. <Cite id="adelantado" />
          </p>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── ARGUMENT 2: HEALTH ───────────────────────── */

function Clock({ late }: { late: boolean }) {
  // 23:00 → 03:12 the next night
  const hour = late ? 360 + 96 : 330;
  const minute = late ? 1440 + 72 : 0;
  return (
    <svg viewBox="-220 -220 440 440" width={560} height={560} className="night-clock">
      <circle r="205" className="clock-face" />
      {Array.from({ length: 60 }).map((_, i) => (
        <line
          key={i}
          x1="0"
          y1={-190}
          x2="0"
          y2={i % 5 === 0 ? -168 : -180}
          transform={`rotate(${i * 6})`}
          className={i % 5 === 0 ? 'tick-h' : 'tick-m'}
        />
      ))}
      <line x1="0" y1="18" x2="0" y2="-110" className="hand-h" style={{ transform: `rotate(${hour}deg)` }} />
      <line x1="0" y1="24" x2="0" y2="-160" className="hand-m" style={{ transform: `rotate(${minute}deg)` }} />
      <circle r="8" fill="#E87BAE" />
    </svg>
  );
}

export function Health({ step }: SceneProps) {
  const late = step >= 1;
  const a = totals(PLAYERS.A.day).sleep ?? 0;
  const b = totals(PLAYERS.B.day).sleep ?? 0;
  return (
    <div className={`scene sc-health ${late ? 'is-late' : ''}`}>
      <div className="health-bg" />
      <div className="health-clock">
        <Clock late={late} />
        <div className="clock-digital mono">{late ? '03:12' : '23:00'}</div>
        <div className="clock-caption">{late ? '"Wait… how is it already three?"' : '"Just one more match."'}</div>
      </div>

      <div className="arg-side health-side">
        <div className="mono kicker">ARGUMENT 02</div>
        <h2 className="display h-xl">HEALTH</h2>

        <div className={rv(step, 2, 'sleep-compare')}>
          <div className="mono sleep-label">ILLUSTRATIVE SLEEP · FROM MISSION 01</div>
          {[
            ['MAYA · PLAYER A', a],
            ['OMAR · PLAYER B', b],
          ].map(([n, h]) => (
            <div className="sleep-row" key={n as string}>
              <span className="mono">{n}</span>
              <div className="sleep-track">
                <div className="sleep-fill" style={{ width: `${((h as number) / 10) * 100}%`, background: ACTIVITY.sleep.color }} />
                <div className="sleep-ref" style={{ left: '70%' }} />
              </div>
              <span className="mono sleep-v">{h}h</span>
            </div>
          ))}
          <div className="sleep-note mono">
            ┆ 7 h line: adults are advised to sleep 7+ hours a night. <Cite id="watson" />
          </div>
        </div>

        <ul className={rv(step, 3, 'arg-list compact')}>
          <li>
            <b>Sleep disruption.</b> Late sessions push bedtime back.
          </li>
          <li>
            <b>Inactivity.</b> Long sessions mean long periods of sitting. WHO advises all age groups to limit sedentary time. <Cite id="whoPA" />
          </li>
          <li>
            <b>Emotional strain.</b> Problematic gaming is associated with psychological difficulties, although cause and effect are unclear.
          </li>
        </ul>
        <div className={rv(step, 3, 'evidence-card')}>
          <div className="mono label-ok">EVIDENCE · 34 STUDIES · 51,901 PARTICIPANTS</div>
          <p>
            "Across all sleep parameters, problematic gamers consistently reported a more adverse sleep status than non-problematic gamers."
          </p>
          <p className="ev-limit">
            Mostly cross-sectional, self-reported sleep, mainly adolescents in Western Europe. <Cite id="kristensen" />
          </p>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── ARGUMENT 3: DAILY LIFE ───────────────────────── */

const NOTIFS = [
  { app: 'PHONE', from: 'Mom', text: '3 missed calls', time: '21:14' },
  { app: 'GROUP CHAT', from: 'Group Project — ENGL', text: 'Are you joining the call? We need your slides.', time: '22:03' },
  { app: 'MESSAGES', from: 'Sara', text: 'You said you would come to the match today…', time: '22:40' },
  { app: 'LIBRARY', from: 'University Library', text: 'Your book is 6 days overdue.', time: '23:00' },
  { app: 'CALENDAR', from: 'Reminder', text: 'Dentist appointment — tomorrow 08:30', time: '00:00' },
  { app: 'BANK', from: 'Card', text: 'Subscription payment: 1 new purchase', time: '00:41' },
];

export function DailyLife({ step }: SceneProps) {
  return (
    <div className="scene sc-daily">
      <div className="daily-bg" />
      <div className="phone">
        <div className="phone-notch" />
        <div className="phone-time display">01:47</div>
        <div className="phone-date mono">TUESDAY · DO NOT DISTURB: OFF</div>
        <div className="phone-stack">
          {NOTIFS.map((n, i) => (
            <div key={i} className={rv(step, 1, 'notif')} style={{ transitionDelay: `${i * 160}ms` }}>
              <div className="notif-top mono">
                <span>{n.app}</span>
                <span>{n.time}</span>
              </div>
              <div className="notif-from">{n.from}</div>
              <div className="notif-text">{n.text}</div>
            </div>
          ))}
        </div>
        <div className="phone-unread mono">{step >= 1 ? '6 UNREAD' : ''}</div>
      </div>
      <div className="fiction-label mono daily-fic">FICTIONAL EXAMPLE</div>

      <div className="arg-side daily-side">
        <div className="mono kicker">ARGUMENT 03</div>
        <h2 className="display h-xl">DAILY LIFE</h2>
        <ul className={rv(step, 2, 'arg-list')}>
          <li>
            <b>Neglected responsibilities.</b> Small tasks pile up.
          </li>
          <li>
            <b>Fewer offline activities.</b> Sport, hobbies and meetups get skipped.
          </li>
          <li>
            <b>Relationship strain.</b> People feel ignored.
          </li>
          <li>
            <b>Loss of control.</b> Planning to stop, but not stopping.
          </li>
        </ul>
        <div className={rv(step, 3, 'who-box')}>
          <div className="mono label-warn">WHO WARNING SIGNS · ICD-11</div>
          <ol>
            <li>Impaired control over gaming</li>
            <li>Gaming takes priority over other interests and daily activities</li>
            <li>Continuing or increasing gaming despite negative consequences</li>
          </ol>
          <p className="ev-limit">
            WHO says gaming disorder affects "only a small proportion" of gamers, but everyone should be alert to time spent "particularly when it is
            to the exclusion of other daily activities." <Cite id="who" />
          </p>
        </div>
      </div>
    </div>
  );
}
