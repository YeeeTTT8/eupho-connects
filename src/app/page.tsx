import Nav from "@/components/Nav";
import SceneMount from "@/components/SceneMount";
import Reveal from "@/components/Reveal";
import WorkOrbit from "@/components/WorkOrbit";
import ServiceGrid from "@/components/ServiceGrid";
import Proof from "@/components/Proof";
import ContactForm from "@/components/ContactForm";
import Showreel from "@/components/Showreel";
import { covers, logoMarks, reels, stills } from "@/lib/media";
import { img, logoSrc } from "@/lib/resolve";
import Logo from "@/components/Logo";
import { clients, heroStats, navLinks, processSteps } from "@/lib/content";

function withImages() {
  return clients.map((c) => ({ ...c, image: covers[c.slug] ? img(covers[c.slug], 900) : null }));
}

export default function Home() {
  const items = withImages();
  const names = clients.map((c) => c.name);
  const logo = logoSrc();
  const reelItems = reels.map((r) => ({ ...r, poster: img(r.id, 800) }));
  const stillItems = stills.map((s) => ({ ...s, src: img(s.id, 1000), full: img(s.id, 2000) }));
  const marks = logoMarks.map((m) => ({ ...m, src: img(m.id, 600) }));

  return (
    <>
      <SceneMount />
      <Nav logo={logo} />
      <Reveal />

      <main id="top">
        <section className="hero" data-scene="hero">
          <div className="wrap">
            <p className="eyebrow rise" style={{ animationDelay: "0.05s" }}>
              <span className="mono">[01]</span> Creative &amp; marketing studio
            </p>
            <h1 className="h1 rise" style={{ animationDelay: "0.12s" }}>
              We make brands <em>impossible</em> to <em>ignore.</em>
            </h1>
            <p className="hero__lede rise" style={{ animationDelay: "0.2s" }}>
              Reels, shoots, social, websites and packaging for jewellers, silk houses, sweet makers and the
              brands next door. Planned, shot and edited by one team.
            </p>
            <div className="hero__cta rise" style={{ animationDelay: "0.28s" }}>
              <a href="#contact" className="btn">Let’s build something bold <span className="btn__arrow">→</span></a>
              <a href="#work" className="link">See the archive</a>
            </div>
            <dl className="hero__stats rise" style={{ animationDelay: "0.36s" }}>
              {heroStats.map((s) => (
                <div key={s.label}>
                  <dt>{s.value}</dt>
                  <dd>{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="hero__scroll" aria-hidden="true"><span />Scroll</div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="marquee__track">
            {[...names, ...names].map((n, i) => (
              <span key={i}>{n}<i>✦</i></span>
            ))}
          </div>
        </div>

        <WorkOrbit items={items} />

        <Showreel reels={reelItems} stills={stillItems} marks={marks} />

        <section id="services" className="section" data-scene="services">
          <div className="wrap">
            <p className="eyebrow" data-reveal><span className="mono">[04]</span> Services · what we make</p>
            <h2 className="h2" data-reveal>Six crafts. <em>One team.</em></h2>
            <ServiceGrid />
          </div>
        </section>

        <Proof />

        <section id="process" className="section" data-scene="process">
          <div className="wrap process">
            <div className="process__head">
              <p className="eyebrow" data-reveal><span className="mono">[06]</span> Process · how a month runs</p>
              <h2 className="h2" data-reveal>From <em>first call</em> to <em>posted.</em></h2>
            </div>
            <ol className="steps">
              {processSteps.map((s, i) => (
                <li className="step" key={s.num} data-reveal style={{ transitionDelay: `${i * 0.07}s` }}>
                  <span className="mono">{s.num}</span>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="contact" className="section contact" data-scene="contact">
          <div className="wrap contact__grid">
            <div>
              <p className="eyebrow" data-reveal><span className="mono">[07]</span> Contact</p>
              <h2 className="h2 h2--xl" data-reveal>Your brand, <em>next month.</em></h2>
              <p className="lede" data-reveal>
                Tell us what you sell and what you need made. We will come back with a plan for the
                first month.
              </p>
              <div className="chips" data-reveal>
                <span className="chip chip--fill">Retainers and one-off projects</span>
              </div>
            </div>
            <div data-reveal>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap">
          <div className="footer__top">
            <div className="footer__brand">
              <Logo size={38} src={logo} />
              <span>Eupho Connects</span>
            </div>
            <p className="footer__tag">Made to be <em>impossible to ignore.</em></p>
            <nav className="footer__nav" aria-label="Footer">
              {navLinks.map((l) => (
                <a key={l.href} href={l.href}>{l.label}</a>
              ))}
            </nav>
          </div>
          <div className="footer__bottom">
            <span>© 2026 Eupho Connects</span>
            <span>Reels · Shoots · Social · Web · Packaging</span>
          </div>
        </div>
      </footer>
    </>
  );
}
