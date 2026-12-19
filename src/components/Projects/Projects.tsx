"use client";
import { openURLInNewTab } from "../../utils/openURLInNewTab";
import TechIcon from "../ui/TechIcon";

export default function Projects(props: {
  projects: Array<{
    title: string;
    description: string;
    imageUrl: string;
    url: string;
  }>;

  projectStacks: Array<{
    name: string;
    icons: Array<{
      name: string;
      path: string;
    }>;
  }>;
}) {

  const projects = props.projects;
  const projectStacks = props.projectStacks;

  const generateProjectCards = () => {
    return projects.map((project) => (
      <div
        key={project.title}
        className="bg-stone-100 text-stone-900 m-5 rounded-none border-2 border-dashed border-stone-400"
      >
        <div className="card-body text-sm">
          <h1 className="card-title">{project.title}</h1>
          <p className="">{project.description}</p>
          <div className="card-actions justify-between items-center">
            <div className="py-2">
              {
                <div key={projectStacks.find((projectStack) => (projectStack.name === project.title))?.name}>
                  <div className="flex flex-wrap justify gap-6 pr-4">
                    {projectStacks.find((projectStack) => (projectStack.name === project.title))?.icons.map((icon, index) => (
                      <div key={index}>
                        <TechIcon name={icon.name} path={icon.path} type={"project"}/>
                      </div>
                    ))}
                  </div>
                </div>
              }
            </div>
            <button
              className="px-4 py-2 bg-stone-100 text-stone-900 rounded font-bold border-2 border-stone-900"
              onClick={() => openURLInNewTab(project.url || "")}
            >
              View Project
            </button>
          </div>
        </div>
      </div>
    ));
  };

  return (
    <div className="p-6 bg-stone-100 text-stone-900 border-b-2 border-dashed border-stone-400" id="projects">
      <h2 className="text-lg font-bold pb-4">Projects</h2>
        {generateProjectCards()}
    </div>
  );
}
