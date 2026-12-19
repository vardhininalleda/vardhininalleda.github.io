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
              <div className="mt-1 flex max-w-[44rem] flex-col gap-x-6 sm:flex-row sm:items-baseline sm:justify-between">
                <p className="type-title font-normal">{job.name}</p>
                <p className="text-muted sm:shrink-0">{formatRange(job.startDate, job.endDate)}</p>
              </div>
              {job.summary && <p className="mt-4 max-w-[44rem]">{job.summary}</p>}
              {job.highlights && job.highlights.length > 0 && (
                <ul className="mt-4 max-w-[44rem] list-disc space-y-2 pl-5 marker:text-madder">
                  {job.highlights.map((highlight) => (
                    <li key={highlight} className="pl-1">
                      {highlight}
                    </li>
                  ))}
                </ul>
              )}
              {projects.length > 0 && (
                <div className="mt-10 space-y-12 border-l-2 border-rule pl-5 sm:pl-8">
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
