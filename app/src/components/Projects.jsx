import { useState } from 'react';
import { projects, filters } from '../data';
import { useReveal, withVisible } from '../hooks';
import Rich from './Rich';

// The text we search in: heading line, title, description and technology tags
function searchText(p) {
  return [p.meta, p.title, p.desc.replaceAll('`', ''), p.techs.join(' ')]
    .join(' ')
    .toLowerCase();
}

function Projects() {
  const [ref, visible] = useReveal();
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();

  // The visible cards are calculated, not stored
  const shown = projects.filter(p => {
    const matchesFilter = filter === 'all' || p.tags.includes(filter);
    const matchesSearch = !q || searchText(p).includes(q);
    return matchesFilter && matchesSearch;
  });

  return (
    <section
      ref={ref}
      className={withVisible('block wrap reveal', visible)}
      id="projects"
      aria-labelledby="projects-title"
    >
      <h2 className="section-title" id="projects-title"><span>03</span> More projects</h2>
      <p className="section-lead">Everything here is live. Filter by technology or search by name.</p>

      <div className="toolbar">
        <div className="filters" role="group" aria-label="Filter projects">
          {filters.map(f => (
            <button
              key={f.id}
              type="button"
              className={f.id === filter ? 'filter is-active' : 'filter'}
              aria-pressed={f.id === filter}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <label className="search">
          <span className="visually-hidden">Search projects</span>
          <input
            type="search"
            id="projectSearch"
            placeholder="Search projects…"
            autoComplete="off"
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
        </label>
      </div>

      <p className="result-count" id="resultCount" aria-live="polite">
        {`Showing ${shown.length} project${shown.length === 1 ? '' : 's'}`}
      </p>

      <ul className="cards" id="cards">
        {shown.map(p => (
          <li className="card" key={p.id}>
            <p className="card-meta">{p.meta}</p>
            <h3>{p.title}</h3>
            <p><Rich text={p.desc} /></p>
            <ul className="tags">
              {p.techs.map(t => <li key={t}>{t}</li>)}
            </ul>
            <div className="card-links">
              <a href={p.live} target="_blank" rel="noopener">Live ↗</a>
              <a href={p.code} target="_blank" rel="noopener">Code ↗</a>
            </div>
          </li>
        ))}
      </ul>

      {shown.length === 0 && (
        <p className="empty" id="emptyState">No projects match that. Try another word or filter.</p>
      )}

      <p className="all-work">
        Want everything?{' '}
        <a href="https://anish123619.github.io/web-programming/" target="_blank" rel="noopener">
          Browse all my coursework ↗
        </a>
      </p>
    </section>
  );
}

export default Projects;