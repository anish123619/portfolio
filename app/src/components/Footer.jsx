import { EMAIL, GITHUB, LINKEDIN } from '../data';

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <p>
          &copy; <span id="year">{new Date().getFullYear()}</span> Tamang Anish · Built with React
          &amp; Vite · Hosted on GitHub Pages
        </p>
        <nav className="footer-links" aria-label="Contact links">
          <a href={`mailto:${EMAIL}`}>Email</a>
          <a href={LINKEDIN} target="_blank" rel="noopener">LinkedIn</a>
          <a href={GITHUB} target="_blank" rel="noopener">GitHub</a>
          <a href="#top">Back to top ↑</a>
        </nav>
      </div>
    </footer>
  );
}

export default Footer;