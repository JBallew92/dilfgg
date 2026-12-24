import { useState } from 'react';
import { Link } from 'react-router-dom';
import PlayerCard from '../components/PlayerCard';
import CardCarousel from '../components/CardCarousel';
import { org, topOfTable, currentSeason } from '../league';
import { APP_STORE_URL, ANDROID_TESTERS_URL, NEW_TAB } from '../links';

const IMG = process.env.PUBLIC_URL + '/images';

const APP_SHOTS = [
  ['mid-game', 'A Chickenfoot game in progress with tiles on the board'],
  ['main-menu', 'Chickenfoot app main menu'],
  ['tutorial', 'Henrietta the chicken explaining the rules in the tutorial'],
  ['gameplay', 'A Chickenfoot game looking for the double 7'],
  ['round-start', 'Round 1 of 10 starting with four players'],
  ['profile', 'Player profile with stats and podium finishes'],
  ['choose-character', 'Choose your character screen with 15 farm pals'],
];

function CurrentStandings() {
  return (
    <section id="players" className="wrap section">
      <div className="section-head">
        <div>
          <p className="eyebrow">{currentSeason} season</p>
          <h2 className="section-title">Current Standings</h2>
        </div>
        <Link to="/Standings">Full standings →</Link>
      </div>
      <CardCarousel cards={topOfTable} label={(p, i) => `#${i + 1}`} itemName="players" />
      {/* On phones the link sits under the card instead of beside the heading. */}
      <p className="full-link-below"><Link to="/Standings">Full standings →</Link></p>
    </section>
  );
}

function AppShots() {
  const [i, setI] = useState(0);
  const n = APP_SHOTS.length;
  const [file, alt] = APP_SHOTS[i];
  return (
    <div className="app-shots">
      <div className="phone-frame">
        <img src={`${IMG}/app/${file}.webp`} alt={alt} width="904" height="430" />
      </div>
      <div className="shot-controls">
        <button type="button" className="round-btn small" aria-label="Previous screenshot"
          onClick={() => setI((i - 1 + n) % n)}>‹</button>
        <div className="dots">
          {APP_SHOTS.map(([f], j) => (
            <button key={f} type="button" className={'dot' + (j === i ? ' active' : '')}
              aria-label={`Screenshot ${j + 1}`} aria-current={j === i}
              onClick={() => setI(j)} />
          ))}
        </div>
        <button type="button" className="round-btn small" aria-label="Next screenshot"
          onClick={() => setI((i + 1) % n)}>›</button>
      </div>
    </div>
  );
}

export default function Home() {
  const leader = topOfTable[0];
  return (
    <>
      <section className="wrap hero">
        <div className="hero-copy">
          <p className="eyebrow">Dominoes International League Federation · Est. 2022</p>
          <h1>13 ROUNDS.<br />One Belt.</h1>
          <p className="hero-text">
            A family Chickenfoot league from outside Portland, Oregon. Every game is scored,
            every stat is tracked, and the lowest score takes the belt.
          </p>
          <div className="hero-actions">
            <Link className="btn-gold" to="/Standings">See the {currentSeason} standings</Link>
          </div>
        </div>
        {leader && (
          <div className="hero-card">
            <p className="card-label">{currentSeason} belt leader</p>
            <div className="card-scale"><PlayerCard player={leader} /></div>
          </div>
        )}
      </section>

      <section aria-label="League totals" className="band">
        <div className="wrap totals">
          <div><div className="total-value">{org['Games Played']}</div><div className="total-label">Games Played</div></div>
          <div><div className="total-value">{org['Total Players']}</div><div className="total-label">Players</div></div>
          <div><div className="total-value">{org['Nations']}</div><div className="total-label">Nations</div></div>
          <div><div className="total-value">{org['Winners']}</div><div className="total-label">Belt Winners</div></div>
          <div className="neon">
            <div className="total-value">{org['Total Score'].toLocaleString()}</div>
            <div className="total-label">Lifetime Score</div>
          </div>
        </div>
      </section>

      <CurrentStandings />

      <section id="history" className="band">
        <div className="wrap section split">
          <div className="copy">
            <p className="eyebrow">Our story</p>
            <h2 className="section-title">Founded at the<br className="on-phone" /> Kitchen Table</h2>
            <p className="lead">
              DILF was founded in 2022 outside of Portland, Oregon. Our highly competitive family
              decided playing dominoes simply wasn't enough, so we started tracking the stats.
            </p>
            <p className="lead" style={{ marginBottom: 24 }}>
              Today the league spans {org['Nations']} nations and an East Coast chapter, and{' '}
              {org['Winners']} players have won the belt after 13 hard-fought rounds.
            </p>
            <Link className="text-link" to="/History">Read the full history and past champions →</Link>
          </div>
          <img className="belt-img" src={`${IMG}/assets/belt.webp`} alt="The DILF championship belt" loading="lazy" />
        </div>
      </section>

      <section id="app" className="wrap section split">
        <AppShots />
        <div className="copy">
          <p className="eyebrow">New</p>
          <h2 className="section-title app-title">
            Chickenfoot<span className="on-desktop">,</span><span className="on-phone">: Dominoes,</span> in your Pocket
          </h2>
          <p className="lead" style={{ marginBottom: 24 }}>
            Play online with your friends or practice with some friendly farm pals. Pick your own
            farm persona and track your stats from each complete game.
          </p>
          <ul className="feature-list">
            <li>Online and Offline Play</li>
            <li>Tutorial led by Henrietta</li>
            <li>Fun farm theme with music and 15 pals</li>
          </ul>
          <div className="app-links">
            <a className="store-badge" href={APP_STORE_URL} {...NEW_TAB}>
              <img src={`${IMG}/assets/app-store-badge.svg`} alt="Download on the App Store" width="162" height="54" />
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
            <a className="store-badge android-badge" href={ANDROID_TESTERS_URL} {...NEW_TAB}>
              <svg className="android-head" viewBox="0 0 24 14" aria-hidden="true">
                <path fill="#3DDC84" d="M17.6 4.5l1.9-3.3a.4.4 0 0 0-.7-.4l-1.9 3.3A11.6 11.6 0 0 0 12 3c-1.8 0-3.4.4-4.9 1.1L5.2.8a.4.4 0 0 0-.7.4l1.9 3.3A11.2 11.2 0 0 0 .6 13.6h22.8a11.2 11.2 0 0 0-5.8-9.1zM7 10.6a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm10 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2z" />
              </svg>
              <span className="badge-text">
                <small>Android Alpha</small>
                Join the Testers
              </span>
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
