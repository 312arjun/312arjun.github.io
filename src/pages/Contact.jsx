import { useEffect, useState } from "react";
import { CONTACT } from "../data/contact.js";
import Icon from "../components/icons.jsx";
import { Reveal, PageHead } from "../components/ui.jsx";

export default function Contact() {
  const [status, setStatus] = useState({ type: "", message: "" });
  const [invalid, setInvalid] = useState({});
  const [sending, setSending] = useState(false);

  useEffect(() => { document.title = CONTACT.pageTitle; }, []);

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const subject = form.subject.value.trim();
    const message = form.message.value.trim();
    const next = {};
    if (!name) next.name = true;
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = true;
    if (!subject) next.subject = true;
    if (!message) next.message = true;
    setInvalid(next);
    if (Object.keys(next).length) {
      setStatus({ type: "error", message: "Please fill in all required fields." });
      return;
    }

    const key = CONTACT.web3formsAccessKey;
    if (!key) {
      // Fallback: no form backend configured, open the visitor's own email client.
      const body = `Hi Arjun,\n\n${message}\n\n— ${name}\n${email}`;
      const mailto = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailto;
      setStatus({ type: "ok", message: "Opening your email client…" });
      return;
    }

    setSending(true);
    setStatus({ type: "", message: "" });
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: key,
          name,
          email,
          subject: `Portfolio contact: ${subject}`,
          message,
          from_name: "arjun.runs-on.dev",
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus({ type: "ok", message: "Message sent — I'll get back to you soon!" });
        form.reset();
      } else {
        throw new Error(data.message || "Submission failed");
      }
    } catch (err) {
      setStatus({
        type: "error",
        message: "Couldn't send that — please try emailing me directly instead.",
      });
    } finally {
      setSending(false);
    }
  }

  return (
    <main className="wrap">
      <PageHead eyebrow="Contact" title="Let’s Build Something" accent="Great." lead={CONTACT.bio} />
      <div className="contact">
        <Reveal as="section" aria-label="Contact details">
          <ul className="facts contact-facts">
            <li><span className="tile small"><Icon name="mail" size={17} /></span><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
            <li><span className="tile small"><Icon name="pin" size={17} /></span>{CONTACT.location}</li>
            <li><span className="tile small"><Icon name="clock" size={17} /></span>{CONTACT.timezone}</li>
            <li><span className="tile small"><Icon name="github" size={17} /></span><a href={CONTACT.socials.github} target="_blank" rel="noopener noreferrer">github.com/312arjun</a></li>
            <li><span className="tile small"><Icon name="linkedin" size={17} /></span><a href={CONTACT.socials.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          </ul>
        </Reveal>
        <Reveal as="section" className="card form-card" delay={0.1}>
          <h2>{CONTACT.formTitle}</h2>
          <p>{CONTACT.formHelper}</p>
            <form onSubmit={onSubmit} noValidate>
              <div className={`field${invalid.name ? " invalid" : ""}`}>
                <label htmlFor="name">Name <span className="req">*</span></label>
                <div className="input-wrap">
                  <input type="text" id="name" name="name" placeholder="Your name" required autoComplete="name" />
                </div>
              </div>
              <div className={`field${invalid.email ? " invalid" : ""}`}>
                <label htmlFor="email">Email <span className="req">*</span></label>
                <div className="input-wrap">
                  <input type="email" id="email" name="email" placeholder="your.email@example.com" required autoComplete="email" />
                </div>
              </div>
              <div className={`field${invalid.subject ? " invalid" : ""}`}>
                <label htmlFor="subject">Subject <span className="req">*</span></label>
                <div className="input-wrap">
                  <input type="text" id="subject" name="subject" placeholder="Project discussion, Job opportunity, etc." required />
                </div>
              </div>
              <div className={`field${invalid.message ? " invalid" : ""}`}>
                <label htmlFor="message">Message <span className="req">*</span></label>
                <div className="input-wrap textarea-wrap">
                  <textarea id="message" name="message" placeholder="Write your message here..." required />
                </div>
              </div>
              <button type="submit" className="btn btn-solid" disabled={sending}>
                {sending ? "Sending…" : "Send Message →"}
              </button>
              <div className={`form-status${status.type ? " " + status.type : ""}`} role="status">{status.message}</div>
            </form>
        </Reveal>
      </div>
    </main>
  );
}
