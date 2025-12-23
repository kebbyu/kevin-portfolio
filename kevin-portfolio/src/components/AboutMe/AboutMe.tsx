export default function AboutMe() {
  
  function openInNewTab(url: string) {
    window.open(url);
  };

  return (
    <div className="bg-stone-100 text-stone-900 flex justify-between items-center p-6 gap-4">
      <div>
        <div className="text-2xl font-bold pb-4">
          <h2>Kevin Hin</h2>
          <h2>Software Engineer</h2>
        </div>
        <p className="pb-4">I am a fullstack developer specialized in building web applications.</p>
        <p className="pb-4">I have supported and built scalable products in the tech insurance industry such as web claim submission and management system, and template-based centralized data allocation service for Email and SMS notifications.</p>
        <p className="pb-4">Most importantly; I enjoy honing my current tech stack, discovering new technologies, and building applications in relation to my hobbies.</p>
        <p className="pb-4">Feel free to reach out! I am open for opportunities to collaborate and contribute to meaningful projects.</p>
        <p className="pb-4">My portfolio is powered by Next.js, TypeScript, DaisyUI, and Tailwind.</p>
        <div className="flex justify gap-4">
          <button className="px-4 py-2 bg-stone-100 text-stone-900 rounded font-bold border-2 border-stone-900" onClick={() => openInNewTab("https://drive.google.com/file/d/1RUJ-DMZeqOs-gHDup4BTtXgpeIqSWpXy/view?usp=sharing")}>Resume</button>
        </div>
      </div>
      <img
        src="/images/profilepicture.jpg"
        className="max-w-xs border-3 border-dashed border-orange-300"
      />
    </div>
  );
}