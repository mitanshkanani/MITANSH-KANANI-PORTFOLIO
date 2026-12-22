export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string;
  highlights: string[];
  technologies: string[];
}

export const experiences: Experience[] = [
  {
    company: "GOCO",
    role: "Co-Founder & Technical Lead",
    period: "January 2025 to now",
    description:
      "Leading the design and development of the GOCO programming language and its desktop IDE, from compiler internals and language features to the matchmaking backend and developer tooling.",
    highlights: [
      "Led a cross-functional team of 5 interns through a 3-month product expansion cycle, reviewing architectures and validating implementations merged via GitHub pull requests.",
      "Architected the 1-vs-1 matchmaking backend with Node.js, Sequelize and PostgreSQL on Supabase.",
      "Directed course-platform restructuring into three access tiers with question-level locking.",
    ],
    technologies: ["Electron.js", "JavaCC", "Node.js", "PostgreSQL", "Sequelize", "Supabase", "Vite"],
  },
  {
    company: "Rogue Code",
    role: "Software Developer Intern",
    period: "June to August 2024",
    description:
      "Built backend systems and data tooling during a summer internship, from scheduling algorithms to automated reporting.",
    highlights: [
      "Implemented a greedy algorithm with prompt engineering (using Claude AI for logic iteration) to build and optimize scheduling, achieving +62% efficiency gains via analysis of multi-dataset dry runs.",
      "Implemented an Excel data export feature via the xlsx library, reducing manual reporting by 80%.",
      "Developed backend functionality using Node.js and Express.js with RESTful APIs to support data editing and deletion.",
      "Worked with Firebase Realtime Database for dynamic data storage and retrieval.",
    ],
    technologies: ["Node.js", "Express.js", "Firebase", "Claude AI", "xlsx"],
  },
];
