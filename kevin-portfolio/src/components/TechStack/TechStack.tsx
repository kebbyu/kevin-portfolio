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

  function techStackIcon(name: string, path: string) {
    return (
      <div className="indicator">
        <span className="indicator-item badge badge-xs border-stone-400 border-dashed bg-blue-300 text-stone-100">
          {name}
        </span>
        <img src={path} className="w-10 h-10 brightness-0" />
      </div>
    );
  }

  function generateTechStackList() {
    return techStacks.map((techStack) => (
      <div key={techStack.name}>
        <div className="py-4">{techStack.name}</div>
        <div className="flex justify gap-12 pl-4">
          {techStack.icons.map((icon, index) => (
            <div key={index}>{techStackIcon(icon.name, icon.path)}</div>
          ))}
        </div>
      </div>
    ));
  }

  return (
    <div className="p-6 bg-stone-100 text-stone-900 border-b-2 border-dashed border-stone-400" id="techStack">
      <h2 className="text-lg font-bold">Tech Stack</h2>
      {generateTechStackList()}
    </div>
  );
}
