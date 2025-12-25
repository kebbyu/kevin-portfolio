export default function Experiences(props: {
  experiences: Array<{
    title: string;
    time: string;
    description: string;
  }>;
}) {
  const experiences = props.experiences;

  function generateTimeline(
    experiences: Array<{
      title: string;
      time: string;
      description: string;
    }>
  ) {
    return (
      <ul className="timeline timeline-snap-icon max-md:timeline-compact timeline-vertical">
        {experiences.map((experience, index) => (
          <li key={index}>
            {index > 0 ? <hr /> : null}
            <div className="timeline-middle fill-orange-300">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5">
                <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" />
              </svg>
            </div>
            <div
              className={`${
                index % 2 === 0
                  ? "timeline-start md:text-end"
                  : "timeline-end"
              }`}
            >
              <time className="font-mono text-blue-400">
                {experience?.time}
              </time>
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
    <div className="p-6 bg-stone-100 text-stone-900 border-b-2 border-dashed border-stone-400" id="experiences">
      <h2 className="text-lg font-bold pb-4">Experiences</h2>
      {generateTimeline(experiences)}
    </div>
  );
}
