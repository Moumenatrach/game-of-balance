import type React from 'react';
import { Cite } from '../components/Art';
import { setInteractions, useDeck } from '../store';
import type { SceneProps } from './types';

interface Skill {
  id: string;
  name: string;
  branch: string;
  x: number;
  y: number;
  what: string;
  evidence: React.ReactNode;
  limit: string;
}

const SKILLS: Skill[] = [
  {
    id: 'cog',
    name: 'Perception & Attention',
    branch: 'COGNITIVE SKILLS',
    x: 250,
    y: 150,
    what: 'Fast action games ask players to track many moving things and react quickly.',
    evidence: (
      <>
        A meta-analysis of action video game research found a positive average effect of about <b>half a standard deviation</b> (g = 0.55) in
        cross-sectional studies, and a smaller effect (g = 0.34) in training studies. The clearest gains were in top-down attention and spatial
        cognition. <Cite id="bediou" />
      </>
    ),
    limit: 'Action games only. "Not all games equally impact cognition," and published effects may be about 30% larger than the full literature.',
  },
  {
    id: 'react',
    name: 'Reaction & Working Memory',
    branch: 'COGNITIVE SKILLS',
    x: 560,
    y: 90,
    what: 'Children who gamed a lot did slightly better on two thinking tasks.',
    evidence: (
      <>
        In 2,217 children aged 9–10, those who played 21+ hours a week had slightly faster stop-signal reaction times (287 ms vs 300 ms) and better
        working-memory scores than non-gamers. <Cite id="chaarani" />
      </>
    ),
    limit: 'The authors call the differences "very small." Cross-sectional, so it cannot show cause. The gamers also had higher attention-problem and depression scores.',
  },
  {
    id: 'solve',
    name: 'Problem-Solving & Persistence',
    branch: 'PROBLEM-SOLVING',
    x: 820,
    y: 230,
    what: 'Many games are built around puzzles, planning, failing and trying again.',
    evidence: (
      <>
        A widely cited review in <i>American Psychologist</i> argues that games can offer <b>cognitive and motivational</b> benefits, and calls for a
        "more balanced perspective" on gaming. <Cite id="granic" />
      </>
    ),
    limit: 'A narrative review of a young field: the authors describe "a small but significant body of research."',
  },
  {
    id: 'social',
    name: 'Teamwork & Connection',
    branch: 'SOCIAL SKILLS',
    x: 330,
    y: 430,
    what: 'Online games are often played with friends, in teams, across distance.',
    evidence: (
      <>
        The same review lists <b>social</b> benefits as one of four main domains (cognitive, motivational, emotional, social). <Cite id="granic" />
      </>
    ),
    limit: 'Social benefits depend on the game, the community and how it is played. Evidence is mostly correlational.',
  },
  {
    id: 'fun',
    name: 'Relaxation & Enjoyment',
    branch: 'ENTERTAINMENT',
    x: 700,
    y: 470,
    what: 'For most people, gaming is simply a normal, enjoyable hobby.',
    evidence: (
      <>
        A 6-week study of <b>38,935 players</b> of seven games, using real play-time data from publishers, found "little to no evidence for a causal
        connection between game play and well-being." <Cite id="vuorre" />
      </>
    ),
    limit: 'Adult players (median age 34), only seven games, and six weeks. It says little about very heavy or problematic play.',
  },
];

const ROOT = { x: 520, y: 700 };

export function LevelUp({ step, isStatic }: SceneProps) {
  const sel = useDeck().interactions.selectedSkill;
  const unlocked = isStatic ? SKILLS.length : Math.min(step, SKILLS.length);
  const activeId = sel && SKILLS.findIndex((s) => s.id === sel) < unlocked ? sel : SKILLS[Math.max(0, unlocked - 1)].id;
  const active = SKILLS.find((s) => s.id === activeId)!;
  const showLimits = step >= 6 || isStatic;

  return (
    <div className="scene sc-level">
      <div className="level-bg" />
      <div className="level-head">
        <div className="mono kicker">MISSION 02</div>
        <h2 className="display h-xl">LEVEL UP</h2>
        <p className="lead">First, the honest part: games can be good for us.</p>
      </div>

      <svg className="tree" viewBox="0 0 1000 760" width={1000} height={760}>
        <defs>
          <linearGradient id="branchG" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#FFAC76" />
            <stop offset="1" stopColor="#E87BAE" />
          </linearGradient>
        </defs>
        {SKILLS.map((s, i) => {
          const on = i < unlocked;
          const mx = (ROOT.x + s.x) / 2;
          return (
            <path
              key={s.id}
              d={`M ${ROOT.x} ${ROOT.y} C ${ROOT.x} ${ROOT.y - 160}, ${mx} ${s.y + 140}, ${s.x} ${s.y + 44}`}
              className={`branch ${on ? 'on' : ''}`}
              stroke={on ? 'url(#branchG)' : '#3A3550'}
            />
          );
        })}
        <g transform={`translate(${ROOT.x} ${ROOT.y})`}>
          <circle r="46" className="root-node" />
          <text y="8" textAnchor="middle" className="tree-root-txt">
            PLAYER
          </text>
        </g>
        {SKILLS.map((s, i) => {
          const on = i < unlocked;
          const isActive = s.id === activeId && on;
          return (
            <g
              key={s.id}
              transform={`translate(${s.x} ${s.y})`}
              className={`skill ${on ? 'on' : ''} ${isActive ? 'active' : ''}`}
              onClick={() => on && !isStatic && setInteractions({ selectedSkill: s.id })}
              role="button"
              aria-label={s.name}
            >
              <polygon points="0,-48 42,-24 42,24 0,48 -42,24 -42,-24" />
              <text y="9" textAnchor="middle" className="skill-ico">
                {on ? String(i + 1).padStart(2, '0') : '?'}
              </text>
              <text y="80" textAnchor="middle" className="skill-label">
                {on ? s.name.toUpperCase() : 'LOCKED'}
              </text>
              <text y="104" textAnchor="middle" className="skill-branch">
                {s.branch}
              </text>
            </g>
          );
        })}
      </svg>

      <div className={`skill-panel ${unlocked > 0 ? 'on' : ''}`} key={active.id}>
        <div className="mono kicker">SKILL UNLOCKED · {active.branch}</div>
        <h3 className="skill-title">{active.name}</h3>
        <p className="skill-what">{active.what}</p>
        <div className="skill-evidence">
          <span className="mono label-ok">EVIDENCE</span>
          <p>{active.evidence}</p>
        </div>
        <div className="skill-limit">
          <span className="mono label-warn">LIMITATION</span>
          <p>{active.limit}</p>
        </div>
      </div>

      <div className={`level-fine ${showLimits ? 'on' : ''}`}>
        <span className="mono">THE FINE PRINT</span>
        <p>
          These benefits are real but <b>specific</b>: they depend on the type of game, and most studies show associations or small effects. Gaming
          does not automatically make anyone smarter.
        </p>
      </div>
      {!isStatic && unlocked > 1 && <div className="hint mono">Click any unlocked skill to review it</div>}
    </div>
  );
}
