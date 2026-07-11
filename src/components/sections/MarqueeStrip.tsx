import Marquee from "@/components/motion/Marquee";

const WORDS = [
  "Branding",
  "Photography",
  "Web Design",
  "Content",
  "Campaigns",
  "Motion",
  "Strategy",
];

export default function MarqueeStrip() {
  return (
    <section className="relative z-10 border-y border-line bg-bg-soft/40 py-6">
      <Marquee
        items={WORDS}
        duration={26}
        className="font-display text-4xl text-fg/90 sm:text-6xl"
      />
    </section>
  );
}
