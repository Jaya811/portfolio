export interface EducationItem {
  id: string;
  degree: string;
  field: string;
  institution: string;
  graduationYear: string;
  cgpa: string;
  status: string;
  highlights: string[];
}

export const educationData: EducationItem[] = [
  {
    id: "vsb-be-cse",
    degree: "B.E. Computer Science and Engineering",
    field: "Computer Science & Engineering",
    institution: "V.S.B. Engineering College",
    graduationYear: "2027 (Expected)",
    cgpa: "7.9/10",
    status: "Currently Pursuing",
    highlights: [
      "Core coursework in Data Structures & Algorithms, Object-Oriented Programming, Database Management Systems, Operating Systems, Computer Networks, and Software Engineering.",
      "Special focus on Full-Stack Application Development, AI/NLP integration, and IoT-driven solutions.",
      "Active participation in technical project development and hackathons."
    ]
  }
];
