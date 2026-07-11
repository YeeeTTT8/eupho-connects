/** Shared agency content: services, work, FAQs. */

export type Service = {
  n: string;
  title: string;
  blurb: string;
  detail: string;
  deliverables: string[];
  accent: string;
};

export const services: Service[] = [
  {
    n: "01",
    title: "Branding & Identity",
    blurb:
      "Names, logos, and complete visual systems that give a brand a soul — and a spine.",
    detail:
      "We shape strategy-led identities: positioning, naming, logo systems, type, colour, and the guidelines that keep it all consistent as you scale.",
    deliverables: [
      "Brand strategy & positioning",
      "Logo & identity systems",
      "Typography & colour",
      "Brand guidelines",
    ],
    accent: "var(--violet)",
  },
  {
    n: "02",
    title: "Photography & Photoshoots",
    blurb:
      "Campaign, product, and lifestyle shoots that make your brand impossible to scroll past.",
    detail:
      "From concept and art direction to studio and on-location production, we shoot imagery that feels like your brand — then retouch and grade it to perfection.",
    deliverables: [
      "Art direction & concepting",
      "Studio & location shoots",
      "Product & lifestyle",
      "Retouching & grading",
    ],
    accent: "var(--cyan)",
  },
  {
    n: "03",
    title: "Web Design & Development",
    blurb:
      "Immersive, fast, animated websites — the kind you're looking at right now.",
    detail:
      "We design and build sites and landing pages with motion, 3D, and butter-smooth interaction, engineered in modern frameworks and tuned for speed.",
    deliverables: [
      "UX & UI design",
      "Webflow / Next.js builds",
      "3D & motion",
      "CMS & performance",
    ],
    accent: "var(--magenta)",
  },
  {
    n: "04",
    title: "Content & Social",
    blurb:
      "Always-on content, campaigns, and short-form video that keep your audience close.",
    detail:
      "We plan, produce, and run social content and paid campaigns — from monthly content kits to motion and video that stops the thumb.",
    deliverables: [
      "Content strategy",
      "Social & campaigns",
      "Motion & short-form video",
      "Paid media",
    ],
    accent: "var(--amber)",
  },
];

export type Project = {
  title: string;
  tag: string;
  year: string;
  grad: string;
};

export const projects: Project[] = [
  {
    title: "Nova Skincare",
    tag: "Branding · Photography",
    year: "2025",
    grad: "linear-gradient(135deg, #7c5cff, #4c3bff)",
  },
  {
    title: "Pulse Fitness",
    tag: "Web · Content",
    year: "2025",
    grad: "linear-gradient(135deg, #22d3ee, #4c3bff)",
  },
  {
    title: "Lumen Coffee",
    tag: "Branding · Web",
    year: "2024",
    grad: "linear-gradient(135deg, #ff5db1, #7c5cff)",
  },
  {
    title: "Atlas Travel",
    tag: "Photography · Social",
    year: "2024",
    grad: "linear-gradient(135deg, #ffb35c, #ff5db1)",
  },
  {
    title: "Vertex Studios",
    tag: "Web · 3D",
    year: "2024",
    grad: "linear-gradient(135deg, #b026ff, #22d3ee)",
  },
];

export type Faq = { q: string; a: string };

export const faqs: Faq[] = [
  {
    q: "What kind of projects do you take on?",
    a: "Anything at the intersection of brand, image, and web — from a full identity and campaign shoot to a single immersive landing page. If it needs to look and feel exceptional, it's for us.",
  },
  {
    q: "How much does a project cost?",
    a: "Every engagement is scoped to your goals, so pricing varies. Brand identities typically start in the low five figures; websites and campaigns depend on scope. Tell us what you need and we'll send a clear proposal.",
  },
  {
    q: "How long does a typical project take?",
    a: "A brand identity runs 4–6 weeks, a photoshoot 1–3 weeks including pre-production, and a website 4–8 weeks depending on complexity. We'll give you a firm timeline before we start.",
  },
  {
    q: "Do you work with clients remotely?",
    a: "Yes — we collaborate with brands worldwide. Shoots happen on-location or in-studio wherever you are, and everything else runs smoothly over video and shared workspaces.",
  },
  {
    q: "Can you handle branding, photography, and the website together?",
    a: "That's exactly where we shine. Running identity, imagery, and web under one roof keeps everything consistent — and usually faster and cheaper than juggling separate vendors.",
  },
  {
    q: "How do we get started?",
    a: "Hit ‘Start a project’, tell us a little about your brand and goals, and we'll set up an intro call within a couple of days.",
  },
];
