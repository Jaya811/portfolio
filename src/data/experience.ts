export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location?: string;
  period?: string; // Left omitted/clean as exact dates were not specified
  type: string;
  highlights: string[];
  skillsUsed: string[];
}

export const experiencesData: ExperienceItem[] = [
  {
    id: "pumo-internship",
    role: "Frontend Developer Intern",
    company: "Pumo Technovation",
    type: "Internship",
    highlights: [
      "Worked on frontend development for user-centric web platforms.",
      "Built responsive web interfaces adhering to modern UI/UX design standards.",
      "Practiced real-world development workflows, code structuring, and component modularity.",
      "Improved practical web development skills through hands-on feature implementations.",
      "Worked with modern web development concepts, state management, and API integrations."
    ],
    skillsUsed: ["Frontend Development", "Web Interfaces", "Modern Web Concepts", "Responsive Design"]
  }
];
