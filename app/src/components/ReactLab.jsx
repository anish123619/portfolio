import { useEffect, useRef, useState } from 'react';
import BioCounter from './BioCounter';
import { useReveal, withVisible } from '../hooks';

/* Week 12 Mon challenge: Counter with History (last 5 values, +1 / -1 / Reset / Undo) */
function CounterHistory() {
  const [count, setCount] = useState(0);
  const [history, setHistory] = useState([]);

  const change = (next) => {
    setHistory((h) => [...h, count].slice(-5));
    setCount(next);
  };
  const undo = () => {
    if (history.length === 0) return;
    setCount(history[history.length - 1]);
    setHistory((h) => h.slice(0, -1));
  };

  return (
    <div className="lab-card">
      <h3>Counter with History</h3>
      <p className="lab-big">{count}</p>
      <div className="lab-row">
        <button className="lab-btn" onClick={() => change(count + 1)}>+1</button>
        <button className="lab-btn" onClick={() => change(count - 1)}>−1</button>
        <button className="lab-btn" onClick={() => change(0)}>Reset</button>
        <button className="lab-btn" onClick={undo} disabled={history.length === 0}>Undo</button>
      </div>
      <p className="lab-note">History (last 5): {history.length ? history.join(', ') : 'empty'}</p>
    </div>
  );
}

/* Week 12 Mon practice: Shopping cart counter */
function CartCounter() {
  const [qty, setQty] = useState(1);
  const price = 12.5;
  return (
    <div className="lab-card">
      <h3>Shopping Cart Counter</h3>
      <p className="lab-note">Mission Poster · ${price.toFixed(2)}</p>
      <div className="lab-row">
        <button className="lab-btn" onClick={() => setQty((q) => Math.max(0, q - 1))} aria-label="Decrease">−</button>
        <span className="lab-big lab-small">{qty}</span>
        <button className="lab-btn" onClick={() => setQty((q) => q + 1)} aria-label="Increase">+</button>
      </div>
      <p className="lab-note">Total: ${(qty * price).toFixed(2)}</p>
    </div>
  );
}

/* Week 11 Fri challenge: ProductCard (props, conditional rendering, bonuses) */
function ProductCard({ name, price, rating, inStock }) {
  return (
    <div className="lab-product">
      <strong>{name}</strong>
      <span>${price.toFixed(2)}</span>
      <span>{rating} / 5 stars</span>
      {inStock ? <em className="in">In stock</em> : <em className="out">Out of Stock</em>}
    </div>
  );
}
function ProductCards() {
  return (
    <div className="lab-card">
      <h3>ProductCard (props)</h3>
      <ProductCard name="Headphones" price={59.9} rating={4.5} inStock={true} />
      <ProductCard name="Keyboard" price={34} rating={4.1} inStock={false} />
    </div>
  );
}

/* Week 12 Fri: useEffect, document title */
function TitleEditor() {
  const [title, setTitle] = useState('Tamang Anish | Portfolio');
  useEffect(() => {
    const old = document.title;
    document.title = title || old;
    return () => { document.title = old; };
  }, [title]);
  return (
    <div className="lab-card">
      <h3>Title Editor (useEffect)</h3>
      <input className="lab-input" value={title} onChange={(e) => setTitle(e.target.value)} aria-label="Tab title" />
      <p className="lab-note">The browser tab title follows what you type.</p>
    </div>
  );
}

/* Week 12 Fri: Stopwatch with interval cleanup */
function Stopwatch() {
  const [secs, setSecs] = useState(0);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setSecs((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [running]);
  return (
    <div className="lab-card">
      <h3>Stopwatch (cleanup)</h3>
      <p className="lab-big">{secs}s</p>
      <div className="lab-row">
        <button className="lab-btn" onClick={() => setRunning((r) => !r)}>{running ? 'Pause' : 'Start'}</button>
        <button className="lab-btn" onClick={() => { setRunning(false); setSecs(0); }}>Reset</button>
      </div>
    </div>
  );
}

/* Week 12 Fri challenge: GitHub user lookup, 500ms debounce, AbortController */
function GitHubLookup() {
  const [name, setName] = useState('');
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState('idle');
  const [msg, setMsg] = useState('');

  useEffect(() => {
    const q = name.trim();
    if (!q) { setUser(null); setStatus('idle'); return; }
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setStatus('loading');
      try {
        const res = await fetch(`https://api.github.com/users/${encodeURIComponent(q)}`, { signal: controller.signal });
        if (res.status === 404) throw new Error('User not found');
        if (res.status === 403 || res.status === 429) throw new Error('GitHub rate limit reached, try again later');
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
        setUser(await res.json());
        setStatus('ok');
      } catch (err) {
        if (err.name === 'AbortError') return;
        setUser(null); setMsg(err.message); setStatus('error');
      }
    }, 500);
    return () => { clearTimeout(timer); controller.abort(); };
  }, [name]);

  return (
    <div className="lab-card">
      <h3>GitHub User Lookup</h3>
      <input className="lab-input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Type a username…" aria-label="GitHub username" />
      {status === 'loading' && <p className="lab-note">Loading…</p>}
      {status === 'error' && <p className="lab-note lab-err">{msg}</p>}
      {status === 'ok' && user && (
        <div className="lab-user">
          <img src={user.avatar_url} alt="" width="48" height="48" />
          <div>
            <strong>{user.name || user.login}</strong>
            <p className="lab-note">{user.public_repos} repos · {user.followers} followers</p>
          </div>
        </div>
      )}
    </div>
  );
}

/* Week 12 Fri: Weather widget (Open-Meteo) */
function Weather() {
  const cities = { Seoul: [37.57, 126.98], Kathmandu: [27.72, 85.32], London: [51.51, -0.13] };
  const [city, setCity] = useState('Seoul');
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    const [lat, lon] = cities[city];
    setLoading(true); setError('');
    fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`, { signal: controller.signal })
      .then((res) => {
        if (res.status === 429) throw new Error('Too many requests, please wait a minute');
        if (!res.ok) throw new Error(`Server error (${res.status})`);
        return res.json();
      })
      .then((json) => setData(json.current))
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setError(err instanceof TypeError ? 'Network problem: check your connection' : err.message);
      })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [city]);

  return (
    <div className="lab-card">
      <h3>Weather Widget</h3>
      <select className="lab-input" value={city} onChange={(e) => setCity(e.target.value)} aria-label="City">
        {Object.keys(cities).map((c) => <option key={c}>{c}</option>)}
      </select>
      {loading && <p className="lab-note">Loading…</p>}
      {error && <p className="lab-note lab-err">{error}</p>}
      {!loading && !error && data && (
        <p className="lab-note">{data.temperature_2m}°C · humidity {data.relative_humidity_2m}% · wind {data.wind_speed_10m} km/h</p>
      )}
    </div>
  );
}

function ReactLab() {
  const [ref, visible] = useReveal();
  return (
    <section ref={ref} className={withVisible('block wrap reveal', visible)} id="react-lab" aria-labelledby="lab-title">
      <h2 className="section-title" id="lab-title"><span>★</span> React Lab</h2>
      <p className="section-lead">Small live demos from the Web Programming course (weeks 11–13).</p>
      <div className="lab-grid">
        <CounterHistory />
        <CartCounter />
        <ProductCards />
        <TitleEditor />
        <Stopwatch />
        <GitHubLookup />
        <Weather />
        <div className="lab-card"><h3>Bio counter (Week 13)</h3><BioCounter /></div>
      </div>
    </section>
  );
}

export default ReactLab;
