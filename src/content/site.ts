// Copy that isn't in the resume. Every factual claim here must trace back to content/resume.json,
// and Vardhini approves changes before they're published.
export const site = {
  url: "https://vardhininalleda.github.io",
  title: "Shiva Naga Vardhini Nalleda, Generative AI Engineer",
  description:
    "Generative AI Engineer in Hyderabad, building LLM applications in Python: an enterprise AI chatbot on Azure OpenAI and a multi-agent supervisor system.",
  tagline:
    "I build LLM applications in Python: an enterprise AI chatbot on Azure OpenAI, and a supervisor agent that sends each query to the right task-specific agent.",
  shortName: "Vardhini Nalleda",
  sections: [
    { id: "work", label: "Work" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
    { id: "internships", label: "Internships" },
    { id: "certifications", label: "Certifications" },
    { id: "education", label: "Education" },
  ],
  navSections: ["work", "projects", "skills"],
  actions: {
    viewResume: "View resume",
    resumeShort: "Resume (PDF)",
    opensInNewTab: "(opens in a new tab)",
    linkedin: "LinkedIn profile",
    linkedinShort: "LinkedIn",
    skip: "Skip to content",
    nextSection: "Next section",
    liveDemo: "Live demo",
    githubCode: "View the code on GitHub",
  },
  carousel: {
    caption: "Projects",
    previous: "Previous project",
    next: "Next project",
    readMore: "Read about this project",
    slideOf: "of",
    internship: "Internship project",
    academic: "Academic project",
    demo: "Portfolio demo",
    builtWith: "Built with",
  },
} as const;

export const sectionLabel = (id: (typeof site.sections)[number]["id"]) =>
  site.sections.find((section) => section.id === id)!.label;
