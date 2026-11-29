import { Cite, Palm, Skyline, rv } from '../components/Art';
import type { SceneProps } from './types';

const DAY = [
  ['08:00', 'Wake up, breakfast'],
  ['09:00', 'Lectures'],
  ['14:00', 'Lunch'],
  ['15:00', 'Study: essay due Friday'],
  ['18:00', 'Gym / family dinner'],
  ['20:00', 'Free time'],
  ['23:30', 'Sleep'],
];

export function ViceCity({ step }: SceneProps) {
  return (
    <div className="scene sc-vice">
      {/* LEFT: the virtual city */}
      <div className="vice-left">
        <div className="vice-sky" />
        <div className="vice-moon" />
        <div className="vice-city-far">
          <Skyline seed={21} height={420} color="#2B1B47" />
        </div>
        <div className="vice-city">
          <Skyline seed={5} width={980} height={520} color="#0E0A18" windows windowColor="#E87BAE" />
        </div>
        <div className="vice-road" />
        <Palm height={640} color="#07050C" lean={-30} style={{ position: 'absolute', left: 40, bottom: 70 }} />
        <Palm height={520} color="#07050C" lean={35} style={{ position: 'absolute', left: 620, bottom: 90 }} />
        <div className="vice-hud mono">
          <span>MAP · NO EDGES IN SIGHT</span>
          <span>SIDE QUESTS · ALWAYS ONE MORE</span>
          <span>TIME IN GAME · ∞</span>
        </div>
        <div className="vice-line display">
          An <span className="pink">unlimited</span> virtual world.
        </div>
      </div>

      {/* RIGHT: the real day */}
      <div className="vice-right">
        <div className="planner">
          <div className="planner-head">
            <span className="mono">REAL LIFE · TUESDAY</span>
            <span className="display planner-24">24:00</span>
            <span className="mono">HOURS AVAILABLE TODAY. NO EXTENSIONS.</span>
          </div>
          <ul className="planner-list">
            {DAY.map(([t, d]) => (
              <li key={t}>
                <span className="mono">{t}</span>
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="vice-line vice-line-r display">
          A <span className="orange">limited</span> real-life day.
        </div>
      </div>

      <div className="vice-divider" />
      <div className="vice-tag mono">
        <span>MISSION 04</span> ENTER VICE CITY · CASE STUDY: GRAND THEFT AUTO VI
      </div>

      {/* Facts panel */}
      <div className={rv(step, 1, 'vice-facts')}>
        <div className="mono kicker">VERIFIED FACTS · OFFICIAL SOURCES</div>
        <dl>
          <div>
            <dt className="mono">RELEASED</dt>
            <dd>November 19, 2026 · PlayStation 5 and Xbox Series X|S</dd>
          </div>
          <div>
            <dt className="mono">SETTING</dt>
            <dd>Vice City, in the fictional state of Leonida</dd>
          </div>
          <div>
            <dt className="mono">STORY</dt>
            <dd>Two protagonists, Jason and Lucia, in an open-world crime story</dd>
          </div>
          <div>
            <dt className="mono">AGE RATING</dt>
            <dd>ESRB: M (Mature 17+). Includes intense violence, strong language, drugs and alcohol, sexual content, in-game purchases</dd>
          </div>
        </dl>
        <div className="vice-cites">
          <Cite id="rockstarLaunch" /> <Cite id="rockstar" /> <Cite id="esrb" />
        </div>
      </div>

      <div className={rv(step, 2, 'vice-why')}>
        <div className="mono kicker">WHY GAMES LIKE THIS ARE SO ENGAGING</div>
        <ul>
          <li>Huge open worlds that reward exploration</li>
          <li>Detailed environments that feel alive</li>
          <li>Interactive stories where you make the moves</li>
          <li>High entertainment value: that is the point of a great game</li>
        </ul>
        <p>The better the game, the more important the player's self-control becomes.</p>
      </div>

      <div className={rv(step, 3, 'vice-limit')}>
        <span className="mono label-warn">RESEARCH LIMITATION</span>
        <p>
          GTA VI came out on November 19, 2026. When this presentation was prepared (late November 2026), I found <b>no peer-reviewed research on GTA VI specifically</b>. The studies in this
          presentation are about video games in general, so they <b>cannot prove</b> what this particular game does to players. Also, it is rated for
          adults (17+), so it is not age-appropriate for younger teenagers.
        </p>
      </div>
    </div>
  );
}
