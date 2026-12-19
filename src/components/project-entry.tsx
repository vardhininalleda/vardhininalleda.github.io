import { type Project, slugify } from "@/lib/resume";

export function ProjectEntry({ project, headingLevel }: { project: Project; headingLevel: "h3" | "h4" }) {
  const Heading = headingLevel;
  const id = slugify(project.name);

  return (
    <article id={id} aria-labelledby={`${id}-title`} className="max-w-[44rem]">
      <Heading id={`${id}-title`} className="type-title">
        {project.name}
      </Heading>
      {project.description && <p className="mt-1 text-muted">{project.description}</p>}
      {project.highlights && project.highlights.length > 0 && (
        <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-madder">
          {project.highlights.map((highlight) => (
            <li key={highlight} className="pl-1">
              {highlight}
            </li>
          ))}
        </ul>
      )}
      {project.keywords && project.keywords.length > 0 && (
        <p className="type-small mt-4 text-muted">
          <span className="font-semibold text-ink">Built with </span>
          {project.keywords.join(", ")}
        </p>
      )}
      {project.url && (
        <a href={project.url} className="link mt-3 inline-flex min-h-11 items-center">
          {project.url.includes("github.com") ? "View the code on GitHub" : "View the project"}
        </a>
      )}
    </article>
  );
}
