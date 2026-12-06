import { useState } from 'react';

const MAX = 200;

// Exercise 1: Bio with a character counter
function BioCounter() {
  const [bio, setBio] = useState('');
  const left = MAX - bio.length;

  let state = 'ok';
  if (left <= 0) state = 'full';
  else if (left <= 20) state = 'warn';

  return (
    <div className="bio-box">
      <label className="bio-label" htmlFor="bio">
        Tell me about yourself (Bio)
      </label>
      <textarea
        id="bio"
        name="bio"
        className="bio-input"
        rows="4"
        value={bio}
        disabled={bio.length >= MAX}
        onChange={(e) => setBio(e.target.value.slice(0, MAX))}
        placeholder="Write a short bio, up to 200 characters…"
        aria-describedby="bio-count"
      />
      <div className="bio-row">
        <p id="bio-count" className={`bio-count bio-${state}`} aria-live="polite">
          {bio.length} / {MAX} characters
          {state === 'warn' && ` · ${left} left`}
          {state === 'full' && ' · limit reached, use Clear to start again'}
        </p>
        <button type="button" className="btn btn-ghost bio-clear" onClick={() => setBio('')} disabled={bio.length === 0}>
          Clear
        </button>
      </div>
      <div className="bio-bar" aria-hidden="true">
        <span className={`bio-fill bio-${state}`} style={{ width: `${(bio.length / MAX) * 100}%` }} />
      </div>
    </div>
  );
}

export default BioCounter;
