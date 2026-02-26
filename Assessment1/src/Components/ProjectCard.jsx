export default function ProjectCard({ project, onOpen }) {
  const { title, description, tech, live, code } = project;

  return (
    <div className="card project">
      <h3>{title}</h3>
      <p className="muted">{description}</p>

      <div className="chips">
        {tech.map((t) => (
          <span className="chip" key={t}>
            {t}
          </span>
        ))}
      </div>

      <div className="row">
        <a className="btn ghost" href={live} target="_blank" rel="noreferrer">
          Live
        </a>
        <a className="btn ghost" href={code} target="_blank" rel="noreferrer">
          Code
        </a>
        <button className="btn primary" onClick={() => onOpen(title)}>
          Quick View
        </button>
      </div>
    </div>
  );
}