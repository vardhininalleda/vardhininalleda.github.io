"use client";

import { useCallback, useEffect, useId, useState } from "react";
import { site } from "@/content/site";
import { type Project, slugify } from "@/lib/resume";

const copy = site.carousel;
const MAX_HIGHLIGHTS = 5;
const AUTO_ADVANCE_MS = 8000;

function projectUrls(project: Project) {
  return project.urls ?? (project.url ? [project.url] : []);
}

function projectKind(project: Project) {
  if (project.roles?.some((role) => /\bintern/i.test(role)) || /internship project/i.test(project.description ?? "")) {
    return copy.internship;
  }
  if (project.type === "academic") return copy.academic;
  return null;
}

function projectSubtitle(project: Project) {
  if (project.description) return project.description;
  if (project.entity && project.roles?.[0]) return `${project.roles[0]} · ${project.entity}`;
  return project.entity ?? "";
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
      className="flex min-h-[28rem] flex-col rounded-[6px] bg-ink p-6 text-cotton sm:min-h-[30rem] sm:p-8"
    >
      <div className="flex items-start justify-between gap-4">
        <figcaption id={`${regionId}-caption`} className="type-small text-ink-muted">
          {copy.caption}
        </figcaption>
        <p className="type-small shrink-0 text-ink-muted" aria-live="polite">
          {`Project ${index + 1} ${copy.slideOf} ${total}`}
        </p>
      </div>

      <div
        key={project.name}
        className={`mt-5 flex flex-1 flex-col ${animateSlides ? "carousel-slide-in" : ""}`}
        aria-roledescription="slide"
        aria-label={project.name}
      >
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="type-title text-cotton [font-stretch:106%]">{project.name}</h2>
          {kind && (
            <span className="rounded-[4px] bg-turmeric/15 px-2 py-0.5 type-small font-semibold text-turmeric">
              {kind}
            </span>
          )}
        </div>
        {projectSubtitle(project) && <p className="type-small mt-2 text-ink-muted">{projectSubtitle(project)}</p>}

        {highlights.length > 0 && (
          <ul className="mt-5 list-disc space-y-2 pl-5 marker:text-turmeric">
            {highlights.map((highlight) => (
              <li key={highlight} className="type-small pl-1 text-cotton/95">
                {highlight}
              </li>
            ))}
          </ul>
        )}

        {project.keywords && project.keywords.length > 0 && (
          <p className="type-small mt-auto pt-5 text-ink-muted">
            <span className="font-semibold text-cotton">{copy.builtWith} </span>
            {project.keywords.join(", ")}
          </p>
        )}
      </div>

      <div className="mt-6 border-t border-ink-line/60 pt-4">
        {urls.length > 0 && (
          <div className="mb-3 flex flex-wrap gap-x-4 gap-y-2">
            {urls.map((url) => (
              <a
                key={url}
                href={url}
                className="type-small inline-flex min-h-11 items-center text-cotton underline decoration-turmeric decoration-2 underline-offset-[0.25em] hover:text-turmeric focus-visible:outline-turmeric"
              >
                {url.includes("github.com") ? "GitHub" : new URL(url).hostname.replace(/^www\./, "")}
              </a>
            ))}
          </div>
        )}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <a
            href={`#${slugify(project.name)}`}
            className="type-small inline-flex min-h-11 items-center text-cotton underline decoration-turmeric decoration-2 underline-offset-[0.25em] hover:text-turmeric focus-visible:outline-turmeric"
          >
            {copy.readMore}
          </a>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => go(-1)}
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-[4px] text-cotton shadow-[inset_0_0_0_1px_var(--color-ink-line)] hover:bg-ink-line/20 focus-visible:outline-turmeric"
              aria-label={copy.previous}
            >
              <span aria-hidden>←</span>
            </button>
            <div className="flex gap-1.5" role="tablist" aria-label={copy.caption}>
              {projects.map((entry, dotIndex) => (
                <button
                  key={entry.name}
                  type="button"
                  role="tab"
                  aria-selected={dotIndex === index}
                  aria-label={entry.name}
                  onClick={() => setIndex(dotIndex)}
                  className={`h-2.5 min-h-0 min-w-2.5 rounded-full transition-colors duration-150 ${
                    dotIndex === index ? "bg-turmeric" : "bg-ink-line hover:bg-ink-muted"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => go(1)}
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-[4px] text-cotton shadow-[inset_0_0_0_1px_var(--color-ink-line)] hover:bg-ink-line/20 focus-visible:outline-turmeric"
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