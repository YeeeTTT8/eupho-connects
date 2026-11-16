"use client";

import { useState, type FormEvent } from "react";

// Front-end only for now: nothing is sent anywhere until an endpoint is wired in.
export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <p className="form__label">Briefing</p>
      <h3 className="form__title">Tell us about <em>the brand.</em></h3>
      <div className="form__row">
        <label><span className="sr">First name</span><input name="first" placeholder="First name *" autoComplete="given-name" required /></label>
        <label><span className="sr">Last name</span><input name="last" placeholder="Last name *" autoComplete="family-name" required /></label>
      </div>
      <label><span className="sr">Email</span><input name="email" type="email" placeholder="Email *" autoComplete="email" required /></label>
      <label><span className="sr">Brand</span><input name="brand" placeholder="Brand or business" autoComplete="organization" /></label>
      <label><span className="sr">Project</span><textarea name="message" rows={4} placeholder="What do you need made?" /></label>
      <button type="submit" className="btn btn--block" disabled={sent}>
        {sent ? <>Got it. We’ll be in touch <span className="btn__arrow">✦</span></> : <>Send briefing <span className="btn__arrow">→</span></>}
      </button>
    </form>
  );
}
