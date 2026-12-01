import { useEffect, useState } from 'react';
import { phrases, stats, EMAIL, GAZE_LIVE, GITHUB, LINKEDIN } from '../data';
import { useCountUp, prefersReducedMotion } from '../hooks';
import { asset } from '../asset';

function Stat({ value, label }) {
  const [ref, shown] = useCountUp(value);
  return (
    <li>
      <strong ref={ref}>{shown}</strong>
      <span>{label}</span>
    </li>
  );
}

function Hero() {
  const [text, setText] = useState(phrases[0]);

  // The typing effect: type a phrase, wait, delete it, move to the next
  useEffect(() => {
    if (prefersReducedMotion()) return;

    let p = 0;
    let i = phrases[0].length;
    let deleting = true;
    let timer;

    function tick() {
      if (deleting) {
        if (i === 0) {
          deleting = false;
          p = (p + 1) % phrases.length;
          timer = setTimeout(tick, 300);
          return;
        }
        i--;
        setText(phrases[p].slice(0, i));
        timer = setTimeout(tick, 28);
      } else {
        i++;
        setText(phrases[p].slice(0, i));
        if (i === phrases[p].length) {
          deleting = true;
          timer = setTimeout(tick, 2200);
          return;
        }
        timer = setTimeout(tick, 55);
      }
    }

    timer = setTimeout(tick, 2600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="hero wrap">
      <div className="hero-text">
        <p className="eyebrow">// COMPUTER ENGINEERING · GACHON UNIVERSITY</p>
        <h1 className="glitch" data-text="TAMANG ANISH">TAMANG ANISH</h1>
        <div className="tape" aria-hidden="true"></div>
        <p className="terminal">
          <span className="prompt">$</span>{' '}
          <span id="typed">{text}</span>
          <span className="caret" aria-hidden="true"></span>
        </p>
        <p className="lead">
          I'm a computer engineering student who likes turning ideas into fast, accessible websites.
          I built the real-time chat and social features of <a href="#gaze">Gaze</a>, our team's
          Firebase chat app, plus a series of React and API projects.
        </p>
        <div className="hero-actions">
          <a className="btn btn-fire" href="#projects">View projects</a>
          <a className="btn btn-ghost" href={GAZE_LIVE} target="_blank" rel="noopener">Try Gaze live ↗</a>
          <a className="btn btn-ghost" href={GITHUB} target="_blank" rel="noopener">GitHub ↗</a>
          <a className="btn btn-ghost" href={LINKEDIN} target="_blank" rel="noopener">LinkedIn ↗</a>
        </div>
        <ul className="stats" aria-label="Quick facts">
          {stats.map(s => (
            <Stat key={s.label} value={s.value} label={s.label} />
          ))}
        </ul>
      </div>

      <figure className="hero-photo">
        <img
          src={asset('images/anish.webp')}
          width="638"
          height="840"
          alt="Tamang Anish standing on a mountain trail"
          fetchPriority="high"
        />
        <figcaption>TAMANG ANISH</figcaption>
      </figure>
    </section>
  );
}

export default Hero;