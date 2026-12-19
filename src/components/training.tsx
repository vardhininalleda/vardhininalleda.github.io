import { formatRange, internships, projectsFor, resume } from "@/lib/resume";
import { ProjectEntry } from "./project-entry";
import { Section } from "./section";

export function Internships() {
  if (internships.length === 0) return null;

  return (
    <Section id="internships">
      <ul className="max-w-[44rem] space-y-8">
        {internships.map((entry) => (
          <li key={`${entry.position}-${entry.startDate}`}>
            <h3 className="type-title">{entry.position}</h3>
            <p className="mt-1 text-muted">
              {entry.name}, <span className="whitespace-nowrap">{formatRange(entry.startDate, entry.endDate)}</span>
            </p>
            {entry.highlights?.map((highlight) => (
              <p key={highlight} className="mt-2">
                {highlight}
              </p>
            ))}
            {projectsFor(entry.name).length > 0 && (
              <div className="mt-6 space-y-10 border-l-2 border-rule pl-5 sm:pl-8">
                {projectsFor(entry.name).map((project) => (
                  <ProjectEntry key={project.name} project={project} headingLevel="h4" />
                ))}
              </div>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Certifications() {
  if (resume.certificates.length === 0) return null;

  return (
    <Section id="certifications">
      <ul className="grid max-w-[52rem] gap-x-10 gap-y-3 sm:grid-cols-2">
        {resume.certificates.map((certificate) => (
          <li key={certificate.name}>
            {certificate.name}
            {certificate.issuer && <span className="block type-small text-muted">{certificate.issuer}</span>}
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Education() {
  if (resume.education.length === 0) return null;

  return (
    <Section id="education">
      <ul className="space-y-6">
        {resume.education.map((entry) => (
          <li key={`${entry.institution}-${entry.startDate}`}>
            <h3 className="type-title">
              {entry.studyType}, {entry.area}
            </h3>
            <p className="mt-1">{entry.institution}</p>
            <p className="text-muted">{formatRange(entry.startDate, entry.endDate)}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
