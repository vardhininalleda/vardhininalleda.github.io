import type { Project } from "@/lib/resume";

// Portfolio-only projects. They stay off the resume until Vardhini has walked through the code and
// confirmed them in the resume workspace's facts.md. Every claim must trace to the repo's README or code.
export const demoProjects: Project[] = [
  {
    name: "Hospital FAQ Chatbot",
    description: "MediCare Assistant, an AI receptionist for a fictional multi-speciality hospital",
    type: "demo",
    highlights: [
      "Answers questions about doctors, departments, timings, visiting hours, insurance and diagnostics in English, Telugu and Hindi, in a full-screen chat with streaming replies.",
      "Grounds every answer in a typed knowledge base of 107 documents (26 doctors, 13 departments, 47 FAQs) retrieved with BM25 search, and says plainly when something isn't in it.",
      "Sends emergency and self-harm messages straight to a fixed safety reply with a Call 112 button, without calling the model, and declines requests for diagnoses or doses.",
      "Shows doctor and department cards picked by code from the data rather than by the model, plus suggested follow-up questions after each answer.",
      "Falls back from Gemini to Groq or a local Ollama model, then to FAQ search when no model answers; 113 Vitest unit and API tests.",
    ],
    keywords: ["Next.js 16", "React 19", "TypeScript", "Google Gemini", "BM25 retrieval", "Zod", "Tailwind CSS", "Vitest"],
    urls: ["https://hospital-faq-chatbot.vercel.app", "https://github.com/vardhininalleda/hospital-faq-chatbot"],
  },
  {
    name: "Real Estate AI Assistant",
    description: "Vanabhoomi Estates, a fictional gated plotted community near Hyderabad",
    type: "demo",
    highlights: [
      "Marketing site for a 180-plot gated community with plot sizes and pricing, amenities, location and connectivity, approvals and a site-visit section, all labelled as demo data.",
      "Floating AI chatbot that answers visitor questions on pricing, location, loans, amenities, approvals and site visits from an in-repo knowledge base, and lists the sections it used.",
      "Its prompt forbids invented prices, approvals or RERA numbers, and the bot hands off to the sales team when the knowledge base has no answer.",
      "Runs on Google Gemini or Groq behind one provider interface, with keyword retrieval by default and optional Gemini embedding search over an in-memory index.",
      "Still answers from the knowledge base without an AI key; Zod validation and per-IP rate limiting guard the chat endpoint, with 17 Vitest tests.",
    ],
    keywords: ["Next.js 16", "React 19", "TypeScript", "Google Gemini", "Groq", "Zod", "Tailwind CSS", "Vitest"],
    urls: ["https://real-estate-ai-assistant-jade.vercel.app", "https://github.com/vardhininalleda/real-estate-ai-assistant"],
  },
];
