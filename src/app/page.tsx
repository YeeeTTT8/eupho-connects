import Hero from "@/components/sections/Hero";
import MarqueeStrip from "@/components/sections/MarqueeStrip";
import Features from "@/components/sections/Features";
import About from "@/components/sections/About";
import Showcase from "@/components/sections/Showcase";
import Process from "@/components/sections/Process";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <MarqueeStrip />
      <Features />
      <About />
      <Showcase />
      <Process />
      <Contact />
    </main>
  );
}
