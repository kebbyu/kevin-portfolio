import TechIcon from "../ui/TechIcon";

export default function TechStack(props: {
  techStacks: Array<{
    name: string;
    icons: Array<{
      name: string;
      path: string;
    }>;
  }>;
}) {
  const techStacks = props.techStacks;

  function generateTechStackList() {
    return techStacks.map((techStack) => (
      <div key={techStack.name}>
        <div className="py-4">{techStack.name}</div>
        <div className="flex flex-wrap justify gap-12 pl-4">
          {techStack.icons.map((icon, index) => (
            <div key={index}>
              <TechIcon name={icon.name} path={icon.path} type={"tech"}/>
            </div>
          ))}
        </div>
      </div>
    ));
  }

  return (
    <div
      className="p-6 bg-stone-100 text-stone-900 border-b-2 border-dashed border-stone-400"
      id="techStack"
    >
      <h2 className="text-lg font-bold">Tech Stack</h2>
      {generateTechStackList()}
    </div>
  );
}
