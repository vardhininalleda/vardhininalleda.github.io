// Runs after `next build`. Fails if anything that will be published contains her email, her phone number
// or a forbidden pattern, or if the LinkedIn link (the site's only contact route) is missing.
// Labels never print the pattern itself: CI logs of a public repo are public.
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import {
  findLeaks,
  forbiddenSources,
  genericPatterns,
  pdfName,
  privatePatterns,
  privateResumeFile,
  readJson,
  root,
} from "./guard.mjs";

const outDir = path.join(root, "out");
const textFile = /\.(html|txt|json|xml|webmanifest|svg)$/;
const exact = privatePatterns();
const problems = [];

if (!existsSync(outDir)) {
  console.error("check-public: no out/ folder. Run `npm run build` first.");
  process.exit(1);
}
if (!existsSync(privateResumeFile)) {
  console.log("check-public: private resume not found, so checking generic email and phone shapes, not her exact details.");
}
if (forbiddenSources().length === 0) {
  console.warn("check-public: no forbidden patterns. Locally they come from the resume workspace; in CI, set the PUBLIC_FORBID secret.");
}

const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });

const check = (label, text, { generic }) => {
  const leaks = findLeaks(text, generic ? [...exact, ...genericPatterns] : exact);
  if (leaks.length) problems.push(`${label} contains ${leaks.join(" and ")}`);
};

const files = walk(outDir).filter((file) => !file.endsWith(".pdf") && !/\.(woff2?|ico|png|jpe?g)$/.test(file));
for (const file of files) {
  check(path.relative(root, file), readFileSync(file, "utf8"), { generic: textFile.test(file) });
}
check("content/resume.json", readFileSync(path.join(root, "content/resume.json"), "utf8"), { generic: true });

const pdf = path.join(outDir, pdfName);
if (!existsSync(pdf)) {
  problems.push(`out/${pdfName} is missing. Run \`npm run sync\`.`);
} else {
  let pdfText;
  try {
    pdfText = execFileSync(
      "python3",
      ["-c", "import sys; from pypdf import PdfReader; print('\\n'.join(p.extract_text() or '' for p in PdfReader(sys.argv[1]).pages))", pdf],
      { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] },
    );
  } catch {
    problems.push("can't read the PDF text to check it. Run: pip install pypdf");
  }
  if (pdfText !== undefined) check(`out/${pdfName} (text)`, pdfText, { generic: true });
}

const { profiles } = readJson(path.join(root, "content/resume.json")).basics;
const linkedin = profiles?.find((profile) => profile.network === "LinkedIn")?.url;
const html = readFileSync(path.join(outDir, "index.html"), "utf8");
if (!linkedin || !html.includes(`href="${linkedin}"`)) problems.push("out/index.html has no link to her LinkedIn profile");

if (problems.length) {
  console.error(`check-public failed. Nothing here is safe to publish:\n- ${problems.join("\n- ")}`);
  process.exit(1);
}
console.log(`check-public: ${files.length + 2} files clean, LinkedIn link present.`);
