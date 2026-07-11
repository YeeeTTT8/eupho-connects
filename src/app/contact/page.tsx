import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import ContactForm from "@/components/sections/ContactForm";
import Reveal from "@/components/motion/Reveal";
import FlipText from "@/components/motion/FlipText";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact — Eupho Connects",
  description:
    "Start a project with Eupho Connects. Tell us about your brand, shoot, or website and we'll be in touch.",
};

const details = [
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
  { label: "Studio", value: "Remote-first · worldwide", href: undefined },
  { label: "Response time", value: "Within 1–2 business days", href: undefined },
];

export default function ContactPage() {
  return (
    <main>
      <PageHero
        eyebrow="Contact"
        title="Start a"
        highlight="project"
        subtitle="Tell us what you're working on. The more you share, the sharper our first reply."
      />

      <section className="mx-auto max-w-7xl px-6 pb-32">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <aside className="lg:col-span-5">
            <Reveal>
              <div className="rounded-3xl border border-line bg-bg-soft/40 p-8 sm:p-10">
                <h2 className="font-display text-2xl">Prefer to reach out directly?</h2>
                <div className="mt-8 flex flex-col divide-y divide-line">
                  {details.map((d) => (
                    <div key={d.label} className="py-5 first:pt-0 last:pb-0">
                      <p className="text-xs uppercase tracking-[0.25em] text-muted">
                        {d.label}
                      </p>
                      {d.href ? (
                        <a
                          href={d.href}
                          className="mt-2 inline-block font-display text-xl"
                          data-cursor
                        >
                          <FlipText text={d.value} />
                        </a>
                      ) : (
                        <p className="mt-2 font-display text-xl">{d.value}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>
    </main>
  );
}
