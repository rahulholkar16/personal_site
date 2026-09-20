export const SITE = {
  name: "rahulpal.dev",
  title: "Rahul Pal — Full Stack Developer / AI Agent Developer",
  description:
    "Full Stack Developer and AI Agent Developer building web applications and AI-powered systems with Next.js, React, Node.js, Python, LangChain, and LangGraph.",
  url: "https://rahulpal.dev",
  email: "dev.rahul.code@gmail.com",
  cv: "/cv",
  ogImage: "/images/og-image.jpg",
} as const

export const SOCIALS = [
  {
    name: "GitHub",
    url: "https://github.com/rahulholkar16",
    label: "GitHub profile",
  },
  {
    name: "LinkedIn",
    url: "https://linkedin.com/in/rahulpal01",
    label: "LinkedIn profile",
  },
] as const

export const EXPERIENCE = [
  {
    role: "Full Stack Developer Intern",
    company: "CloudTrain Global",
    period: "June 2026 – Aug. 2026",
    description:
      "Developed 2 responsive landing pages using Next.js and reusable React components for consistent UI implementation. Optimized images across the Next.js codebase and resolved a routing issue to improve page performance and application reliability.",
    bullets: [
      "Developed 2 responsive landing pages using Next.js and reusable React components for consistent UI implementation.",
      "Optimized images across the Next.js codebase and resolved a routing issue to improve page performance and application reliability.",
    ],
  },
] as const

export type Project = {
  name: string
  description: string
  bullets?: string[]
  url: string
  sourceUrl?: string
  tech: string[]
  status?: string
}

export const PROJECTS: Project[] = [
  {
    name: "Repo Mind",
    description:
      "Built a Python-based AI system to index and analyze 1000+ source files through a multi-stage processing pipeline. Implemented a RAG pipeline with Pinecone and LangChain/LangGraph to retrieve relevant code context and stream AI-generated responses.",
    bullets: [
      "Built a Python-based AI system to index and analyze 1000+ source files through a multi-stage processing pipeline.",
      "Implemented a RAG pipeline with Pinecone and LangChain/LangGraph to retrieve relevant code context and stream AI-generated responses.",
    ],
    url: "https://repo-mind-rose.vercel.app/dashboard",
    sourceUrl: "https://github.com/rahulholkar16",
    tech: [
      "Next.js",
      "Python",
      "FastAPI",
      "LangGraph",
      "Groq",
      "Pinecone",
      "PostgreSQL",
    ],
    status: "Ongoing",
  },
  {
    name: "Code Master",
    description:
      "Developed a coding platform with PostgreSQL-backed workflows, role-based authentication, problem filtering, and online code execution. Integrated Redis and BullMQ for asynchronous job processing, improving application responsiveness under concurrent workloads.",
    bullets: [
      "Developed a coding platform with PostgreSQL-backed workflows, role-based authentication, problem filtering, and online code execution.",
      "Integrated Redis and BullMQ for asynchronous job processing, improving application responsiveness under concurrent workloads.",
    ],
    url: "https://github.com/rahulholkar16/Code-Master",
    sourceUrl: "https://github.com/rahulholkar16/Code-Master",
    tech: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Docker",
      "Redis",
      "BullMQ",
    ],
    status: "2026",
  },
  {
    name: "AI Quiz App",
    description:
      "Built an automated quiz-generation backend that generated 100+ quizzes, evaluated submissions automatically, and tracked user progress through API-driven workflows.",
    bullets: [
      "Built an automated quiz-generation backend that generated 100+ quizzes, evaluated submissions automatically, and tracked user progress through API-driven workflows.",
    ],
    url: "https://ai-quiz-frontend-red.vercel.app/",
    tech: ["Node.js", "Express.js", "MongoDB", "Gemini API", "JWT"],
    status: "2025",
  },
  {
    name: "Mind Vault",
    description:
      "Developed a productivity application with JWT authentication, RBAC, and 500+ notes, focusing on reliable API performance and database operations.",
    bullets: [
      "Developed a productivity application with JWT authentication, RBAC, and 500+ notes, focusing on reliable API performance and database operations.",
    ],
    url: "https://mindvault-kappa.vercel.app/",
    tech: [
      "React.js",
      "Node.js",
      "MongoDB",
      "TypeScript",
      "Tailwind CSS",
      "JWT",
    ],
    status: "2026",
  },
  {
    name: "Path Shala",
    description:
      "Engineered a learning management platform with role-based workflows, search, filtering, authentication, and cloud-based file handling.",
    bullets: [
      "Engineered a learning management platform with role-based workflows, search, filtering, authentication, and cloud-based file handling.",
    ],
    url: "https://pathshal-fr.onrender.com/",
    tech: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Cloudinary",
    ],
    status: "2025",
  },
]

export const CV_SKILLS = [
  {
    label: "Languages",
    items: ["JavaScript", "TypeScript", "Python", "Java"],
  },
  {
    label: "Frontend",
    items: ["HTML", "CSS", "React.js", "Next.js", "Tailwind CSS", "Shadcn UI"],
  },
  {
    label: "Backend",
    items: ["Node.js", "Express.js", "FastAPI", "REST APIs"],
  },
  {
    label: "AI/ML",
    items: ["LangChain", "LangGraph", "RAG", "Vector Databases", "Agentic AI"],
  },
  {
    label: "Databases",
    items: ["MongoDB", "PostgreSQL", "MySQL", "Redis", "Prisma ORM", "Pinecone"],
  },
  {
    label: "State & Validation",
    items: ["Zustand", "Zod", "TanStack Query"],
  },
  {
    label: "Developer Tools",
    items: ["Git", "GitHub", "Docker"],
  },
  {
    label: "Core Concepts",
    items: [
      "Data Structures & Algorithms (DSA)",
      "Object-Oriented Programming (OOP)",
      "Computer Networks",
    ],
  },
] as const

export const CV_EDUCATION = [
  {
    title: "Bachelor of Technology in Computer Science & Engineering",
    institution: "Accurate Institute of Management & Technology",
    location: "Noida, Uttar Pradesh",
    period: "2023 – Present",
  },
] as const

export const ACHIEVEMENTS = [
  {
    title: "Hackathon Team Lead (SIH)",
    description:
      "Led cross-functional teams in the Smart India Hackathon, driving product ideation, technical execution, and live demos under time-constrained environments.",
  },
  {
    title: "Open Source Contributor",
    description:
      "Actively contribute to open-source repositories on GitHub, aligning with industry best practices.",
  },
  {
    title: "Public Speaker",
    description:
      "Presented technical projects and architecture decisions to academic panels and peer audiences.",
  },
] as const
