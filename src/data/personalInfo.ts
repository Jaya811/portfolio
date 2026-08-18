export interface PersonalInfo {
  name: string;
  shortName: string;
  roleTitle: string;
  rotatingRoles: string[];
  college: string;
  degree: string;
  graduationYear: string;
  cgpa: string;
  primaryInterests: string;
  heroTagline: string;
  aboutParagraph1: string;
  aboutParagraph2: string;
  currentlyLearning: string[];
  socials: {
    github: string;
    linkedin: string;
    email: string;
  };
  resumeUrl: string;
}

export const personalInfo: PersonalInfo = {
  name: "K. Jayakumar",
  shortName: "JK",
  roleTitle: "Computer Science & Engineering Student",
  rotatingRoles: [
    "Full-Stack Developer",
    "AI Developer",
    "Software Developer",
    "Problem Solver"
  ],
  college: "V.S.B. Engineering College",
  degree: "B.E. Computer Science and Engineering",
  graduationYear: "2027",
  cgpa: "7.9/10",
  primaryInterests: "Full-Stack + AI",
  heroTagline: "Passionate about building practical software solutions using modern web technologies, artificial intelligence, and IoT.",
  aboutParagraph1: "I'm a Computer Science and Engineering student who enjoys turning ideas into working applications. I mainly work with Java, React, Spring Boot and MongoDB, while exploring AI, NLP and IoT through practical projects.",
  aboutParagraph2: "I enjoy learning by building, solving technical problems, and continuously improving my development skills through projects, internships and hackathons.",
  currentlyLearning: [
    "Advanced Java & Spring Boot",
    "Data Structures & Algorithms",
    "AI / NLP",
    "Cloud & AWS"
  ],
  socials: {
    github: "https://github.com/jayakumar-k",
    linkedin: "https://linkedin.com/in/jayakumar-k",
    email: "kumarjaya36338@gmail.com"
  },
  resumeUrl: "/resume.pdf"
};
