import { Cite, rv } from '../components/Art';
import type { SceneProps } from './types';

/* ───────────────────────── MISSION 08: THE OTHER SIDE ───────────────────────── */

const EXHIBITS = [
  {
    n: 'A',
    title: 'Real cognitive gains',
    text: 'Action games show moderate links with attention and spatial skills, including in training studies (g = 0.34).',
    cite: 'bediou',
  },
  {
    n: 'B',
    title: 'Play time is not the enemy',
    text: '38,935 players, real telemetry, six weeks: "little to no evidence" that play time affects well-being.',
    cite: 'vuorre',
  },
  {
    n: 'C',
    title: 'Benefits beyond the brain',
    text: 'A major review describes cognitive, motivational, emotional and social benefits of games.',
    cite: 'granic',
  },
  {
    n: 'D',
    title: 'Disorder is rare',
    text: 'About 3% in pooled studies. WHO: gaming disorder affects "only a small proportion" of gamers.',
    cite: 'stevens',
  },
];

export function OtherSide({ step }: SceneProps) {
  return (
    <div className="scene sc-other">
      <div className="court-bg" />
      <div className="court-light" />
      <div className="court-head">
        <div className="mono kicker">MISSION 06 · THE OTHER SIDE</div>
        <h2 className="display h-lg">THE DEFENSE PRESENTS ITS CASE</h2>
      </div>
      <blockquote className="court-quote">
        "Video games are a legitimate form of entertainment that can improve cognitive skills, support social interaction, and help young people
        relax. Gaming should not be treated as a problem simply because it is popular."
      </blockquote>
      <div className="exhibits">
        {EXHIBITS.map((e, i) => (
          <div key={e.n} className={rv(step, i + 1, 'exhibit')}>
            <div className="exhibit-tag mono">EXHIBIT {e.n}</div>
            <div className="exhibit-title">{e.title}</div>
            <p>{e.text}</p>
            <Cite id={e.cite} />
          </div>
        ))}
      </div>
      <div className={rv(step, 5, 'court-verdict')}>
        <span className="display">This is a strong argument.</span>
        <span>And much of it is true. So the real question is not "good or bad?" It is "how much, and at what cost?"</span>
      </div>
    </div>
  );
}

/* ───────────────────────── MISSION 09: THE BOSS BATTLE ───────────────────────── */

const ROUNDS = [
  {
    claim: 'Gaming improves cognitive skills.',
    response:
      'Some games may support certain cognitive skills, but those benefits do not remove the risks of gaming that interferes with sleep, education, or responsibilities.',
    logic: 'The gains are specific to some games and often small. The sleep and school links come from different studies and still apply.',
    cites: ['bediou', 'chaarani', 'kristensen'],
  },
  {
    claim: 'Gaming helps people relax.',
    response:
      'Gaming can be a healthy form of relaxation, but it becomes problematic when it consistently replaces essential responsibilities or when a person struggles to control it.',
    logic: 'WHO focuses on control and priority, not on gaming itself. Relaxing at 22:00 and playing until 03:00 are different things.',
    cites: ['who', 'vuorre'],
  },
  {
    claim: 'Gaming is a social activity.',
    response:
      'Online friendships can be valuable. However, keeping balance between gaming, education, personal health, and other relationships remains important.',
    logic: 'A social benefit inside the game does not cancel missed calls, classes and commitments outside it.',
    cites: ['granic', 'adelantado'],
  },
];

export function Boss({ step }: SceneProps) {
  // steps: 0 intro, 1-6 claim/response pairs, 7 conclusion
  const round = Math.min(2, Math.max(0, Math.floor((step - 1) / 2)));
  const showResp = step >= 2 + round * 2;
  const balance = Math.min(3, Math.floor(step / 2)); // number of responses delivered
  const needle = -38 + balance * (38 / 3);
  const r = ROUNDS[round];
  const done = step >= 7;

  return (
    <div className={`scene sc-boss ${done ? 'is-done' : ''}`}>
      <div className="boss-bg" />
      <div className="boss-top">
        <div className="mono kicker">MISSION 07 · REBUTTAL</div>
        <h2 className="display h-lg">THE BOSS BATTLE</h2>
        <div className="boss-name mono">BOSS · "THE BENEFITS JUSTIFY UNLIMITED GAMING"</div>
      </div>

      <div className="meter">
        <svg viewBox="-200 -185 400 200" width={420} height={210}>
          <path d="M -170 0 A 170 170 0 0 1 170 0" className="meter-arc" />
          <path d="M -170 0 A 170 170 0 0 1 -60 -159" className="meter-zone-l" />
          <path d="M 60 -159 A 170 170 0 0 1 170 0" className="meter-zone-r" />
          <g style={{ transform: `rotate(${needle}deg)` }} className="meter-needle">
            <line x1="0" y1="0" x2="0" y2="-150" />
          </g>
          <circle r="10" className="meter-hub" />
        </svg>
        <div className="meter-labels mono">
          <span>ONE-SIDED</span>
          <span>BALANCED VIEW</span>
          <span>ONE-SIDED</span>
        </div>
      </div>

      {!done && step >= 1 && (
        <div className="arena" key={round}>
          <div className="mono round-tag">
            ROUND {round + 1} / 3
          </div>
          <div className="arena-claim">
            <span className="mono label-pink">THEY SAY</span>
            <p className="display">"{r.claim}"</p>
          </div>
          <div className={`arena-resp ${showResp ? 'on' : ''}`}>
            <span className="mono label-ok">MY RESPONSE</span>
            <p>{r.response}</p>
            <p className="arena-logic">{r.logic}</p>
            <div className="arena-cites">
              {r.cites.map((c) => (
                <Cite key={c} id={c} />
              ))}
            </div>
          </div>
        </div>
      )}

      {step === 0 && (
        <div className="boss-intro">
          <p className="display">Three strong claims.</p>
          <p className="display dim">Three fair responses.</p>
        </div>
      )}

      {done && (
        <div className="boss-final">
          <span className="mono kicker">CONCLUSION</span>
          <p className="display">
            The benefits of gaming are <span className="pink">not</span> an argument for <span className="orange">unlimited</span> gaming.
          </p>
        </div>
      )}
    </div>
  );
}

/** Static (PDF / emergency) version of the boss battle: all rounds visible. */
export function BossStatic() {
  return (
    <div className="scene sc-boss is-static">
      <div className="boss-bg" />
      <div className="boss-top">
        <div className="mono kicker">MISSION 07 · REBUTTAL</div>
        <h2 className="display h-lg">THE BOSS BATTLE</h2>
      </div>
      <div className="boss-table">
        {ROUNDS.map((r, i) => (
          <div className="boss-trow" key={i}>
            <div className="arena-claim">
              <span className="mono label-pink">ROUND {i + 1} · THEY SAY</span>
              <p className="display">"{r.claim}"</p>
            </div>
            <div className="arena-resp on">
              <span className="mono label-ok">MY RESPONSE</span>
              <p>{r.response}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="display boss-static-final">
        The benefits of gaming are <span className="pink">not</span> an argument for <span className="orange">unlimited</span> gaming.
      </p>
    </div>
  );
}
