export default function Experiences() {
    const experiences = [
        {
            title: "Software Engineer II at Asurion",
            time: "2023 - 2024",
            description: "Led client launches and supported development for data allocation system, a centralized template-based service for Email and SMS notifications. Collaborated with cross-functional teams to gather requirements, design templates, and implement features to meet client's needs and ease of use across various teams."
        }, {
            title: "Software Engineer I at Asurion",
            time: "2022 - 2023",
            description: "Built and maintained web claim submission and management system used by clients and internal agents."
        }, {
            title: "Quality Assurance Intern at Asurion",
            time: "Summer 2022",
            description: "Similar to previous internship, I developed and maintained automated end-to-end testing framework using Puppeteer. Maintained test documentation and regression suites to support continuous integration and delivery."
        }, {
            title: "Quality Assurance Intern at Asurion",
            time: "Summer 2021",
            description: "Developed and maintained automated end-to-end testing framework using Selenium and Cucumber. Maintained test documentation and regression suites to support continuous integration and delivery."
        }
    ];

    function generateTimeline(experiences: Array<{ 
        title: string; 
        time: string; 
        description: string
    }>) {
        return(
            <ul className="timeline timeline-snap-icon max-md:timeline-compact timeline-vertical">
            {experiences.map((experience, index) => (
                <li key={index}>
                    {index > 0 ? <hr /> : null}
                    <div className="timeline-middle fill-orange-300">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5"
                    >
                        <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" />
                    </svg>
                    </div>
                    <div className={`${index % 2 === 0 ? "timeline-start md:text-end" : "timeline-end md:mb-10"}`}>
                        <time className="font-mono text-blue-400">{experience?.time}</time>
                        <div className="font-bold">{experience?.title}</div>
                        <div className="pt-2">{experience?.description}</div>
                    </div>
                    {index < experiences.length - 1 ? <hr /> : null}
                </li>
            ))}
            </ul>
        );
    }
    return (
        <div className="p-6 bg-stone-100 text-stone-900" id="experiences">
            <h2 className="text-lg font-bold pb-4">Experiences</h2>
            {generateTimeline(experiences)}
        </div>
    );
}