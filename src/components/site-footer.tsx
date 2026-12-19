import { site } from "@/content/site";
import { lastUpdated, linkedin, resume, resumePdf } from "@/lib/resume";

export function SiteFooter() {
  return (
    <footer className="border-t border-rule">
      <div className="page-width flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-semibold [font-stretch:112%]" translate="no">
          {resume.basics.name}
        </p>
        <ul className="flex flex-wrap items-center gap-x-6">
          <li>
            <a href={linkedin.url} rel="me" className="link inline-flex min-h-11 items-center">
              {site.actions.linkedin}
            </a>
          </li>
          <li>
            <a href={resumePdf.href} download className="link inline-flex min-h-11 items-center">
              {site.actions.downloadResume} (PDF)
            </a>
          </li>
          {lastUpdated && <li className="text-muted">Updated {lastUpdated}</li>}
        </ul>
      </div>
    </footer>
  );
}
