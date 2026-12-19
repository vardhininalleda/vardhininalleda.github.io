import { site } from "@/content/site";

/** Document order of snap targets (hero first, then resume sections). */
export const SNAP_SECTION_IDS = ["intro", ...site.sections.map((section) => section.id)] as const;

export type SnapSectionId = (typeof SNAP_SECTION_IDS)[number];

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function headerScrollOffsetPx() {
  if (typeof window === "undefined") return 144;
  const value = getComputedStyle(document.documentElement).getPropertyValue("--site-header-offset").trim();
  const parsed = Number.parseFloat(value);
  return Number.isFinite(parsed) ? parsed : 144;
}

export function scrollToSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  target.scrollIntoView({
    behavior: prefersReducedMotion() ? "instant" : "smooth",
    block: "start",
  });
}

export function getCurrentSectionId(): SnapSectionId {
  const offset = headerScrollOffsetPx();
  let current: SnapSectionId = SNAP_SECTION_IDS[0];
  for (const id of SNAP_SECTION_IDS) {
    const element = document.getElementById(id);
    if (!element) continue;
    const top = element.getBoundingClientRect().top;
    if (top <= offset + 12) current = id;
  }
  return current;
}

export function getNextSectionId(current: SnapSectionId): SnapSectionId | null {
  const index = SNAP_SECTION_IDS.indexOf(current);
  if (index < 0 || index >= SNAP_SECTION_IDS.length - 1) return null;
  return SNAP_SECTION_IDS[index + 1];
}

export function nextSectionLabel(id: SnapSectionId) {
  if (id === "intro") return "Introduction";
  return site.sections.find((section) => section.id === id)?.label ?? id;
}