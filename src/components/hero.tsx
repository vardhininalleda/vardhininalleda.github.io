import { site } from "@/content/site";
import { currentJob, formatMonth, linkedin, resume, resumePdf } from "@/lib/resume";
import { ProjectCarousel } from "./project-carousel";

export function Hero() {
  const { name, label, location } = resume.basics;
  const [givenNames, surname] = [name.split(" ").slice(0, -1).join(" "), name.split(" ").at(-1)];

  return (
    <section aria-labelledby="intro-title" className="pt-8 pb-12 sm:pt-12 sm:pb-16 md:pb-20">
      <h1 id="intro-title" className="type-display" translate="no">
        <span className="block">{givenNames}</span> <span className="block">{surname}</span>
      </h1>

      <div className="mt-8 grid min-w-0 gap-8 sm:mt-10 sm:gap-10 lg:mt-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-start lg:gap-12 xl:gap-16">
        <div className="prose-width min-w-0">
          <p className="type-heading">
            {label} in {location.city}
          </p>
          <p className="type-lead mt-4">{site.tagline}</p>
          {currentJob && (
            <p className="mt-4 text-muted">
              {currentJob.position} at {currentJob.name} since {formatMonth(currentJob.startDate)}
            </p>
          )}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href={resumePdf.href} download className="button button-primary w-full sm:w-auto">
              {site.actions.downloadResume}
            </a>
            <a href={linkedin.url} rel="me" className="button button-secondary w-full sm:w-auto">
              {site.actions.linkedin}
            </a>
          </div>
        </div>
        <div className="min-w-0 lg:sticky lg:top-36 lg:self-start">
          <ProjectCarousel projects={resume.projects} />
        </div>
      </div>
    </section>
  );
}
