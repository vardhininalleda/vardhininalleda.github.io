import { demoProjects } from "@/content/demo-projects";
import { site } from "@/content/site";
import { currentJob, employerProjects, formatMonth, linkedin, ownProjects, resume, resumePdf } from "@/lib/resume";
import { ProjectCarousel } from "./project-carousel";

const carouselProjects = [...employerProjects, ...demoProjects, ...ownProjects];

export function Hero() {
  const { name, label, location } = resume.basics;
  const [givenNames, surname] = [name.split(" ").slice(0, -1).join(" "), name.split(" ").at(-1)];

  return (
    <section id="intro" aria-labelledby="intro-title" className="scroll-snap-section pt-8 pb-12 sm:pt-12 sm:pb-16 md:pb-20">
      <div className="grid min-w-0 gap-8 sm:gap-10 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:items-start md:gap-8 lg:gap-10 xl:gap-12">
        <div className="min-w-0 w-full">
          <h1 id="intro-title" className="type-display-hero" translate="no">
            <span className="block">{givenNames}</span>
            <span className="block">{surname}</span>
          </h1>
          <p className="type-heading mt-6 sm:mt-8">
            {label} in {location.city}
          </p>
          <p className="type-lead mt-4">{site.tagline}</p>
          {currentJob && (
            <p className="mt-4 text-muted">
              {currentJob.position} at {currentJob.name} since {formatMonth(currentJob.startDate)}
            </p>
          )}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href={resumePdf.href} target="_blank" rel="noopener" className="button button-primary w-full sm:w-auto">
              {site.actions.viewResume}
              <span className="sr-only"> {site.actions.opensInNewTab}</span>
            </a>
            <a href={linkedin.url} rel="me" className="button button-secondary w-full sm:w-auto">
              {site.actions.linkedin}
            </a>
          </div>
        </div>
        <div className="min-w-0 w-full lg:sticky lg:top-[var(--site-header-offset)] lg:self-start">
          <ProjectCarousel projects={carouselProjects} />
        </div>
      </div>
    </section>
  );
}