'use client';
import Works from "@/src/components/Works/Works";
import AboutMe from "@/src/components/AboutMe/AboutMe";
import Skills from "@/src/components/Skills/Skills";
import Experiences from "@/src/components/Experiences/Experiences";
import Contact from "@/src/components/Contact/Contact";

export default function Home() {
  return (
    <div className="">
        <AboutMe />
        <Skills />
        <Works />
        <Experiences />
        <Contact />
    </div>
  );
}