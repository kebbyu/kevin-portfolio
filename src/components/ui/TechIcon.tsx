export default function TechIcon(props: {
    name: string,
    path: string,
    type: string;
  }) {
  const name = props.name;
  const path = props.path;
  const type = props.type;
  return (
      type === "tech" ?
      <div className="indicator">
        <span className="indicator-item badge badge-xs border-stone-400 border-dashed bg-blue-300 text-stone-100">
          {name}
        </span>
        <img src={path} className="w-10 h-10 brightness-0" />
      </div>
    :
      <div className="indicator">
        <img src={path} className="w-8 h-8 brightness-0" />
      </div>
  );
}
