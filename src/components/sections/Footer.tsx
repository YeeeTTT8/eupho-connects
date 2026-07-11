import Link from "next/link";
import Marquee from "@/components/motion/Marquee";
import FlipText from "@/components/motion/FlipText";
import { navItems, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="relative border-t border-line">
      <Marquee
        items={["Let's build something", "Eupho Connects"]}
        duration={30}
        reverse
        className="py-8 font-display text-5xl text-outline sm:text-8xl"
        separator={<span className="px-4 text-gradient">◦</span>}
      />

      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-[image:var(--grad-euphoria)]" />
            <span className="font-display text-lg">
              Eupho<span className="text-gradient">Connects</span>
            </span>
          </div>
          <p className="mt-4 max-w-sm text-muted">
            A creative &amp; marketing studio building brands, campaigns, and
            immersive websites that make people feel something.
          </p>
          <a
            href={`mailto:${site.email}`}
            className="mt-6 inline-block font-display text-xl"
            data-cursor
          >
            <FlipText text={site.email} />
          </a>
        </div>

        <nav className="flex flex-col gap-3 text-sm">
          <span className="mb-1 text-xs uppercase tracking-[0.25em] text-muted">
            Menu
          </span>
          <Link href="/" className="w-fit" data-cursor>
            <FlipText text="Home" />
          </Link>
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="w-fit" data-cursor>
              <FlipText text={item.label} />
            </Link>
          ))}
        </nav>

        <div className="flex flex-col gap-3 text-sm">
          <span className="mb-1 text-xs uppercase tracking-[0.25em] text-muted">
            Social
          </span>
          {["Instagram", "Behance", "LinkedIn", "Dribbble"].map((s) => (
            <a key={s} href="#" className="w-fit" data-cursor>
              <FlipText text={s} />
            </a>
          ))}
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl flex-col gap-2 border-t border-line px-6 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
        <p>Made with euphoria ✦</p>
      </div>
    </footer>
  );
}
