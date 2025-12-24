import { openURLInNewTab } from "../../utils/openURLInNewTab";

export default function Projects() {
    const projects = [
        {
            title: "Solaces",
            description: "A music media platform where users can discover, share, and connect through their favorite tunes.",
            imageUrl: "/project1.png",
            url: "https://github.com/kebbyu/mb-backend"
        },
        {
            title: "HoloMusic",
            description: "A backend web scraping + data management service to archive official Hololive musics.",
            imageUrl: "/project2.png",
            url: "https://github.com/pkim31/holodb/tree/simple"
        }
    ];

    const generateWorkCards = () => {
        return (
            projects.map((project) => 
                <div key={project.title} className="card card-side bg-stone-100 text-stone-900 p-4 m-5 shadow-sm">
                    {/* <figure>
                        <img src={imageUrl} alt={title} />
                    </figure> */}
                    <div className="card-body text-sm">
                        <h1 className="card-title">{project.title}</h1>
                        <p className="">{project.description}</p>
                        <div className="card-actions justify-end">
                            <button className="px-4 py-2 bg-stone-100 text-stone-900 rounded font-bold border-2 border-stone-900" onClick={() => openURLInNewTab(project.url || "")}>View Project</button>
                        </div>
                    </div>
                </div>
            )
        );
    }

    return (
        <div id="projects" className="p-6 bg-orange-300 text-stone-100 border-3 border-dashed border-stone-400">
            <h2 className="text-lg font-extrabold">Featured Projects</h2>
            {generateWorkCards()}
        </div>
    );
}