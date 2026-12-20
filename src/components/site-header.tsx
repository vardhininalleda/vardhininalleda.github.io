import { sectionLabel, site } from "@/content/site";
import { linkedin, resumePdf } from "@/lib/resume";

const sectionLinks = site.sections;

export function SiteHeader() {
  return (
    <header className="page-width sticky top-0 z-30 border-b border-rule/90 bg-cotton/92 pt-[env(safe-area-inset-top,0px)] backdrop-blur-sm">
      <div className="flex min-h-14 items-center gap-2 py-2 sm:gap-3">
        <a
          href="#intro"
          translate="no"
          className="inline-flex min-h-11 shrink-0 items-center font-semibold whitespace-nowrap sm:[font-stretch:112%]"
        >
          {site.shortName}
        </a>

        <nav aria-label="Sections" className="min-w-0 flex-1 overflow-x-auto [scrollbar-width:none]">
          <ul className="flex w-max items-center gap-0 sm:w-auto sm:flex-wrap">
            {sectionLinks.map(({ id }) => (
              <li key={id} className="shrink-0">
                <a
                  href={`#${id}`}
                  className="inline-flex min-h-11 items-center whitespace-nowrap px-2 text-[0.9375rem] hover:underline hover:underline-offset-4 sm:px-3 sm:text-base"
                >
                  {sectionLabel(id)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <a
            href={linkedin.url}
            rel="me"
            className="hidden min-h-11 items-center px-2 hover:underline hover:underline-offset-4 md:inline-flex md:px-3"
          >
            {site.actions.linkedinShort}
          </a>
          <a
            href={resumePdf.href}
            target="_blank"
            rel="noopener"
            className="button button-secondary min-h-11 px-3 sm:px-4"
          >
            {site.actions.resumeShort}
            <span className="sr-only"> {site.actions.opensInNewTab}</span>
          </a>
        </div>
      </div>
    </header>
  );
}