export default function Works() {
    return (
        <div className="p-4 bg-stone-900 text-stone-100">
            <h2 className="font-md py-6">Featured Projects</h2>
            <div className="card card-side bg-stone-100 text-stone-900 p-4 m-5 shadow-sm">
                <figure>
                    <img src="/project1.png" alt="Solaces Image" />
                </figure>
                <div className="card-body text-sm">
                    <h1 className="card-title">Solaces</h1>
                    <p className="">A music sharing media platform where users can discover, share, and connect through their favorite tunes.</p>
                    <div className="card-actions justify-end">
                        <button className="btn btn-primary bg-stone-700 border-stone-100">View Project</button>
                    </div>
                </div>
            </div>
        </div>
    );
}