import { rv } from '../components/Art';
import { setInteractions, useDeck } from '../store';
import type { SceneProps } from './types';

const PATHS = {
  A: {
    title: 'A · Join the game',
    tonight: 'Fun with friends. You feel included.',
    tomorrow: 'Less preparation. Maybe less sleep before the exam.',
    repeated: 'If this becomes the default answer, gaming slowly moves ahead of studying.',
  },
  B: {
    title: 'B · Finish studying first',
    tonight: 'You miss a match. You might feel left out.',
    tomorrow: 'Better prepared. The game is still there after the exam.',
    repeated: 'If this becomes the default answer, gaming becomes a reward, not an escape.',
  },
};

export function Notification({ step, isStatic }: SceneProps) {
  const it = useDeck().interactions;
  const choice = it.notifChoice;
  const total = it.votesA + it.votesB;
  const choose = (c: 'A' | 'B') => setInteractions({ notifChoice: c });

  return (
    <div className="scene sc-notif">
      <div className="notif-room" />
      <div className="notif-head">
        <div className="mono kicker">APPENDIX B · EXTRA INTERACTION</div>
        <h2 className="display h-xl">THE NOTIFICATION EXPERIMENT</h2>
        <p className="lead">It is 21:30. You are studying. Your phone lights up.</p>
      </div>

      <div className="np-phone">
        <div className="np-screen">
          <div className="np-time display">21:30</div>
          <div className={rv(step, 0, 'np-card np-game')}>
            <div className="mono np-app">
              <span className="np-dot" /> GAME · NOW
            </div>
            <div className="np-title">Your friends are online.</div>
            <div className="np-body">Join one more match?</div>
          </div>
          <div className={rv(step, 1, 'np-card np-exam')}>
            <div className="mono np-app">CALENDAR · TOMORROW</div>
            <div className="np-title">You have an exam tomorrow.</div>
            <div className="np-body">09:00 · Main hall</div>
          </div>
        </div>
      </div>

      <div className={rv(step, 2, 'np-choices')}>
        <div className="mono kicker">WHAT WOULD YOU DO? RAISE YOUR HAND.</div>
        {(['A', 'B'] as const).map((c) => (
          <button
            key={c}
            className={`np-choice ${choice === c ? 'picked' : ''}`}
            disabled={isStatic}
            onClick={() => choose(c)}
          >
            <span className="display np-letter">{c}</span>
            <span>{c === 'A' ? 'Join the game' : 'Finish studying first'}</span>
            {total > 0 && (
              <span className="np-votes mono">
                {c === 'A' ? it.votesA : it.votesB} hands · {Math.round(((c === 'A' ? it.votesA : it.votesB) / total) * 100)}%
              </span>
            )}
          </button>
        ))}
        <p className="np-neutral mono">There is no "correct" answer on this screen. Look at what happens next.</p>
      </div>

      <div className={rv(step, 3, 'np-paths')}>
        {(['A', 'B'] as const).map((c) => (
          <div key={c} className={`np-path ${choice === c ? 'picked' : ''}`}>
            <div className="np-path-title">{PATHS[c].title}</div>
            <div className="np-path-row">
              <span className="mono">TONIGHT</span>
              {PATHS[c].tonight}
            </div>
            <div className="np-path-row">
              <span className="mono">TOMORROW</span>
              {PATHS[c].tomorrow}
            </div>
            <div className="np-path-row strong">
              <span className="mono">× 30 NIGHTS</span>
              {PATHS[c].repeated}
            </div>
          </div>
        ))}
      </div>

      <div className={rv(step, 4, 'np-loop')}>
        <div className="loop">
          {['NOTIFICATION', 'CHOICE', 'REWARD', 'REPEAT'].map((w, i) => (
            <span key={w} className="loop-node mono" style={{ ['--i' as string]: i }}>
              {w}
            </span>
          ))}
        </div>
        <p className="display np-moral">One choice is a moment. Repeated choices become a habit.</p>
        <p className="np-small">
          Self-regulation is not about never playing. It is about deciding <b>when</b>, so the notification does not decide for you.
        </p>
      </div>
      <div className="illus-label mono">FICTIONAL SCENARIO · NOT A PSYCHOLOGICAL TEST</div>
    </div>
  );
}
