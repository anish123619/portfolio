import { useState } from 'react';
import { EMAIL } from '../data';

// Week 8 homework: a contact form with name, email, subject, message and a send button.
// Uses HTML5 validation attributes; :valid / :invalid styles are in style.css.
function ContactForm() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault(); // the browser has already checked the HTML5 rules
    const f = new FormData(e.currentTarget);
    const subject = encodeURIComponent(f.get('subject'));
    const body = encodeURIComponent(`${f.get('message')}\n\nFrom: ${f.get('name')} (${f.get('email')})`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setSent(true);
    e.currentTarget.reset();
  };

  return (
    <form className="cform" onSubmit={onSubmit} aria-labelledby="cform-title">
      <h3 id="cform-title">Send me a message</h3>

      <label htmlFor="cf-name">Name</label>
      <input id="cf-name" name="name" type="text" required minLength={2} maxLength={60} placeholder="Your name" autoComplete="name" />

      <label htmlFor="cf-email">Email</label>
      <input id="cf-email" name="email" type="email" required placeholder="name@example.com" autoComplete="email" />

      <label htmlFor="cf-subject">Subject</label>
      <input id="cf-subject" name="subject" type="text" required minLength={3} maxLength={100} placeholder="What is this about?" />

      <label htmlFor="cf-message">Message</label>
      <textarea id="cf-message" name="message" rows="5" required minLength={10} maxLength={1000} placeholder="At least 10 characters" />

      <button className="btn btn-fire" type="submit">Send</button>
      {sent && <p className="cform-ok" role="status">Your email app should open with the message ready to send.</p>}
    </form>
  );
}

export default ContactForm;
