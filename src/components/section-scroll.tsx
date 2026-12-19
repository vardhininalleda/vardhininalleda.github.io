"use client";

import { useCallback, useEffect, useState } from "react";
import { site } from "@/content/site";
import {
  getCurrentSectionId,
  getNextSectionId,
  nextSectionLabel,
  prefersReducedMotion,
  scrollToSection,
  type SnapSectionId,
} from "@/lib/scroll-sections";

function isSamePageHashLink(anchor: HTMLAnchorElement) {
  const href = anchor.getAttribute("href");
  if (!href || !href.startsWith("#") || href.length < 2) return false;
  const url = new URL(anchor.href, window.location.href);
  return url.pathname === window.location.pathname && url.search === window.location.search;
}

export function SectionScrollEnhancer() {
  const [currentId, setCurrentId] = useState<SnapSectionId>("intro");
  const nextId = getNextSectionId(currentId);

  const syncCurrent = useCallback(() => {
    setCurrentId(getCurrentSectionId());
  }, []);

  useEffect(() => {
    const frame = requestAnimationFrame(syncCurrent);
    window.addEventListener("scroll", syncCurrent, { passive: true });
    window.addEventListener("resize", syncCurrent);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", syncCurrent);
      window.removeEventListener("resize", syncCurrent);
    };
  }, [syncCurrent]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const anchor = (event.target as Element | null)?.closest("a");
      if (!anchor || !isSamePageHashLink(anchor)) return;
      const hash = anchor.getAttribute("href")!.slice(1);
      if (!hash || !document.getElementById(hash)) return;
      event.preventDefault();
      scrollToSection(hash);
      if (history.replaceState) history.replaceState(null, "", `#${hash}`);
      requestAnimationFrame(syncCurrent);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [syncCurrent]);

  if (!nextId) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-20 flex justify-center px-4 pb-[max(1rem,env(safe-area-inset-bottom,0px))] sm:justify-end sm:px-6">
      <button
        type="button"
        className="button button-secondary pointer-events-auto min-h-11 max-w-[min(100%,20rem)] px-4 shadow-[0_4px_24px_rgba(28,35,64,0.12)]"
        onClick={() => {
          scrollToSection(nextId);
          requestAnimationFrame(() => {
            setTimeout(syncCurrent, prefersReducedMotion() ? 0 : 450);
          });
        }}
      >
        <span className="truncate">{site.actions.nextSection}</span>
        <span className="hidden font-normal text-muted sm:inline"> ({nextSectionLabel(nextId)})</span>
      </button>
    </div>
  );
}