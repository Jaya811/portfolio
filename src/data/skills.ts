export interface SkillCategory {
  id: string;
  category: string;
  iconName: string;
  description: string;
  skills: {
    name: string;
    level?: string; // Optional tags like "Core", "Advanced", "Proficient" if needed, but NO fake percentages
    featured?: boolean;
  }[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    category: "Programming",
    iconName: "Code",
    description: "Core languages used for building software, data structures, and algorithms.",
    skills: [
      { name: "Java", featured: true },
      { name: "Python", featured: true },
      { name: "JavaScript", featured: true },
      { name: "TypeScript", featured: true },
      { name: "HTML" },
      { name: "CSS" }
    ]
  },
  {
    id: "frontend",
    category: "Frontend",
    iconName: "Layout",
    description: "Modern frameworks and styling tools for intuitive, responsive user interfaces.",
    skills: [
      { name: "React.js", featured: true },
      { name: "TypeScript", featured: true },
      { name: "Tailwind CSS", featured: true },
      { name: "Vite", featured: true }
    ]
  },
  {
    id: "backend",
    category: "Backend",
    iconName: "Server",
    description: "Server-side frameworks, architecture, and API design for scalable services.",
    skills: [
      { name: "Spring Boot", featured: true },
      { name: "Java", featured: true },
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "REST APIs", featured: true }
    ]
  },
  {
    id: "databases",
    category: "Databases",
    iconName: "Database",
    description: "Relational and NoSQL database management systems for reliable persistence.",
    skills: [
      { name: "MongoDB", featured: true },
      { name: "MySQL", featured: true },
      { name: "PostgreSQL" }
    ]
  },
  {
    id: "aiml",
    category: "AI / ML",
    iconName: "Sparkles",
    description: "Artificial intelligence concepts, natural language processing, and prompt design.",
    skills: [
      { name: "Machine Learning", featured: true },
      { name: "NLP", featured: true },
      { name: "OCR" },
      { name: "Prompt Engineering", featured: true },
      { name: "AI Application Development", featured: true }
    ]
  },
  {
    id: "tools",
    category: "Tools & Platforms",
    iconName: "Wrench",
    description: "Development environments, version control, API testing, and cloud platforms.",
    skills: [
      { name: "Git", featured: true },
      { name: "GitHub", featured: true },
      { name: "VS Code" },
      { name: "Eclipse" },
      { name: "Postman", featured: true },
      { name: "Firebase" },
      { name: "AWS" }
    ]
  }
];
