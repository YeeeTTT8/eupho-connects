"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { services } from "@/lib/content";
import { site } from "@/lib/site";
import { ease } from "@/lib/animation";

const budgets = ["< $5k", "$5k – $15k", "$15k – $40k", "$40k+"];

/**
 * Opens the visitor's own email client with a pre-filled message (mailto).
 * Nothing is transmitted from the page — the user sends it themselves.
 */
export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState(services[0].title);
  const [budget, setBudget] = useState(budgets[1]);
  const [message, setMessage] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `New project enquiry — ${service}`;
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Service: ${service}`,
      `Budget: ${budget}`,
      "",
      message,
    ].join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const field =
    "w-full rounded-xl border border-line bg-bg-soft/50 px-4 py-3.5 text-fg outline-none transition-colors placeholder:text-muted/70 focus:border-neon";

  return (
    <motion.form
      onSubmit={onSubmit}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: ease.out }}
      className="grid gap-5"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm text-muted">Your name</span>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={field}
            placeholder="Jordan Rivera"
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm text-muted">Email</span>
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={field}
            placeholder="you@brand.com"
          />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm text-muted">Service</span>
          <select
            value={service}
            onChange={(e) => setService(e.target.value)}
            className={field}
          >
            {services.map((s) => (
              <option key={s.title} value={s.title} className="bg-bg-soft">
                {s.title}
              </option>
            ))}
            <option value="Not sure yet" className="bg-bg-soft">
              Not sure yet
            </option>
          </select>
        </label>
        <div className="block">
          <span className="mb-2 block text-sm text-muted">Budget</span>
          <div className="flex flex-wrap gap-2">
            {budgets.map((b) => (
              <button
                type="button"
                key={b}
                onClick={() => setBudget(b)}
                className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                  budget === b
                    ? "border-neon text-[color:var(--neon)]"
                    : "border-line text-muted hover:text-fg"
                }`}
                data-cursor
              >
                {b}
              </button>
            ))}
          </div>
        </div>
      </div>

      <label className="block">
        <span className="mb-2 block text-sm text-muted">
          Tell us about your project
        </span>
        <textarea
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={5}
          className={field}
          placeholder="What are you building, and what does success look like?"
        />
      </label>

      <button
        type="submit"
        className="mt-2 w-fit rounded-full bg-[image:var(--grad-euphoria)] px-8 py-4 text-sm font-semibold text-bg"
        data-cursor
      >
        Send enquiry →
      </button>
      <p className="text-xs text-muted">
        This opens your email app with the message pre-filled — you stay in
        control of what&apos;s sent.
      </p>
    </motion.form>
  );
}
