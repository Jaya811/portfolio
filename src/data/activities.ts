export interface ActivityCategory {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  tags: string[];
}

export const activitiesData: ActivityCategory[] = [
  {
    id: "hackathons",
    title: "Hackathon Projects",
    subtitle: "Collaborative & Time-bound Engineering",
    description: "Showcasing active participation in technical project development and hackathon-oriented solution building, turning innovative ideas into practical proof-of-concept prototypes.",
    iconName: "Trophy",
    tags: ["Rapid Prototyping", "Teamwork", "Problem Solving", "Full-Stack MVP"]
  },
  {
    id: "tech-projects",
    title: "Technical Projects",
    subtitle: "Multidisciplinary Software Systems",
    description: "Highlighting hands-on practical project work involving modern web full-stack architectures, AI/NLP integration, IoT sensor hardware interfacing, and structured databases.",
    iconName: "Layers",
    tags: ["Full-Stack Dev", "Artificial Intelligence", "IoT Telemetry", "Web Applications", "Databases"]
  }
];
