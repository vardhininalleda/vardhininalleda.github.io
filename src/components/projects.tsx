import { demoProjects } from "@/content/demo-projects";
import { ownProjects } from "@/lib/resume";
import { ProjectEntry } from "./project-entry";
import { Section } from "./section";

const projects = [...demoProjects, ...ownProjects];

export function Projects() {
  if (projects.length === 0) return null;

  return (
    <Section id="projects">
      <div className="space-y-12">
        {projects.map((project) => (
          <ProjectEntry key={project.name} project={project} headingLevel="h3" />
        ))}
      </div>
    </Section>
  );
}
