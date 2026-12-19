import { formatRange, jobs, projectsFor } from "@/lib/resume";
import { ProjectEntry } from "./project-entry";
import { Section } from "./section";

export function Experience() {
  return (
    <Section id="work">
      <div className="space-y-14">
        {jobs.map((job) => {
          const projects = projectsFor(job.name);
          return (
            <article key={`${job.name}-${job.startDate}`} aria-label={`${job.position}, ${job.name}`}>
              <h3 className="type-heading">{job.position}</h3>
              <div className="prose-width mt-1 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-x-6">
                <p className="type-title min-w-0 font-normal break-words">{job.name}</p>
                <p className="text-muted sm:shrink-0">{formatRange(job.startDate, job.endDate)}</p>
              </div>
              {job.summary && <p className="prose-width mt-4 break-words">{job.summary}</p>}
              {job.highlights && job.highlights.length > 0 && (
                <ul className="prose-width mt-4 list-disc space-y-2 break-words pl-5 marker:text-madder">
                  {job.highlights.map((highlight) => (
                    <li key={highlight} className="pl-1">
                      {highlight}
                    </li>
                  ))}
                </ul>
              )}
              {projects.length > 0 && (
                <div className="prose-width mt-8 space-y-10 border-l-2 border-rule pl-4 sm:mt-10 sm:space-y-12 sm:pl-8">
                  {projects.map((project) => (
                    <ProjectEntry key={project.name} project={project} headingLevel="h4" />
                  ))}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </Section>
  );
}
