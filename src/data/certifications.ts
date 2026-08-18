export interface Certification {
  id: string;
  title: string;
  issuer: string;
  description: string;
  badge: string;
  topics: string[];
}

export const certificationsData: Certification[] = [
  {
    id: "nptel-cloud",
    title: "NPTEL — Cloud Computing",
    issuer: "NPTEL",
    description: "In-depth course covering cloud architecture models, virtualization, distributed storage systems, resource scheduling, and cloud security fundamentals.",
    badge: "Cloud & Infrastructure",
    topics: ["Cloud Architecture", "Virtualization", "Distributed Systems", "Resource Management"]
  },
  {
    id: "infosys-java",
    title: "Infosys — Java Foundation",
    issuer: "Infosys",
    description: "Foundational certification covering Java programming syntax, Object-Oriented Programming (OOP) design principles, exception handling, data structures, and algorithms.",
    badge: "Software Engineering",
    topics: ["Core Java", "OOP Design", "Data Structures", "Exception Handling"]
  },
  {
    id: "ciso-cybersecurity",
    title: "CISO — Introduction to Cybersecurity",
    issuer: "CISO",
    description: "Fundamental cybersecurity course focusing on network security basics, common attack vectors, cryptography principles, security policy frameworks, and system defense strategies.",
    badge: "Security",
    topics: ["Network Security", "Threat Identification", "Cryptography Basics", "System Defense"]
  }
];
