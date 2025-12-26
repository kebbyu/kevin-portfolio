export default function TechIcon(name: string, path: string) {
  return (
    <div className="indicator">
      <span className="indicator-item badge badge-xs border-stone-400 border-dashed bg-blue-300 text-stone-100">
        {name}
      </span>
      <img src={path} className="w-10 h-10 brightness-0" />
    </div>
  );
}
