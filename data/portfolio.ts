/**
 * Central portfolio content & configuration populated from Abhinandan Kumar Singh's resume.
 * Frontend-heavy positioning across profile, skills, and experience; AI is scoped strictly to InterviewAI.
 */

export type ProjectVisualType = "account" | "chat" | "interview";

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  category: string;
  year: string;
  visual: ProjectVisualType;
  metrics: string;
  stack: string[];
  summary: string;
  featuredFull?: boolean;
  architecture: {
    frontend: string;
    backend: string;
    infrastructure: string;
  };
  highlights: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export interface SkillGroup {
  label: string;
  description: string;
  items: string[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export const PROFILE = {
  name: "Abhinandan Kumar Singh",
  initials: "AKS",
  role: "Frontend & Full Stack Developer",
  location: "Noida, India · Open to Remote",
  availability: "2.5+ years frontend & full-stack experience",
  headline: "Crafting fast, accessible interfaces and scalable web applications.",
  bio: "Frontend-focused Full Stack Developer with 2.5+ years of experience building scalable web applications using React.js, Next.js, TypeScript, and Vue.js. Skilled in reusable design systems, state architecture, WCAG 2.2 AA accessibility, and runtime performance optimization.",
  email: "singhabhinandan634@gmail.com",
  phone: "+91 77048 89455",
  socials: [
    { label: "GitHub", href: "https://github.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
  ],
  education: {
    degree: "B.Tech in Information Technology",
    institution: "Dr APJ Abdul Kalam Technical University",
    location: "Lucknow, Uttar Pradesh",
    period: "08/2019 — 06/2023",
  },
  copyrightYear: "2026",
} as const;

export const PROJECTS: Project[] = [
  {
    slug: "interview-ai",
    title: "InterviewAI",
    tagline: "AI-powered interview preparation platform with resume PDF parsing & tailored question generation",
    category: "Full-Stack & AI Capstone · Next.js",
    year: "2025",
    visual: "interview",
    metrics: "Resume PDF Parsing · AI Question Generation · Clerk + Prisma + Supabase",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "AI / LLM",
      "Clerk",
      "Prisma",
      "PostgreSQL",
      "Supabase",
    ],
    summary:
      "Developed an end-to-end AI-powered interview preparation platform using Next.js, TypeScript, and Tailwind CSS that parses candidate resume PDFs, extracts structured profile data, and generates automated interview questions backed by Clerk authentication and a PostgreSQL database.",
    featuredFull: true,
    architecture: {
      frontend:
        "Built with Next.js, TypeScript, and Tailwind CSS featuring a clean resume upload flow, structured candidate profile preview, and interactive practice UI.",
      backend:
        "Implemented server-side resume PDF parsing, structured candidate information extraction using AI, and automated interview question generation.",
      infrastructure:
        "Integrated authentication and relational persistence using Clerk, Prisma ORM, and PostgreSQL hosted on Supabase.",
    },
    highlights: [
      "Developed an AI-powered interview preparation platform using Next.js, TypeScript, and Tailwind CSS.",
      "Implemented resume PDF parsing and structured candidate information extraction using AI.",
      "Built an automated interview question generation system based on extracted resume data.",
      "Integrated authentication and PostgreSQL database using Clerk, Prisma, and Supabase.",
    ],
    liveUrl: "https://example.com/interview-ai",
    repoUrl: "https://github.com",
  },
  {
    slug: "account-management-app",
    title: "Account Management Application",
    tagline: "Accessible multi-factor account portal with dark & light themes",
    category: "Frontend · UI & Accessibility",
    year: "2024",
    visual: "account",
    metrics: "MFA security flows · Persistent dark/light theming",
    stack: ["React.js", "Next.js", "TypeScript", "REST APIs", "Theming"],
    summary:
      "Built a scalable account management interface using React.js and Next.js with reusable UI components, multi-factor authentication (MFA) flows, and accessible dark/light theme support.",
    architecture: {
      frontend:
        "Reusable, scalable React.js & Next.js component library with persistent dark/light theming and consistent accessibility patterns.",
      backend:
        "REST API integration for multi-factor authentication (MFA) verification, account settings workflows, and live profile updates.",
      infrastructure:
        "Systematic UI, functional, and integration debugging to ensure predictable dynamic state updates and cross-browser stability.",
    },
    highlights: [
      "Developed an account management application using React.js and Next.js with reusable and scalable UI components.",
      "Implemented multi-factor authentication (MFA) user flows to strengthen account security and protect access.",
      "Built and maintained dark and light theme support ensuring consistent UI and accessibility across every view.",
      "Integrated REST APIs for account workflows, handling dynamic data updates, frontend state, and UI bug resolution.",
    ],
  },
  {
    slug: "realtime-chat-app",
    title: "Real-Time Chat Application",
    tagline: "High-concurrency Next.js messaging UI with debounced smart reply bar",
    category: "Frontend · Real-Time UI",
    year: "2025",
    visual: "chat",
    metrics: "1k+ daily active users · 60% fewer API requests",
    stack: ["Next.js", "React.js", "TypeScript", "API Routes", "Debouncing"],
    summary:
      "Architected and built a real-time Next.js chat interface serving 1k+ daily active users with a debounced quick-reply bar, rolling message context state, and responsive interaction design.",
    architecture: {
      frontend:
        "Responsive Next.js & React messaging UI with custom debouncing that triggers suggestion requests only when new messages arrive.",
      backend:
        "Next.js API routes managing rolling 5-message conversation context, request validation, and secure server-side integration.",
      infrastructure:
        "Reduced unnecessary network calls by 60% through client-side debouncing and clean state synchronization.",
    },
    highlights: [
      "Architected and built a real-time chat application using Next.js serving 1k+ daily active users.",
      "Designed a custom debouncing mechanism that fires contextual reply requests only on new incoming messages, cutting API calls by 60%.",
      "Managed rolling conversation history (last 5 messages) cleanly in frontend state and Next.js API routes.",
      "Delivered a crisp 3-chip quick-reply bar that keeps keyboard and mobile messaging fluid without layout shifts.",
    ],
    liveUrl: "https://example.com/chat-app",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: "Frontend & UI Engineering",
    description:
      "Component libraries, WCAG 2.2 AA accessibility, and responsive interface architecture.",
    items: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Vue.js",
      "SvelteKit",
      "Tailwind CSS",
      "WCAG 2.2 AA & ARIA",
      "Design Systems",
    ],
  },
  {
    label: "State, Performance & Testing",
    description:
      "Predictable client state, bundle optimization, and automated frontend testing.",
    items: [
      "Redux Toolkit",
      "Zustand",
      "TanStack / React Query",
      "Context API",
      "Code Splitting & Lazy Loading",
      "Testing Library",
      "Vitest",
      "Jest",
      "Webpack",
    ],
  },
  {
    label: "Backend, Data & Cloud",
    description:
      "API integration, relational schemas, auth flows, and reliable CI/CD delivery.",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "Prisma ORM",
      "Supabase / PostgreSQL",
      "MySQL",
      "Clerk Auth",
      "AWS (ECS, EC2, S3, Lambda)",
      "Docker & GitHub Actions",
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    period: "May 2025 — July 2026",
    role: "Software Engineer",
    company: "Vanilla Networks Private Limited",
    location: "Kerala",
    summary:
      "Led frontend accessibility compliance and component architecture for a SvelteKit UI library while delivering low-latency, interactive web interfaces.",
    highlights: [
      "Audited and enhanced ARIA compliance across a SvelteKit component library to meet WCAG 2.2 AA accessibility standards.",
      "Implemented deterministic focus management, keyboard navigation patterns, and ARIA live regions for screen-reader announcements across shared UI components.",
      "Built responsive search and conversational web interfaces engineered for sub-2-second response times and smooth frontend state updates.",
      "Collaborated on automated document-processing workflows that kept customer-facing knowledge views fast and accurate.",
    ],
    stack: ["SvelteKit", "TypeScript", "WCAG 2.2 AA", "ARIA", "Focus Management"],
  },
  {
    period: "Dec 2023 — Feb 2025",
    role: "Frontend Developer",
    company: "Excellence Technologies",
    location: "Noida",
    summary:
      "Built reusable UI design systems, tuned runtime bundle performance, and partnered with product teams to ship features faster.",
    highlights: [
      "Built reusable UI components and design systems, reducing development time by 35% through component reuse.",
      "Optimized application performance by 25% through code splitting, lazy loading, and component-level refactoring.",
      "Collaborated with PMs and tech leads to streamline sprints, reducing delivery timelines by 20%.",
    ],
    stack: ["React.js", "Next.js", "TypeScript", "Design Systems", "Code Splitting"],
  },
];
