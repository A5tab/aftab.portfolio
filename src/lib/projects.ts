export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  problemSolved: string;
  image: string;
  techStack: string[];
  keyFeatures: string[];
  liveUrl: string;
  githubUrl: string;
  featured?: boolean;
  category: "AI Systems" | "Web Platform" | "Realtime" | "Social";
};

export const projects: Project[] = [
  {
    slug: "lessonix",
    title: "Lessonix",
    subtitle: "AI-powered learning platform",
    summary:
      "Adaptive education platform that personalizes learning paths using NLP and LLM-backed evaluation.",
    problemSolved:
      "Traditional learning products struggle to personalize pacing and assessment quality at scale.",
    image: "/projects/lessonix.svg",
    techStack: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Whisper",
      "Embeddings",
      "Docker",
      "PostgreSQL",
      "Microservices",
    ],
    keyFeatures: [
      "NLP + LLM pipeline for content understanding",
      "Adaptive quizzes with auto-grading",
      "Secure Docker-based code execution",
      "Scalable microservices architecture",
    ],
    liveUrl: "https://example.com/lessonix",
    githubUrl: "https://github.com/A5tab",
    featured: true,
    category: "AI Systems",
  },
  {
    slug: "techhive-ecommerce",
    title: "TechHive E-commerce",
    subtitle: "Full-stack e-commerce with payments",
    summary:
      "Conversion-focused commerce experience with robust admin tooling and maintainable backend APIs.",
    problemSolved:
      "Small commerce teams need one platform for catalog, checkout, and operations without fragmented tools.",
    image: "/projects/techhive.svg",
    techStack: [
      "MERN",
      "Node.js",
      "Express",
      "MongoDB",
      "React",
      "REST APIs",
      "Stripe",
    ],
    keyFeatures: [
      "Secure payment workflow",
      "Admin dashboard for inventory and orders",
      "RESTful backend with role-based access",
      "Search, filter, and recommendation-ready schema",
    ],
    liveUrl: "https://example.com/techhive",
    githubUrl: "https://github.com/A5tab",
    category: "Web Platform",
  },
  {
    slug: "sportz-realtime-app",
    title: "Sportz Real-Time App",
    subtitle: "Live sports updates with WebSockets",
    summary:
      "Low-latency event stream platform that delivers match updates and activity feeds in real time.",
    problemSolved:
      "Polling-based systems produce stale data and poor fan engagement for live sports products.",
    image: "/projects/sportz.svg",
    techStack: [
      "Next.js",
      "Node.js",
      "WebSockets",
      "Redis",
      "JWT",
      "Event-driven architecture",
    ],
    keyFeatures: [
      "WebSocket push for instant updates",
      "Event-driven message pipeline",
      "JWT auth with refresh-token rotation",
      "Scalable pub/sub processing",
    ],
    liveUrl: "https://example.com/sportz",
    githubUrl: "https://github.com/A5tab",
    category: "Realtime",
  },
  {
    slug: "mystery-message-extended",
    title: "MysteryMessageExtended",
    subtitle: "Anonymous messaging with AI suggestions",
    summary:
      "Anonymity-first messaging product enhanced with AI-generated prompt and reply assistance.",
    problemSolved:
      "Users struggle to start meaningful anonymous conversations without context-aware prompts.",
    image: "/projects/mystery.svg",
    techStack: ["Next.js", "TypeScript", "OpenAI API", "Tailwind CSS", "MongoDB"],
    keyFeatures: [
      "Anonymous inbox and session privacy",
      "AI suggestion engine for message drafting",
      "Moderation-aware submission flow",
      "Fast and responsive dashboard UI",
    ],
    liveUrl: "https://example.com/mystery",
    githubUrl: "https://github.com/A5tab",
    category: "AI Systems",
  },
  {
    slug: "weface-social-app",
    title: "WeFace Social App",
    subtitle: "Community-driven social platform",
    summary:
      "Social platform with secure auth, media uploads, and scalable feed mechanics for active communities.",
    problemSolved:
      "Early-stage social products need rapid feature velocity without compromising reliability.",
    image: "/projects/weface.svg",
    techStack: ["React", "Node.js", "Express", "MongoDB", "Cloudinary", "JWT"],
    keyFeatures: [
      "Authentication and profile lifecycle",
      "Cloudinary media processing pipeline",
      "Interactive feed and social actions",
      "Extensible backend for future features",
    ],
    liveUrl: "https://example.com/weface",
    githubUrl: "https://github.com/A5tab",
    category: "Social",
  },
];

export const projectFilters = [
  "All",
  "Featured",
  "AI Systems",
  "Web Platform",
  "Realtime",
  "Social",
] as const;

export type ProjectFilter = (typeof projectFilters)[number];

export function filterProjects(filter: ProjectFilter): Project[] {
  if (filter === "All") {
    return projects;
  }

  if (filter === "Featured") {
    return projects.filter((project) => project.featured);
  }

  return projects.filter((project) => project.category === filter);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
