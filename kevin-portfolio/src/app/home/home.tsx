'use client';
import Projects from "@/src/components/Projects/Projects";
import AboutMe from "@/src/components/AboutMe/AboutMe";
import TechStack from "@/src/components/TechStack/TechStack";
import Experiences from "@/src/components/Experiences/Experiences";
import Contact from "@/src/components/Contact/Contact";

export default function Home() {
  return (
    <div id="home">
        <AboutMe />
        <TechStack />
        <Projects />
        <Experiences />
        <Contact />
    </div>
  );
}