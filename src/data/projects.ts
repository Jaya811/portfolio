export interface ProjectDetailModalData {
  overview: string;
  problem: string;
  solution: string;
  architecture: string;
  myContribution: string;
  challenges: string;
  outcome: string;
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  features: string[];
  technologies: string[];
  projectGoal: string;
  githubUrl: string;
  liveDemoUrl: string;
  badge: string;
  disclaimer?: string;
  modalDetails: ProjectDetailModalData;
}

export const projectsData: Project[] = [
  {
    id: "mental-health-care",
    title: "Suggestive Automated Mental Health Care Identification System",
    tagline: "Intelligent Mental Wellness & Support Platform",
    description: "An intelligent mental health support system designed to identify possible mental wellness concerns through user assessments and provide personalized suggestions, resources, and appropriate next-step guidance.",
    disclaimer: "Mental wellness support and identification platform designed for guidance and self-care assistance. Not intended as a medical diagnostic tool.",
    badge: "Full-Stack + AI / NLP",
    features: [
      "Mental health assessment modules",
      "Automated concern identification",
      "Personalized wellness suggestions",
      "AI-powered conversational support",
      "Stress and mood assessment tracking",
      "Relaxation and wellness activities",
      "User-friendly dashboard interface",
      "Secure authentication & privacy",
      "Multilingual support capability"
    ],
    technologies: [
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Spring Boot",
      "Java",
      "MongoDB",
      "REST APIs",
      "JWT Authentication",
      "AI/NLP"
    ],
    projectGoal: "To provide an accessible digital platform that helps users understand their mental wellness indicators and guides them toward suitable support and self-care resources.",
    githubUrl: "https://github.com/jayakumar-k/mental-health-care-system",
    liveDemoUrl: "#",
    modalDetails: {
      overview: "Designed and engineered an automated mental wellness assistant web application to assist users in self-assessing mood patterns, identifying potential wellness concerns early, and offering actionable self-care routines.",
      problem: "Many individuals hesitate or lack immediate access to basic mental wellness guidance and structured self-care routines, leading to unaddressed stress and burnout.",
      solution: "Developed an interactive web platform with structured mood/stress questionnaires, AI-assisted conversational guidance, and tailored relaxation resources.",
      architecture: "Decoupled architecture: React + Vite frontend for responsive UI, Spring Boot micro-services for backend business logic & user security, MongoDB for storing anonymous tracking data, integrated NLP modules for text sentiment analysis.",
      myContribution: "Architected the full-stack system, integrated JWT authentication, engineered the frontend user dashboard, and integrated sentiment analysis services.",
      challenges: "Ensuring zero medical jargon misinterpretation by tuning NLP prompt boundaries while maintaining user confidentiality and low latencies.",
      outcome: "Built a robust, user-friendly wellness assistant demonstrating practical AI integration within a secure Spring Boot microservices ecosystem."
    }
  },
  {
    id: "smart-bus-safety",
    title: "AI-Powered Smart Bus Safety & Passenger Assistance System",
    tagline: "IoT & Full-Stack Connected Transportation Safety",
    description: "A smart transportation safety platform designed to improve passenger safety by monitoring health parameters, passenger conditions, vehicle information, GPS location, and emergency situations through IoT technology and a web-based monitoring dashboard.",
    badge: "IoT + Full-Stack",
    features: [
      "Passenger safety monitoring",
      "Health parameter monitoring (pulse/temp)",
      "Emergency SOS trigger system",
      "Real-time GPS vehicle tracking",
      "Passenger monitoring & count tracking",
      "Driver safety & alertness monitoring",
      "Real-time monitoring dashboard",
      "Instant emergency alerts dispatch"
    ],
    technologies: [
      "ESP32",
      "IoT Sensors",
      "MAX30102",
      "MLX90614",
      "GPS",
      "Spring Boot",
      "Java",
      "MongoDB",
      "React.js"
    ],
    projectGoal: "To create a connected transportation safety system that enables faster awareness and response to passenger and vehicle-related emergencies.",
    githubUrl: "https://github.com/jayakumar-k/smart-bus-safety-system",
    liveDemoUrl: "#",
    modalDetails: {
      overview: "Integrated hardware IoT sensor modules with a centralized web dashboard to track vehicle coordinates, passenger vital indicators, and emergency SOS alerts in real time.",
      problem: "Public and private transit buses often lack automated emergency alert systems and real-time passenger vital monitoring during transit emergencies.",
      solution: "Combined ESP32 microcontrollers with MAX30102 pulse oximetry and MLX90614 contactless temperature sensors transmitting telemetry data to a Spring Boot backend and React monitoring dashboard.",
      architecture: "ESP32 microcontrollers post sensor metrics over HTTP/WebSockets to a Java Spring Boot backend, stored in MongoDB and rendered on a live React map dashboard.",
      myContribution: "Designed the Spring Boot backend REST endpoints, MongoDB data schema, web dashboard user interface, and sensor payload parser.",
      challenges: "Handling real-time telemetry updates cleanly on the web frontend without causing re-render performance drops.",
      outcome: "Successfully demonstrated end-to-end IoT sensor payload ingestion, emergency trigger processing, and live map position rendering."
    }
  },
  {
    id: "prompt-craft-ai",
    title: "PromptCraft AI — Prompt Engineering Assistant",
    tagline: "Intelligent Prompt Optimization & Workspace",
    description: "An AI-powered prompt engineering assistant designed to help users create, optimize, evaluate, and manage prompts for large language model applications.",
    badge: "AI Developer Tool",
    features: [
      "Interactive prompt editor",
      "Automated prompt optimization",
      "Prompt clarity & efficiency scoring",
      "Reusable prompt templates library",
      "Categorized prompt management",
      "AI-assisted improvement suggestions",
      "Secure user authentication",
      "Comprehensive user workspace dashboard"
    ],
    technologies: [
      "React.js",
      "Vite",
      "Tailwind CSS",
      "Spring Boot",
      "Java",
      "MongoDB",
      "JWT",
      "AI/NLP"
    ],
    projectGoal: "To help users improve the quality and structure of their prompts and make interactions with AI systems more effective.",
    githubUrl: "https://github.com/jayakumar-k/prompt-craft-ai",
    liveDemoUrl: "#",
    modalDetails: {
      overview: "A specialized web application for developers and prompt engineers to refine, benchmark, version, and structure prompts for modern LLM workflows.",
      problem: "Writing effective, hallucination-resistant prompts often requires manual trial-and-error without structured scoring or version control.",
      solution: "PromptCraft AI evaluates raw prompts using heuristic scoring algorithms and LLM suggestion models to recommend optimal context formatting, system roles, and guardrails.",
      architecture: "Vite + React frontend with Monaco/rich text prompt editing, Spring Boot API layer, JWT security, and LLM API integrations.",
      myContribution: "Built the full application UI, implemented prompt version history state management, and created backend prompt analysis endpoints.",
      challenges: "Designing intuitive UI scoring meters and fast suggestion previews for real-time prompt edits.",
      outcome: "Created a productive workspace tool that streamlines prompt refinement and workflow standardization."
    }
  }
];
