import { skills } from '../data';
import { useReveal, withVisible } from '../hooks';

function Skills() {
  const [ref, visible] = useReveal();

  return (
    <section
      ref={ref}
      className={withVisible('block wrap reveal', visible)}
      id="skills"
      aria-labelledby="skills-title"
    >
      <h2 className="section-title" id="skills-title"><span>04</span> Skills</h2>
      <div className="skill-grid">
        {skills.map(group => (
          <div className="skill-box" key={group.title}>
            <h3>{group.title}</h3>
            <ul className="tags">
              {group.items.map(item => <li key={item}>{item}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;