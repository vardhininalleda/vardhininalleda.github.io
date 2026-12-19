import { sectionLabel, site } from "@/content/site";
import { linkedin, resume, resumePdf } from "@/lib/resume";

export function SiteHeader() {
  return (
    <header className="page-width flex items-center justify-between gap-4 py-3">
      <a
        href="#top"
        translate="no"
        className="inline-flex min-h-11 items-center font-semibold whitespace-nowrap sm:[font-stretch:112%]"
      >
        <span className="lg:hidden">{site.shortName}</span>
        <span className="hidden lg:inline">{resume.basics.name}</span>
      </a>
      <div className="flex items-center gap-1 whitespace-nowrap sm:gap-2">
        <nav aria-label="Sections" className="hidden md:block">
          <ul className="flex items-center">
            {site.navSections.map((id) => (
              <li key={id}>
                <a href={`#${id}`} className="inline-flex min-h-11 items-center px-3 hover:underline hover:underline-offset-4">
                  {sectionLabel(id)}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a href={linkedin.url} rel="me" className="hidden min-h-11 items-center px-3 hover:underline hover:underline-offset-4 sm:inline-flex">
          {site.actions.linkedinShort}
        </a>
        <a href={resumePdf.href} download className="button button-secondary min-h-11 px-3 sm:px-4">
          {site.actions.resumeShort}
        </a>
      </div>
    </header>
  );
}
