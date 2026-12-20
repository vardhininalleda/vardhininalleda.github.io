import type { Project } from "@/lib/resume";

// Hospital FAQ Chatbot and Real Estate AI Assistant moved onto the resume on 2026-12-20 (the gate in the
// resume workspace's facts.md was lifted). They now arrive through content/resume.json as `ownProjects`, so
// this list is empty to avoid rendering them twice in `[...demoProjects, ...ownProjects]`. Add a project here
// only if it should appear on the portfolio but not on the resume.
export const demoProjects: Project[] = [];
