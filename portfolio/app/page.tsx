import Nav from "@/components/layout/Nav";
import Hero from "@/components/sections/Hero";
import StackDiagram from "@/components/sections/StackDiagram";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import GenAI from "@/components/sections/GenAI";
import Education from "@/components/sections/Education";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <StackDiagram />
        <Experience />
        <Projects />
        <GenAI />
        <Education />
      </main>
      <Contact />
    </>
  );
}
