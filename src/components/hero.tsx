import { site } from "@/content/site";
import { currentJob, formatMonth, linkedin, resume, resumePdf } from "@/lib/resume";
import { RoutingFigure } from "./routing-figure";

export function Hero() {
  const { name, label, location } = resume.basics;
  const [givenNames, surname] = [name.split(" ").slice(0, -1).join(" "), name.split(" ").at(-1)];

  return (
    <section aria-labelledby="intro-title" className="pt-10 pb-14 sm:pt-16 md:pb-20">
      <h1 id="intro-title" className="type-display" translate="no">
        <span className="block">{givenNames}</span> <span className="block">{surname}</span>
      </h1>

      <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
        <div className="max-w-[40rem]">
          <p className="type-heading">
            {label} in {location.city}
          </p>
          <p className="type-lead mt-4">{site.tagline}</p>
          {currentJob && (
            <p className="mt-4 text-muted">
              {currentJob.position} at {currentJob.name} since {formatMonth(currentJob.startDate)}
            </p>
          )}
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={resumePdf.href} download className="button button-primary">
              <span>
                {site.actions.downloadResume}{" "}
                <span className="font-normal">
                  (PDF<span className="hidden sm:inline">, {resumePdf.pages} pages</span>)
                </span>
              </span>
            </a>
            <a href={linkedin.url} rel="me" className="button button-secondary">
              {site.actions.linkedin}
            </a>
          </div>
        </div>
        <RoutingFigure />
      </div>
    </section>
  );
}
