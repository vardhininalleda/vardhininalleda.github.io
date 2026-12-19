import { ownProjects } from "@/lib/resume";
import { ProjectEntry } from "./project-entry";
import { Section } from "./section";

export function Projects() {
  if (ownProjects.length === 0) return null;

  return (
    <Section id="projects">
      <div className="space-y-12">
        {ownProjects.map((project) => (
          <ProjectEntry key={project.name} project={project} headingLevel="h3" />
        ))}
      </div>
    </Section>
  );
}
