// Copies Vardhini's GenAI resume from the private resume workspace into this public repo:
// content/resume.json without her email and phone, and a PDF whose contact line is LinkedIn and city only.
// Run it after every change to the resume. Override the workspace location with RESUME_DIR.
import { execFileSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import {
  findLeaks,
  genericPatterns,
  pdfName,
  privatePatterns,
  privateResumeFile,
  readJson,
  redactions,
  redactionsFile,
  resumeDir,
  resumeSlug,
  root,
} from "./guard.mjs";

const expectedPages = Number(process.env.EXPECTED_PAGES ?? 2);
const builder = path.join(resumeDir, ".claude/skills/tailored-resume/scripts/build_resume.py");
const cacheDir = path.join(root, ".cache");
const contentDir = path.join(root, "content");

function fail(message) {
  console.error(`sync stopped: ${message}`);
  process.exit(1);
}

if (!existsSync(privateResumeFile)) fail(`no resume at ${privateResumeFile}. Set RESUME_DIR to the resume workspace.`);
if (!redactions) fail(`no swap list at ${redactionsFile}.`);

const patterns = [...privatePatterns(), ...genericPatterns];
const assertClean = (text, where) => {
  const leaks = findLeaks(text, patterns);
  if (leaks.length) fail(`${where} still contains ${leaks.join(" and ")}. Add a swap to ${redactionsFile}.`);
};

const redact = (text) => redactions.replace.reduce((out, [from, to]) => out.split(from).join(to), text);
const redactDeep = (value) => {
  if (typeof value === "string") return redact(value);
  if (Array.isArray(value)) return value.map(redactDeep);
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, inner]) => [key, redactDeep(inner)]));
  }
  return value;
};

const resume = readJson(privateResumeFile);
delete resume.basics.email;
delete resume.basics.phone;
const publicResume = redactDeep(resume);
const json = `${JSON.stringify(publicResume, null, 2)}\n`;
assertClean(json, "content/resume.json");

const linkedin = publicResume.basics.profiles?.find((profile) => profile.network === "LinkedIn");
if (!linkedin?.url) fail("the resume has no LinkedIn profile, which is the site's only contact route.");

const lines = readFileSync(path.join(resumeDir, `${resumeSlug}.md`), "utf8").split("\n");
if (!lines[0].startsWith("# ")) fail("the resume Markdown doesn't start with the name heading.");
const contactIndex = lines.findIndex((line, index) => index > 0 && line.trim() !== "");
const { city, region } = publicResume.basics.location;
lines[contactIndex] = [linkedin.url.replace(/^https?:\/\/(www\.)?/, ""), `${city}, ${region}`].join(" | ");
const markdown = redact(lines.join("\n"));
assertClean(markdown, "the public resume Markdown");

mkdirSync(cacheDir, { recursive: true });
const markdownPath = path.join(cacheDir, "resume-public.md");
const cachedPdf = path.join(cacheDir, pdfName);
writeFileSync(markdownPath, markdown);

const report = execFileSync("python3", [builder, markdownPath, "--paper", "a4", "--check", "-o", cachedPdf], {
  encoding: "utf8",
});
const pages = Number(report.match(/^Pages: (\d+)/m)?.[1]);
if (pages !== expectedPages) fail(`the public PDF has ${pages} pages, expected ${expectedPages}.`);
const pdfText = report.split("--- extracted text")[1] ?? "";
if (pdfText.includes("install poppler-utils or pypdf")) fail("can't read the PDF text to check it. Run: pip install pypdf");
if (!pdfText.includes(linkedin.url.replace(/^https?:\/\/(www\.)?/, ""))) fail("the PDF text is missing the LinkedIn URL.");
assertClean(pdfText, "the public PDF");

mkdirSync(contentDir, { recursive: true });
copyFileSync(cachedPdf, path.join(root, "public", pdfName));
writeFileSync(path.join(contentDir, "resume.json"), json);
writeFileSync(path.join(contentDir, "resume-pdf.json"), `${JSON.stringify({ file: pdfName, pages }, null, 2)}\n`);

console.log(`Synced content/resume.json and public/${pdfName} (${pages} pages) from ${resumeDir}`);
