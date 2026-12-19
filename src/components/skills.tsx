import { Fragment } from "react";
import { resume } from "@/lib/resume";
import { Section } from "./section";

export function Skills() {
  return (
    <Section id="skills">
      <dl className="grid w-full max-w-[52rem] min-w-0 gap-x-6 gap-y-1 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-y-5 lg:grid-cols-[13rem_minmax(0,1fr)]">
        {resume.skills.map((group) => (
          <Fragment key={group.name}>
            <dt className="mt-4 font-semibold first:mt-0 md:mt-0">{group.name}</dt>
            <dd className="min-w-0 break-words">{group.keywords.join(", ")}</dd>
          </Fragment>
        ))}
      </dl>
    </Section>
  );
}
