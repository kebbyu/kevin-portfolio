"use client";
import { openURLInNewTab } from "../../utils/openURLInNewTab";

export default function AboutMe(props: {
  aboutMe: {
    name: string;
    role: string;
    bio: string[];
    resumeURL: string;
    linkedinURL: string;
    githubURL: string;
    profilePicture: string;
  };
}) {
  const { name, role, bio, resumeURL, linkedinURL, githubURL, profilePicture } =
    props.aboutMe;

  return (
    <div className="bg-stone-100 text-stone-900 flex justify-between items-center p-6 gap-4 border-b-2 border-dashed border-stone-400">
      <div>
        <div className="text-2xl font-bold pb-4" data-testid="name-role">
          <h2>{name}</h2>
          <h2>{role}</h2>
        </div>
        {bio.map((item, index) => (
          <div key={index} className="pb-4">
            {item}
          </div>
        ))}
        <div className="flex items-center gap-4">
          <button
            className="px-4 py-2 bg-stone-100 text-stone-900 rounded font-bold border-2 border-stone-900"
            onClick={() => openURLInNewTab(resumeURL)}
            data-testid="resume-button"
          >
            Resume
          </button>
          <img
            src={"/svg/linkedin.svg"}
            alt="LinkedIn"
            className="w-8 h-8 cursor-pointer"
            onClick={() => openURLInNewTab(linkedinURL)}
          />
          <img
            src={"/svg/github.svg"}
            alt="GitHub"
            className="w-8 h-8 cursor-pointer"
            onClick={() => openURLInNewTab(githubURL)}
          />
        </div>
      </div>
      <img
        src={profilePicture}
        className="overflow-hidden max-w-xs border-3 border-dashed border-orange-300"
      />
    </div>
  );
}
