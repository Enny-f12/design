import Hero from "@/components/sections/Hero";
import Marquee from "@/components/sections/Marquee";
import Projects from "@/components/sections/Projects";
import Stack from "@/components/sections/Stack";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="overflow-x-clip">
      <Hero />
      <Marquee />
      <Projects />
      <Stack />
      <About />
      <Contact />
    </main>
  );
}