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
    downloadResume: "Download resume",
    resumeShort: "Resume (PDF)",
    linkedin: "LinkedIn profile",
    linkedinShort: "LinkedIn",
    skip: "Skip to content",
  },
  figure: {
    caption: "How the Supervisor Agent routes a query",
    query: "User query",
    supervisor: "Supervisor agent",
    newRequest: "New request: picks the most suitable agent",
    followUp: "Follow-up: reuses the agent already assigned",
    agents: "Task-specific agents (4–5)",
    agentsForScreenReaders: "The supervisor sends the query to one of 4 to 5 task-specific agents.",
    note: "Session state is kept in Redis, and routing history is logged.",
    link: "Read about the project",
  },
} as const;

export const sectionLabel = (id: (typeof site.sections)[number]["id"]) =>
  site.sections.find((section) => section.id === id)!.label;
