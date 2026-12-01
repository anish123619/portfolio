import { facts } from '../data';
import { useReveal, withVisible } from '../hooks';

function About() {
  const [ref, visible] = useReveal();

  return (
    <section
      ref={ref}
      className={withVisible('block wrap reveal', visible)}
      id="about"
      aria-labelledby="about-title"
    >
      <h2 className="section-title" id="about-title"><span>01</span> About me</h2>
      <div className="about-grid">
        <div className="about-text">
          <p>
            Hello! I'm <strong>Tamang Anish</strong>, a computer engineering student at Gachon
            University. I enjoy the moment a page goes from a sketch to something people can
            actually use, and I care about the details that make it feel good: speed,
            accessibility and a layout that works on every screen.
          </p>
          <p>
            This semester I went from plain HTML to <strong>React</strong>,{' '}
            <strong>public APIs</strong> and a <strong>real-time Firebase app</strong> with voice
            and video calls. I'm looking for internships and projects where I can keep building
            things like that.
          </p>
        </div>
        <dl className="facts">
          {facts.map(f => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>
                {f.dot && <span className="dot" aria-hidden="true"></span>}
                {f.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default About;