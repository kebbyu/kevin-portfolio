import Projects from "@/src/components/Projects/Projects";
import AboutMe from "@/src/components/AboutMe/AboutMe";
import TechStack from "@/src/components/TechStack/TechStack";
import Experiences from "@/src/components/Experiences/Experiences";
import Contacts from "@/src/components/Contacts/Contacts";
import {
  email,
  linkedinURL,
  aboutMe,
  techStacks,
  projects,
  experiences,
} from "@/src/utils/consts";

export default function Home() {
  return (
    <div id="home">
      <AboutMe aboutMe={aboutMe} />
      <Experiences experiences={experiences} />
      <TechStack techStacks={techStacks} />
      {/* <Projects projects={projects} /> */}
      <Contacts email={email} linkedin={linkedinURL} />
    </div>
  );
}
