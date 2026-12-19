import resumeData from "../../content/resume.json";
import pdfData from "../../content/resume-pdf.json";

// The subset of JSON Resume v1.0.0 the site renders. content/resume.json is written by `npm run sync`.
export interface Profile {
  network: string;
  username?: string;
  url: string;
}

export interface WorkEntry {
  name: string;
  position: string;
  startDate: string;
  endDate?: string;
  summary?: string;
  highlights?: string[];
}

export interface Project {
  name: string;
  description?: string;
  type?: string;
  entity?: string;
  roles?: string[];
  highlights?: string[];
  keywords?: string[];
  url?: string;
  urls?: string[];
}

export interface Resume {
  basics: {
    name: string;
    label: string;
    summary: string;
    location: { city: string; region: string; countryCode: string };
    profiles: Profile[];
  };
  work: WorkEntry[];
  education: { institution: string; area: string; studyType: string; startDate: string; endDate?: string }[];
  certificates: { name: string; issuer?: string }[];
  skills: { name: string; keywords: string[] }[];
  projects: Project[];
  meta?: { lastModified?: string };
}

export const resume: Resume = resumeData;

// en-US, because en-GB abbreviates September as "Sept" and the resume uses "Sep".
const monthYear = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "UTC" });

/** "2024-10" becomes "Oct 2024", the date style the resume uses. No date means the role is current. */
export function formatMonth(date?: string): string {
  if (!date) return "Present";
  const [year, month] = date.split("-").map(Number);
  return month ? monthYear.format(new Date(Date.UTC(year, month - 1))) : String(year);
}

export const formatRange = (start: string, end?: string) => `${formatMonth(start)} – ${formatMonth(end)}`;

export const projectUrls = (project: Project) => project.urls ?? (project.url ? [project.url] : []);

export const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

// JSON Resume has no internship type, so the resume marks them in the position title.
const isInternship = (entry: WorkEntry) => /\bintern/i.test(entry.position);
export const jobs = resume.work.filter((entry) => !isInternship(entry));
export const internships = resume.work.filter(isInternship);
export const currentJob = jobs.find((job) => !job.endDate);

/** Projects done for an employer are linked to the job by `entity`; the rest are listed on their own. */
export const projectsFor = (employer: string) => resume.projects.filter((project) => project.entity === employer);
const employers = new Set(resume.work.map((entry) => entry.name));
export const employerProjects = resume.projects.filter((project) => project.entity && employers.has(project.entity));
export const ownProjects = resume.projects.filter((project) => !project.entity || !employers.has(project.entity));

const linkedinProfile = resume.basics.profiles.find((profile) => profile.network === "LinkedIn");
if (!linkedinProfile) throw new Error("content/resume.json has no LinkedIn profile, the site's only contact route.");
export const linkedin = linkedinProfile;

const basePath = process.env.PAGES_BASE_PATH ?? "";
export const resumePdf = { href: `${basePath}/${pdfData.file}`, pages: pdfData.pages };

export const lastUpdated = resume.meta?.lastModified ? formatMonth(resume.meta.lastModified.slice(0, 7)) : undefined;
