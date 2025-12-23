export default function Projects() {
    const WorkCard = (title: string, description: string, imageUrl: string) => {
        return (
             <div className="card card-side bg-stone-100 text-stone-900 p-4 m-5 shadow-sm">
                {/* <figure>
                    <img src={imageUrl} alt={title} />
                </figure> */}
                <div className="card-body text-sm">
                    <h1 className="card-title">{title}</h1>
                    <p className="">{description}</p>
                    <div className="card-actions justify-end">
                        <button className="px-4 py-2 bg-stone-100 text-stone-900 rounded font-bold border-2 border-stone-900">View Project</button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div id="projects" className="p-6 bg-orange-300 text-stone-100 border-3 border-dashed border-stone-400">
            <h2 className="text-lg font-extrabold">Featured Projects</h2>
            {WorkCard("Solaces", "A music media platform where users can discover, share, and connect through their favorite tunes.", "/project1.png")}
            {WorkCard("HoloMusic", "A backend web scraping + data management service to archive official Hololive musics.", "/project2.png")}
        </div>
    );
}