import { Cite } from '../components/Art';
import { survey, type SurveyQuestion } from '../data/survey';
import { setInteractions, useDeck } from '../store';
import type { SceneProps } from './types';

/* ───────────── visualisations (values copied from the papers; see docs/research-evidence.md) ───────────── */

function ForestOR() {
  const rows: [string, number, number, number][] = [
    ['Poor sleep quality', 2.02, 1.47, 2.78],
    ['Daytime sleepiness', 1.57, 1.0, 2.46],
    ['Sleep problems', 2.6, 1.94, 3.47],
  ];
  const min = Math.log(0.8);
  const max = Math.log(4);
  const x = (v: number) => ((Math.log(v) - min) / (max - min)) * 100;
  return (
    <div className="forest">
      <div className="forest-plot">
        {[1, 2, 3, 4].map((v) => (
          <span key={v} className="mono forest-tick" style={{ left: `${x(v)}%` }}>
            {v}×
          </span>
        ))}
        <div className="forest-one" style={{ left: `${x(1)}%` }}>
          <span className="mono">NO DIFFERENCE</span>
        </div>
      </div>
      {rows.map(([l, or, lo, hi]) => (
        <div className="forest-row" key={l}>
          <span className="forest-l">{l}</span>
          <div className="forest-track">
            <div className="forest-ci" style={{ left: `${x(lo)}%`, width: `${x(hi) - x(lo)}%` }} />
            <div className="forest-pt" style={{ left: `${x(or)}%` }} />
          </div>
          <span className="mono forest-v">
            OR {or.toFixed(2)} <small>[{lo.toFixed(2)}–{hi.toFixed(2)}]</small>
          </span>
        </div>
      ))}
      <p className="forest-foot mono">Odds for problematic vs non-problematic gamers · log scale · lines = 95% confidence interval</p>
    </div>
  );
}

function EffectLine() {
  const rows: [string, number, number, number, boolean][] = [
    ['Video games (all ages 4–18)', -0.15, -0.22, -0.08, true],
    ['Video games (adolescents)', -0.16, -0.24, -0.09, true],
    ['Television', -0.19, -0.29, -0.09, false],
    ['Overall screen time', -0.29, -0.65, 0.08, false],
  ];
  const lo = -0.7;
  const hi = 0.3;
  const x = (v: number) => ((v - lo) / (hi - lo)) * 100;
  return (
    <div className="forest">
      <div className="forest-plot">
        {[-0.6, -0.4, -0.2, 0, 0.2].map((v) => (
          <span key={v} className="mono forest-tick" style={{ left: `${x(v)}%` }}>
            {v > 0 ? '+' : ''}
            {v}
          </span>
        ))}
        <div className="forest-one" style={{ left: `${x(0)}%` }}>
          <span className="mono">NO LINK</span>
        </div>
      </div>
      {rows.map(([l, es, a, b, game]) => (
        <div className={`forest-row ${game ? '' : 'muted'}`} key={l}>
          <span className="forest-l">{l}</span>
          <div className="forest-track">
            <div className="forest-ci" style={{ left: `${x(a)}%`, width: `${x(b) - x(a)}%` }} />
            <div className="forest-pt" style={{ left: `${x(es)}%` }} />
          </div>
          <span className="mono forest-v">
            ES {es.toFixed(2)} <small>[{a.toFixed(2)}–{b.toFixed(2)}]</small>
          </span>
        </div>
      ))}
      <p className="forest-foot mono">Effect size on academic performance · left of zero = lower performance · overall screen time not significant</p>
    </div>
  );
}

function DotGrid() {
  return (
    <div className="dotgrid-wrap">
      <div className="dotgrid">
        {Array.from({ length: 100 }).map((_, i) => (
          <span key={i} className={`dot ${i >= 97 ? 'hit' : ''}`} />
        ))}
      </div>
      <div className="dotgrid-legend">
        <div className="display big-num">≈3%</div>
        <p>
          Pooled estimate: <b>3.05%</b> (95% CI 2.38–3.91). Only <b>1.96%</b> in studies with stricter sampling.
        </p>
        <p className="mono small">Each dot = 1 in 100 people in the studied samples · rounded</p>
      </div>
    </div>
  );
}

function RTBars() {
  const rows: [string, number][] = [
    ['Non-gamers', 300.1],
    ['Gamers (21+ h/week)', 287.3],
  ];
  return (
    <div className="rt">
      {rows.map(([l, v]) => (
        <div className="rt-row" key={l}>
          <span className="rt-l">{l}</span>
          <div className="rt-track">
            <div className="rt-fill" style={{ width: `${(v / 350) * 100}%` }} />
          </div>
          <span className="mono rt-v">{v} ms</span>
        </div>
      ))}
      <div className="rt-axis mono">
        <span>0 ms</span>
        <span>350 ms</span>
      </div>
      <p className="mono small">Stop-signal reaction time (lower = faster). Axis starts at zero so the gap is shown at its true size.</p>
      <div className="rt-flip">
        <span className="mono label-warn">SAME STUDY</span> Gamers also had <b>higher</b> scores for attention problems, depression and ADHD symptoms.
      </div>
    </div>
  );
}

const FILES = [
  {
    tag: 'SLEEP',
    title: 'Problematic gaming goes with worse sleep',
    meta: 'Meta-analysis · 2021 · 34 studies · 51,901 participants · Frontiers in Psychiatry',
    means: 'Across studies, problematic gamers reported worse sleep quality, more sleep problems, more daytime sleepiness and shorter sleep.',
    limit: 'Almost all studies were cross-sectional and used self-reported sleep. It shows a link, not which one causes the other.',
    cite: 'kristensen',
    Viz: ForestOR,
  },
  {
    tag: 'SCHOOL',
    title: 'Gaming is linked to slightly lower grades in adolescents',
    meta: 'Meta-analysis · 2019 · 58 studies reviewed, 30 pooled · 106,653 participants in the meta-analysis · JAMA Pediatrics',
    means: 'The effect is small, but it points in one direction: more video game time went with slightly lower academic performance in teenagers.',
    limit: 'Ages 4–18, not university students. Cross-sectional data. Home environment and other factors were often not controlled.',
    cite: 'adelantado',
    Viz: EffectLine,
  },
  {
    tag: 'SCALE',
    title: 'Gaming disorder is real, but it is not common',
    meta: 'Meta-analysis · 2021 · 53 studies · 226,247 participants · 17 countries · Aust. & N.Z. Journal of Psychiatry',
    means: 'Most gamers do not have a disorder. That is exactly why my argument is about excessive habits, not about gaming itself.',
    limit: 'Estimates vary a lot depending on the questionnaire used; adolescent samples and lower cut-offs gave higher numbers.',
    cite: 'stevens',
    Viz: DotGrid,
  },
  {
    tag: 'MIXED',
    title: 'Tiny cognitive gains, but also more symptoms',
    meta: 'Cross-sectional · 2022 (corrected 2023) · 2,217 children aged 9–10 · ABCD Study · JAMA Network Open',
    means: 'Heavy gamers were a little faster on a thinking task, which the authors call "very small." Mental-health scores were also higher.',
    limit: 'Children, not young adults. One time point, so it cannot show cause. The article was retracted and replaced to correct errors.',
    cite: 'chaarani',
    Viz: RTBars,
  },
];

export function Reality({ step, isStatic }: SceneProps) {
  const sel = useDeck().interactions.selectedFile;
  const unlocked = Math.min(FILES.length, step + 1);
  const idx = isStatic ? null : sel !== null && sel < unlocked ? sel : unlocked - 1;
  const shown = idx === null ? FILES : [FILES[idx]];

  return (
    <div className={`scene sc-reality ${isStatic ? 'is-static' : ''}`}>
      <div className="reality-bg" />
      <div className="reality-head">
        <div className="mono kicker">APPENDIX A · FULL EVIDENCE</div>
        <h2 className="display h-xl">REALITY CHECK</h2>
      </div>
      {!isStatic && (
        <nav className="file-tabs">
          {FILES.map((f, i) => (
            <button
              key={f.tag}
              className={`file-tab ${i === idx ? 'active' : ''} ${i < unlocked ? 'open' : 'locked'}`}
              disabled={i >= unlocked}
              onClick={() => setInteractions({ selectedFile: i })}
            >
              <span className="mono">FILE 0{i + 1}</span>
              <span className="display">{i < unlocked ? f.tag : 'LOCKED'}</span>
            </button>
          ))}
        </nav>
      )}
      <div className="files">
        {shown.map((f) => (
          <article className="file" key={f.tag}>
            <div className="file-stamp mono">RESEARCH FILE · UNLOCKED · {f.tag}</div>
            <h3 className="file-title">{f.title}</h3>
            <div className="file-meta mono">{f.meta}</div>
            <div className="file-viz">
              <f.Viz />
            </div>
            <div className="file-cols">
              <div>
                <span className="mono label-ok">WHAT IT MEANS</span>
                <p>{f.means}</p>
              </div>
              <div>
                <span className="mono label-warn">LIMITATIONS</span>
                <p>{f.limit}</p>
              </div>
            </div>
            <div className="file-src">
              <Cite id={f.cite} extra="open source ↗" />
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

/* ───────────────────────── SIDE QUEST: WHAT DO STUDENTS THINK? ───────────────────────── */

export function SurveyChart({ q }: { q: SurveyQuestion }) {
  const total = q.options.reduce((s, o) => s + o.count, 0) || 1;
  return (
    <div className="survey-q">
      <div className="survey-qt">{q.text}</div>
      {q.options.map((o) => (
        <div className="survey-row" key={o.label}>
          <span className="survey-l">{o.label}</span>
          <div className="survey-track">
            <div className="survey-fill" style={{ width: `${(o.count / total) * 100}%` }} />
          </div>
          <span className="mono survey-v">
            {o.count} · {Math.round((o.count / total) * 100)}%
          </span>
        </div>
      ))}
    </div>
  );
}

export function Survey(_: SceneProps) {
  const has = survey.responses > 0 && survey.questions.length > 0;
  return (
    <div className="scene sc-survey">
      <div className="reality-bg" />
      <div className="survey-head">
        <div className="mono kicker">APPENDIX D · PRIMARY RESEARCH</div>
        <h2 className="display h-xl">WHAT DO STUDENTS THINK?</h2>
      </div>
      {has ? (
        <div className="survey-grid">
          {survey.questions.slice(0, 4).map((q) => (
            <SurveyChart key={q.id} q={q} />
          ))}
          <p className="mono survey-n">
            n = {survey.responses} · anonymous convenience sample{survey.collectedOn ? ` · collected ${survey.collectedOn}` : ''}
          </p>
        </div>
      ) : (
        <div className="survey-empty">
          <div className="survey-empty-icon display">—</div>
          <p className="display survey-empty-t">Survey results have not yet been collected.</p>
          <p>
            An 8-question anonymous survey is ready (see <span className="mono">docs/survey.md</span>). Results will appear here automatically once
            they are entered in <span className="mono">src/data/survey.ts</span>.
          </p>
        </div>
      )}
      <div className="survey-limit">
        <span className="mono label-warn">LIMITATION</span>
        <p>
          A small classroom survey is a convenience sample: it shows what <b>these</b> students think, not what all young people do. It can start a
          discussion; it cannot prove cause and effect.
        </p>
      </div>
    </div>
  );
}
