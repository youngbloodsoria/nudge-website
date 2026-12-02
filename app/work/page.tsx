import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/data/homepage";

export default function WorkPage() {
  return (
    <>
      <Header />
      <main>
        <section className="dark-section pb-16 pt-40">
          <div className="container">
            <p className="eyebrow">Our Work</p>
            <h1 className="font-heading text-5xl md:text-6xl">Systems that create measurable results.</h1>
            <p className="mt-6 max-w-xl text-lg text-white/75">
              A few of the platforms, reports, and workflows we have built with our clients.
            </p>
          </div>
        </section>
        <section className="dark-section pb-24">
          <div className="container grid gap-6 md:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}