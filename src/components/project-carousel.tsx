"use client";

import { useCallback, useEffect, useId, useState } from "react";
import { site } from "@/content/site";
import { type Project, projectUrls, slugify } from "@/lib/resume";
import { linkLabel } from "./project-entry";

const copy = site.carousel;
const MAX_HIGHLIGHTS = 5;
const AUTO_ADVANCE_MS = 2500;

function projectKind(project: Project) {
  if (project.roles?.some((role) => /\bintern/i.test(role)) || /internship project/i.test(project.description ?? "")) {
    return copy.internship;
  }
  if (project.type === "academic") return copy.academic;
  if (project.type === "demo") return copy.demo;
  return null;
}

function projectSubtitle(project: Project) {
  if (project.description) return project.description;
  if (project.entity && project.roles?.[0]) return `${project.roles[0]} · ${project.entity}`;
  return project.entity ?? "";
}

function CarouselDot({
  active,
  label,
  onClick,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      aria-label={label}
      onClick={onClick}
      className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full"
    >
      <span
        className={`block h-2.5 w-2.5 rounded-full transition-colors duration-150 ${
          active ? "bg-turmeric" : "bg-ink-line"
        }`}
      />
    </button>
  );
}

export function ProjectCarousel({ projects }: { projects: Project[] }) {
  const [index, setIndex] = useState(0);
  const [animateSlides, setAnimateSlides] = useState(true);
  const [autoPlay, setAutoPlay] = useState(false);
  const [paused, setPaused] = useState(false);
  const regionId = useId();
  const total = projects.length;

  const go = useCallback(
    (delta: number) => {
      setIndex((current) => (current + delta + total) % total);
    },
    [total],
  );

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => {
      const reduced = media.matches;
      setAnimateSlides(!reduced);
      setAutoPlay(!reduced);
    };
    syncMotion();
    media.addEventListener("change", syncMotion);
    return () => media.removeEventListener("change", syncMotion);
  }, []);

  useEffect(() => {
    const onVisibility = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    if (!autoPlay || paused || total <= 1) return;
    const timer = window.setInterval(() => go(1), AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [autoPlay, paused, total, go, index]);

  if (total === 0) return null;

  const project = projects[index];
  const kind = projectKind(project);
  const urls = projectUrls(project);
  const highlights = project.highlights?.slice(0, MAX_HIGHLIGHTS) ?? [];

  return (
    <figure
      aria-labelledby={`${regionId}-caption`}
      aria-roledescription="carousel"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") go(-1);
        if (event.key === "ArrowRight") go(1);
      }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(document.hidden)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setPaused(document.hidden);
        }
      }}
      className="@container flex w-full min-w-0 flex-col overflow-hidden rounded-[6px] bg-ink p-4 text-cotton sm:p-6 md:min-h-[24rem] md:p-8"
    >
      <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
        <figcaption id={`${regionId}-caption`} className="type-small text-ink-muted">
          {copy.caption}
        </figcaption>
        <p className="type-small text-ink-muted sm:shrink-0" aria-live="polite">
          {`Project ${index + 1} ${copy.slideOf} ${total}`}
        </p>
      </div>

      <div
        key={project.name}
        className={`mt-4 flex min-h-0 flex-1 flex-col sm:mt-5 ${animateSlides ? "carousel-slide-in" : ""}`}
        aria-roledescription="slide"
        aria-label={project.name}
      >
        <div className="flex flex-wrap items-center gap-2 gap-y-1">
          <h2 className="type-title min-w-0 break-words text-cotton [font-stretch:106%]">{project.name}</h2>
          {kind && (
            <span className="rounded-[4px] bg-turmeric/15 px-2 py-0.5 type-small font-semibold text-turmeric">
              {kind}
            </span>
          )}
        </div>
        {projectSubtitle(project) && (
          <p className="type-small mt-2 break-words text-ink-muted">{projectSubtitle(project)}</p>
        )}

        {highlights.length > 0 && (
          <ul className="mt-4 max-h-[11.5rem] list-disc space-y-2 overflow-y-auto overscroll-contain pl-5 marker:text-turmeric sm:mt-5 sm:max-h-[13.5rem] md:max-h-none md:overflow-visible">
            {highlights.map((highlight) => (
              <li key={highlight} className="type-small break-words pl-1 text-cotton/95">
                {highlight}
              </li>
            ))}
          </ul>
        )}

        {project.keywords && project.keywords.length > 0 && (
          <p className="type-small mt-auto break-words pt-4 text-ink-muted sm:pt-5">
            <span className="font-semibold text-cotton">{copy.builtWith} </span>
            {project.keywords.join(", ")}
          </p>
        )}
      </div>

      {/* one 44px dot per project needs a row of its own; on narrower carousels the arrows and the counter cover it */}
      <div
        className="mt-4 -mb-2 hidden flex-wrap justify-center gap-0.5 @min-[20rem]:flex sm:mt-5"
        role="tablist"
        aria-label={copy.caption}
      >
        {projects.map((entry, dotIndex) => (
          <CarouselDot
            key={entry.name}
            active={dotIndex === index}
            label={entry.name}
            onClick={() => setIndex(dotIndex)}
          />
        ))}
      </div>

      <div className="mt-5 border-t border-ink-line/60 pt-4 sm:mt-6 @min-[20rem]:mt-0">
        {urls.length > 0 && (
          <div className="mb-3 flex flex-wrap gap-x-4 gap-y-2">
            {urls.map((url) => (
              <a
                key={url}
                href={url}
                className="type-small inline-flex min-h-11 items-center break-all text-cotton underline decoration-turmeric decoration-2 underline-offset-[0.25em] hover:text-turmeric focus-visible:outline-turmeric"
              >
                {url.includes("github.com") ? "GitHub" : linkLabel(project, url)}
              </a>
            ))}
          </div>
        )}
        <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <a
            href={`#${slugify(project.name)}`}
            className="type-small inline-flex min-h-11 items-center text-cotton underline decoration-turmeric decoration-2 underline-offset-[0.25em] hover:text-turmeric focus-visible:outline-turmeric"
          >
            {copy.readMore}
          </a>
          <div className="flex w-full items-center justify-between gap-1 sm:w-auto sm:justify-end sm:gap-2">
            <button
              type="button"
              onClick={() => go(-1)}
              className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-[4px] text-cotton shadow-[inset_0_0_0_1px_var(--color-ink-line)] hover:bg-ink-line/20 focus-visible:outline-turmeric"
              aria-label={copy.previous}
            >
              <span aria-hidden>←</span>
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-[4px] text-cotton shadow-[inset_0_0_0_1px_var(--color-ink-line)] hover:bg-ink-line/20 focus-visible:outline-turmeric"
              aria-label={copy.next}
            >
              <span aria-hidden>→</span>
            </button>
          </div>
        </div>
      </div>
    </figure>
  );
}