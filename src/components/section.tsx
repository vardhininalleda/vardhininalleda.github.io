import type { ReactNode } from "react";
import { sectionLabel, site } from "@/content/site";

type SectionId = (typeof site.sections)[number]["id"];

export function Section({ id, children }: { id: SectionId; children: ReactNode }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="border-t border-rule py-12 md:grid md:grid-cols-[10rem_minmax(0,1fr)] md:gap-10 md:py-16 lg:grid-cols-[14rem_minmax(0,1fr)]"
    >
      <h2 id={`${id}-title`} className="type-heading md:sticky md:top-8 md:self-start">
        {sectionLabel(id)}
      </h2>
      <div className="mt-6 min-w-0 md:mt-0">{children}</div>
    </section>
  );
}
