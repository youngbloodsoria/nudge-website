"use client";

import { Send } from "lucide-react";
import { FormEvent, useState } from "react";
import { contactMeta } from "../data/homepage";

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting || submitted) return;
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 650);
  }

  return (
    <section id="contact" className="contact-section">
      <div className="container contact-grid">
        <div className="contact-copy">
          <h2>
            What&apos;s taking too much time,
            <br />
            creating too much noise, or
            <br />
            keeping you from seeing clearly?
          </h2>
          <p>You don&apos;t need to know the solution before we talk. That&apos;s usually the point.</p>
          <div className="paper-plane" aria-hidden="true">
            <Send size={78} />
            <svg viewBox="0 0 280 150">
              <path d="M232 20 C156 52, 225 105, 156 119 C91 132, 112 61, 55 73 C27 79, 30 112, 68 112" />
            </svg>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="field-row">
            <label>
              <span>Name</span>
              <input name="name" autoComplete="name" required />
            </label>
            <label>
              <span>Company</span>
              <input name="company" autoComplete="organization" />
            </label>
          </div>
          <label>
            <span>Email</span>
            <input type="email" name="email" autoComplete="email" required />
          </label>
          <label>
            <span>What are you trying to improve?</span>
            <textarea name="message" rows={5} required />
          </label>
          <button type="submit" disabled={submitting || submitted}>
            {submitted ? "Thanks. We'll be in touch soon." : submitting ? "Starting..." : "Start a Conversation"}
          </button>
        </form>

        <aside className="contact-meta" aria-label="Contact details">
          {contactMeta.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="contact-meta-item">
                <Icon aria-hidden="true" size={30} />
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.text}</p>
                </div>
              </div>
            );
          })}
        </aside>
      </div>
    </section>
  );
}
