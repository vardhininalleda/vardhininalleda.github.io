import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

export const root = path.resolve(import.meta.dirname, "..");
export const resumeDir = path.resolve(root, process.env.RESUME_DIR ?? "../resume-enhancer");
export const resumeSlug = "shiva-naga-vardhini-nalleda-resume-genai-engineer";
export const pdfName = "Shiva-Naga-Vardhini-Nalleda-Resume.pdf";

export const readJson = (file) => JSON.parse(readFileSync(file, "utf8"));

export const privateResumeFile = path.join(resumeDir, `${resumeSlug}.json`);
// The swap list names the client, so it stays in the private workspace, never in this public repo.
export const redactionsFile = path.join(resumeDir, "portfolio-redactions.json");
export const redactions = existsSync(redactionsFile) ? readJson(redactionsFile) : null;

const escapeRegExp = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Patterns redactions.json forbids, plus PUBLIC_FORBID (a JSON array of regex sources) where CI sets it from a secret. */
export function forbiddenSources() {
  const fromEnv = process.env.PUBLIC_FORBID ? JSON.parse(process.env.PUBLIC_FORBID) : [];
  return [...new Set([...(redactions?.forbid ?? []), ...fromEnv])];
}

/** Exact values that must never be public. Her email and phone are only known where the private resume exists. */
export function privatePatterns() {
  const patterns = forbiddenSources().map((source, index) => ({
    label: `forbidden pattern ${index + 1}`,
    re: new RegExp(source, "i"),
  }));
  if (existsSync(privateResumeFile)) {
    const { email, phone } = readJson(privateResumeFile).basics;
    if (email) patterns.push({ label: "her email address", re: new RegExp(escapeRegExp(email), "i") });
    if (phone) {
      const national = phone.replace(/\D/g, "").slice(-10);
      patterns.push({ label: "her phone number", re: new RegExp(national.split("").join("[\\s().-]*")) });
    }
  }
  return patterns;
}

/** Any email or Indian mobile number. Only for text files: minified JavaScript is full of long digit runs. */
export const genericPatterns = [
  { label: "an email address", re: /[\w.+-]+@[\w-]+(?:\.[\w-]+)*\.[A-Za-z]{2,}\b/ },
  { label: "a phone number", re: /(?:\+91[\s-]*)?\b[6-9](?:[\s-]?\d){9}\b/ },
];

export const findLeaks = (text, patterns) => patterns.filter(({ re }) => re.test(text)).map(({ label }) => label);
