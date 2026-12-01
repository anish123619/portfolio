import { journey } from '../data';
import { useReveal, withVisible } from '../hooks';

function Journey() {
  const [ref, visible] = useReveal();

  return (
    <section
      ref={ref}
      className={withVisible('block wrap reveal', visible)}
      id="journey"
      aria-labelledby="journey-title"
    >
      <h2 className="section-title" id="journey-title"><span>05</span> My semester journey</h2>
      <ol className="timeline">
        {journey.map(step => (
          <li key={step.when} className={step.highlight ? 'is-highlight' : undefined}>
            <span className="when">{step.when}</span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default Journey;