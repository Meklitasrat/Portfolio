import { Nav } from "@/components/ui/Nav";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { Skills } from "@/components/sections/Skills";
import { Community } from "@/components/sections/Community";
import { Interview } from "@/components/sections/Interview";
import { Education } from "@/components/sections/Education";
import { Contact } from "@/components/sections/Contact";
import { ScrollAnimations } from "@/components/motion/ScrollAnimations";
import { FireTrail } from "@/components/motion/FireTrail";

// The descent: top of the crater down to the deepest layer.
export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Community />
        <Interview />
        <Education />
        <Contact />
      </main>
      <ScrollAnimations />
      <FireTrail />
    </>
  );
}
