import type { CSSProperties } from "react";
import { site } from "@/content/site";

const copy = site.figure;
// The system has 4–5 agents: four drawn solid, the fifth dashed. The middle one is the pick.
const agentSlots = [0, 1, 2, 3, 4];
const picked = 2;
const at = (ms: number) => ({ "--route-delay": `${ms}ms` }) as CSSProperties;

export function RoutingFigure() {
  return (
    <figure aria-labelledby="route-caption" className="rounded-[6px] bg-ink p-6 text-cotton sm:p-8">
      <figcaption id="route-caption" className="route-fade type-small text-ink-muted" style={at(0)}>
        {copy.caption}
      </figcaption>

      <ol className="mt-6 flex flex-col items-center text-center">
        <li className="route-step" style={at(60)}>
          <span className="inline-flex min-h-11 items-center rounded-[4px] px-4 shadow-[inset_0_0_0_1px_var(--color-ink-line)]">
            {copy.query}
          </span>
        </li>

        <li className="flex w-full flex-col items-center">
          <span aria-hidden className="route-line block h-6 w-0.5 bg-turmeric" style={at(240)} />
          <div className="route-step w-full max-w-[22rem] rounded-[4px] bg-cotton px-4 py-3 text-ink" style={at(340)}>
            <p className="font-semibold [font-stretch:106%]">{copy.supervisor}</p>
            <p className="type-small mt-1 text-muted">{copy.newRequest}</p>
            <p className="type-small text-muted">{copy.followUp}</p>
          </div>
        </li>

        <li className="flex w-full flex-col items-center">
          <span aria-hidden className="route-line block h-6 w-0.5 bg-turmeric" style={at(540)} />
          <div aria-hidden className="relative w-full max-w-[22rem]">
            <span className="route-rail absolute inset-x-[10%] top-0 h-px bg-ink-line" style={at(640)} />
            <div className="grid grid-cols-5">
              {agentSlots.map((slot) => (
                <div key={slot} className="route-fade flex flex-col items-center px-1" style={at(700)}>
                  <span className={`block h-4 ${slot === picked ? "w-0.5 bg-turmeric" : "w-px bg-ink-line"}`} />
                  <span
                    className={`relative block h-10 w-full rounded-[4px] border ${
                      slot === agentSlots.length - 1 ? "border-dashed" : "border-solid"
                    } border-ink-line`}
                  >
                    {slot === picked && (
                      <span className="route-pick absolute -inset-px rounded-[4px] bg-turmeric" style={at(880)} />
                    )}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <p className="route-fade type-small mt-3 text-ink-muted" style={at(700)}>
            {copy.agents}
          </p>
          <p className="sr-only">{copy.agentsForScreenReaders}</p>
        </li>
      </ol>

      <div className="route-fade mt-6 border-t border-ink-line/60 pt-4 type-small" style={at(1000)}>
        <p className="text-ink-muted">{copy.note}</p>
        <a
          href="#supervisor-agent"
          className="mt-2 inline-flex min-h-11 items-center text-cotton underline decoration-turmeric decoration-2 underline-offset-[0.25em] hover:text-turmeric focus-visible:outline-turmeric"
        >
          {copy.link}
        </a>
      </div>
    </figure>
  );
}
