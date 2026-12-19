import type { ReactNode } from "react";
import { sectionLabel, site } from "@/content/site";

type SectionId = (typeof site.sections)[number]["id"];

export function Section({ id, children }: { id: SectionId; children: ReactNode }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-snap-section border-t border-rule py-10 sm:py-12 md:grid md:grid-cols-[9rem_minmax(0,1fr)] md:gap-8 md:py-14 lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-10 lg:py-16 xl:grid-cols-[14rem_minmax(0,1fr)]"
    >
      <h2 id={`${id}-title`} className="type-heading md:sticky md:top-[var(--site-header-offset)] md:self-start">
        {sectionLabel(id)}
      </h2>
      <div className="mt-6 min-w-0 md:mt-0">{children}</div>
    </section>
  );
}
