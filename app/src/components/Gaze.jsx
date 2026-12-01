import { useEffect, useRef, useState } from 'react';
import { gaze, shots, GAZE_LIVE, GAZE_SOURCE } from '../data';
import { useReveal, withVisible, prefersReducedMotion } from '../hooks';
import { asset } from '../asset';
import Rich from './Rich';

function Gaze() {
  const [ref, visible] = useReveal();
  const [stripRef, stripVisible] = useReveal();
  const [selected, setSelected] = useState(0); // the thumbnail that is highlighted
  const [shown, setShown] = useState(0);       // the screenshot that is displayed
  const [fading, setFading] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  // Fade the big screenshot out, swap it, fade it back in
  function choose(i) {
    if (i === selected) return;
    setSelected(i);
    clearTimeout(timer.current);
    if (prefersReducedMotion()) {
      setShown(i);
      return;
    }
    setFading(true);
    timer.current = setTimeout(() => {
      setShown(i);
      setFading(false);
    }, 150);
  }

  return (
    <section
      ref={ref}
      className={withVisible('block wrap reveal', visible)}
      id="gaze"
      aria-labelledby="gaze-title"
    >
      <h2 className="section-title" id="gaze-title"><span>02</span> Featured: Gaze</h2>

      <article className="featured">
        <div className="featured-info">
          <p className="badge">{gaze.badge}</p>
          <h3>{gaze.title}</h3>
          <p>{gaze.intro}</p>

          <div className="role">
            <h4>{gaze.roleTitle}</h4>
            <p><Rich text={gaze.roleText} /></p>
          </div>

          <ul className="checklist">
            {gaze.features.map(f => <li key={f}>{f}</li>)}
          </ul>

          <ul className="tags" aria-label="Technologies">
            {gaze.techs.map(t => <li key={t}>{t}</li>)}
          </ul>

          <div className="hero-actions">
            <a className="btn btn-fire" href={GAZE_LIVE} target="_blank" rel="noopener">Open live app ↗</a>
            <a className="btn btn-ghost" href={GAZE_SOURCE} target="_blank" rel="noopener">Source &amp; README ↗</a>
          </div>
        </div>

        <div className="gallery" aria-label="Gaze screenshots">
          <figure className="gallery-main">
            <img
              id="galleryMain"
              src={asset(shots[shown].src)}
              width="760"
              height="1520"
              alt={shots[shown].alt}
              loading="lazy"
              style={{ opacity: fading ? 0 : 1 }}
            />
          </figure>

          <div className="gallery-thumbs" role="group" aria-label="Choose a screenshot">
            {shots.map((shot, i) => (
              <button
                key={shot.label}
                type="button"
                className={i === selected ? 'thumb is-active' : 'thumb'}
                aria-pressed={i === selected}
                onClick={() => choose(i)}
              >
                <img src={asset(shot.src)} alt="" loading="lazy" />
                <span>{shot.label}</span>
              </button>
            ))}
          </div>
        </div>
      </article>

      <figure ref={stripRef} className={withVisible('themes-strip reveal', stripVisible)}>
        <img
          src={asset('images/gaze/themes.webp')}
          width="2400"
          height="380"
          alt="The five Gaze colour themes side by side"
          loading="lazy"
        />
        <figcaption>The 5 built-in themes, each with a dark mode.</figcaption>
      </figure>
    </section>
  );
}

export default Gaze;