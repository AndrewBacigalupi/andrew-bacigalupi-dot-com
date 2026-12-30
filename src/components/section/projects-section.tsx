import { ProjectCard } from "@/components/project-card";
import { DATA } from "@/data/resume";


export default function ProjectsSection() {
    return (
      <section id="projects">
        <div className="flex min-h-0 flex-col gap-y-8">
          <div className="flex flex-col gap-y-4 items-center justify-center">
            <div className="flex items-center w-full">
                <div>
                  <h2 className="text-xl font-bold">Projects</h2>
                </div>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 max-w-[800px] mx-auto auto-rows-fr">
            {DATA.projects.map((project, id) => (
              <div key={project.title} className="h-full">
                <ProjectCard
                  href={project.href}
                  key={project.title}
                  title={project.title}
                  description={project.description}
                  dates={project.dates}
                  tags={project.technologies}
                  image={project.image}
                  video={project.video}
                  links={project.links}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
}

