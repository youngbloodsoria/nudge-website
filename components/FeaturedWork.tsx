import { ArrowRight } from "lucide-react";
import { projects } from "../data/homepage";
import { ProjectCard } from "./ProjectCard";

export function FeaturedWork() {
  return (
    <section id="work" className="work-section dark-section">
      <div className="container">
        <div className="work-heading">
          <div className="section-copy">
            <p className="eyebrow">Featured Work</p>
            <h2>
              Real systems for
              <br />
              real operations.
            </h2>
          </div>
          <a href="#contact" className="text-link">
            View all case studies
            <ArrowRight aria-hidden="true" size={17} />
          </a>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
