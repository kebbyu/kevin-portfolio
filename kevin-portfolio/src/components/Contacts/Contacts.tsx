export default function Contacts(props: { email: string; linkedin: string }) {
  return (
    <div id="contacts" className="p-6 bg-stone-100 text-stone-900">
      <h2 className="text-lg font-bold pb-4">Contact Me</h2>
      <p>
        If you'd like to get in touch, feel free to reach out via email at{" "}
        <a href={`mailto:${props.email}`} className="underline">
          {props.email}
        </a>{" "}
        or message me on{" "}
        <a href={props.linkedin} target="_blank" className="underline">
          LinkedIn
        </a>
        !
      </p>
    </div>
  );
}
