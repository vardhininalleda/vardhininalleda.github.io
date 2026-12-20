import { site } from "@/content/site";
import { lastUpdated, linkedin, resume, resumePdf } from "@/lib/resume";

export function SiteFooter() {
  return (
    <footer className="border-t border-rule">
      <div className="page-width flex flex-col gap-4 py-8 pb-[max(2rem,env(safe-area-inset-bottom,0px))] sm:flex-row sm:items-center sm:justify-between">
        <p className="min-w-0 font-semibold break-words [font-stretch:112%]" translate="no">
          {resume.basics.name}
        </p>
        <ul className="flex min-w-0 flex-wrap items-center gap-x-4 gap-y-2 sm:gap-x-6">
          <li>
            <a href={linkedin.url} rel="me" className="link inline-flex min-h-11 items-center">
              {site.actions.linkedin}
            </a>
          </li>
          <li>
            <a href={resumePdf.href} target="_blank" rel="noopener" className="link inline-flex min-h-11 items-center">
              {site.actions.viewResume}
              <span className="sr-only"> {site.actions.opensInNewTab}</span>
            </a>
          </li>
          {lastUpdated && <li className="text-muted">Updated {lastUpdated}</li>}
        </ul>
      </div>
    </footer>
  );
}
