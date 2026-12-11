import { EMAIL, GITHUB, LINKEDIN } from '../data';
import { useReveal, withVisible } from '../hooks';
import BioCounter from './BioCounter';
import ContactForm from './ContactForm';

function Contact() {
  const [ref, visible] = useReveal();

  return (
    <section
      ref={ref}
      className={withVisible('block wrap reveal', visible)}
      id="contact"
      aria-labelledby="contact-title"
    >
      <h2 className="section-title" id="contact-title"><span>06</span> Contact</h2>
      <div className="contact-box">
        <p className="contact-lead">
          Have an internship, a project or just a question? I'd love to hear from you.
        </p>
        <p className="contact-email">
          Or write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </p>
        <ContactForm />
        <BioCounter />
        <div className="hero-actions">
          <a className="btn btn-fire" href={`mailto:${EMAIL}`}>✉ Email me</a>
          <a className="btn btn-ghost" href={LINKEDIN} target="_blank" rel="noopener">LinkedIn ↗</a>
          <a className="btn btn-ghost" href={GITHUB} target="_blank" rel="noopener">GitHub ↗</a>
        </div>
      </div>
    </section>
  );
}

export default Contact;