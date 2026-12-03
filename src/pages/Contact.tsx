import {useEffect, useRef} from "react";
import {ValidationError, useForm} from "@formspree/react";
import {formspreeId, socials} from "../content";
import Reveal from "../components/Reveal";
import SectionHeader from "../components/SectionHeader";

function ContactForm() {
  const [state, handleSubmit] = useForm(formspreeId);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.succeeded) formRef.current?.reset();
  }, [state.succeeded]);

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      className="glass-panel space-y-5 rounded-[28px] p-6 md:p-8"
    >
      <div>
        <label htmlFor="email" className="label">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="Enter your email"
          className="input"
        />
        <ValidationError prefix="Email" field="email" errors={state.errors} />
      </div>

      <div>
        <label htmlFor="subject" className="label">
          Subject
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          required
          placeholder="Enter your subject"
          className="input"
        />
        <ValidationError prefix="Subject" field="subject" errors={state.errors} />
      </div>

      <div>
        <label htmlFor="message" className="label">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          placeholder="Enter your message"
          className="input resize-y"
        />
        <ValidationError prefix="Message" field="message" errors={state.errors} />
      </div>

      <div role="status" aria-live="polite" className="min-h-6 text-sm text-flamingo-soft">
        {state.succeeded && "Thanks for reaching out! I'll get back to you soon."}
      </div>

      <button
        type="submit"
        disabled={state.submitting}
        className="btn-primary w-full justify-center disabled:opacity-50"
      >
        {state.submitting ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="section">
      <SectionHeader index="04" title="Contact" />

      <div className="grid gap-12 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-16">
        <Reveal>
          <p className="text-muted">Want to talk or collaborate? Send a message, or find me here:</p>
          <ul className="mt-6 space-y-3">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-panel-interactive group flex items-center justify-between rounded-2xl px-5 py-4"
                >
                  <span className="font-medium text-paper">{s.label}</span>
                  <span className="font-mono text-sm text-muted transition group-hover:text-flamingo-soft">
                    {s.handle} ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={100}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
