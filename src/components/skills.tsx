import { Fragment } from "react";
import { resume } from "@/lib/resume";
import { Section } from "./section";

export function Skills() {
  return (
    <Section id="skills">
      <dl className="grid max-w-[52rem] gap-x-8 gap-y-1 sm:grid-cols-[13rem_minmax(0,1fr)] sm:gap-y-5">
        {resume.skills.map((group) => (
          <Fragment key={group.name}>
            <dt className="mt-4 font-semibold first:mt-0 sm:mt-0">{group.name}</dt>
            <dd>{group.keywords.join(", ")}</dd>
          </Fragment>
        ))}
      </dl>
    </Section>
  );
}
