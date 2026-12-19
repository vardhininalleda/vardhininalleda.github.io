import { sectionLabel, site } from "@/content/site";
import { linkedin, resume, resumePdf } from "@/lib/resume";

const sectionLinks = site.sections;

export function SiteHeader() {
  return (
    <header className="page-width sticky top-0 z-30 border-b border-rule/90 bg-cotton/92 pt-[env(safe-area-inset-top,0px)] backdrop-blur-sm">
      <div className="flex min-h-14 items-center justify-between gap-3 py-2 sm:min-h-16 sm:gap-4">
        <a
          href="#intro"
          translate="no"
          className="inline-flex min-h-11 min-w-0 shrink items-center font-semibold sm:[font-stretch:112%]"
        >
          <span className="truncate lg:hidden">{site.shortName}</span>
          <span className="hidden truncate lg:inline">{resume.basics.name}</span>
        </a>
        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <a
            href={linkedin.url}
            rel="me"
            className="hidden min-h-11 items-center px-2 hover:underline hover:underline-offset-4 sm:inline-flex sm:px-3"
          >
            {site.actions.linkedinShort}
          </a>
          <a href={resumePdf.href} download className="button button-secondary min-h-11 px-3 sm:px-4">
            {site.actions.resumeShort}
          </a>
        </div>
      </div>
      <nav aria-label="Sections" className="-mx-1 overflow-x-auto pb-2 [scrollbar-width:none] sm:-mx-2 lg:pb-3">
        <ul className="flex w-max min-w-full items-center gap-0 px-1 sm:px-2 lg:w-auto lg:flex-wrap lg:gap-x-1">
          {sectionLinks.map(({ id }) => (
            <li key={id} className="shrink-0">
              <a
                href={`#${id}`}
                className="inline-flex min-h-11 items-center whitespace-nowrap px-3 text-[0.9375rem] hover:underline hover:underline-offset-4 sm:text-base"
              >
                {sectionLabel(id)}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}