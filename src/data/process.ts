export interface ProcessStep {
  index: string;
  phase: string;
  title: string;
  description: string;
  focus: string[];
}

export const processSteps: ProcessStep[] = [
  {
    index: "01",
    phase: "DISCOVER",
    title: "Understand the Business",
    description:
      "Understand the business, audience, objectives, and challenges so every decision starts from clarity rather than guesswork.",
    focus: ["Audience mapping", "Current site review", "Goal alignment"],
  },
  {
    index: "02",
    phase: "STRATEGIZE",
    title: "Architect the Growth Plan",
    description:
      "Develop the appropriate website, SEO, and digital growth strategy tailored to how your customers search, evaluate, and enquire.",
    focus: ["Information architecture", "Search & content plan", "Conversion path"],
  },
  {
    index: "03",
    phase: "CREATE",
    title: "Design, Build & Optimize",
    description:
      "Design, develop, test, and optimize the digital experience with clean code, responsive layouts, and intentional motion.",
    focus: ["Custom UI design", "Performance-first build", "Cross-device QA"],
  },
  {
    index: "04",
    phase: "GROW",
    title: "Launch & Refine Continuously",
    description:
      "Launch, monitor performance, and identify opportunities for improvement as real visitor behaviour shapes the next iteration.",
    focus: ["Technical launch checks", "Performance tracking", "Ongoing refinement"],
  },
];
