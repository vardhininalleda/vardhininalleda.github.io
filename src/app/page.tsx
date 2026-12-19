import { Experience } from "@/components/experience";
import { Hero } from "@/components/hero";
import { Projects } from "@/components/projects";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Skills } from "@/components/skills";
import { SectionScrollEnhancer } from "@/components/section-scroll";
import { Certifications, Education, Internships } from "@/components/training";
import { site } from "@/content/site";
import { currentJob, linkedin, resume } from "@/lib/resume";

const { name, label, location } = resume.basics;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name,
  url: site.url,
  jobTitle: label,
  description: site.description,
  address: {
    "@type": "PostalAddress",
    addressLocality: location.city,
    addressRegion: location.region,
    addressCountry: location.countryCode,
  },
  sameAs: [linkedin.url],
  ...(currentJob && { worksFor: { "@type": "Organization", name: currentJob.name } }),
  alumniOf: resume.education.map((entry) => ({ "@type": "CollegeOrUniversity", name: entry.institution })),
};

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="button button-primary sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-10 focus:px-5"
      >
        {site.actions.skip}
      </a>
      <div id="top">
        <SiteHeader />
      </div>
      <main id="main" className="page-width min-w-0 overflow-x-clip">
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <Internships />
        <Certifications />
        <Education />
      </main>
      <SiteFooter />
      <SectionScrollEnhancer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
