import { projects } from "../data/homepage";

type Project = (typeof projects)[number];

function ProjectVisual({ type }: { type: Project["visual"] }) {
  if (type === "chart") {
    return (
      <div className="project-visual project-chart" aria-hidden="true">
        <span className="donut" />
        <svg viewBox="0 0 150 80">
          <path d="M8 66 C38 70, 42 34, 66 47 S102 66, 140 18" />
          <polyline points="122,18 140,18 140,36" />
        </svg>
      </div>
    );
  }

  if (type === "interface") {
    return (
      <div className="project-visual project-interface" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>
    );
  }

  return (
    <div className="project-visual project-network" aria-hidden="true">
      {Array.from({ length: 10 }, (_, index) => (
        <span key={index} />
      ))}
      <svg viewBox="0 0 160 120">
        <path d="M18 80 L54 38 L86 70 L124 24 L146 62" />
        <path d="M30 96 L86 70 L138 98" />
      </svg>
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <a href="#contact" className="project-card">
      <div>
        <p className="card-kicker">{project.category}</p>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
      </div>
      <ProjectVisual type={project.visual} />
      <div className="tag-row">
        {project.tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
    </a>
  );
}
