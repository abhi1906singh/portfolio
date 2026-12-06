/**
 * Central portfolio content & configuration for Abhinandan Kumar Singh.
 * - GitHub links point to https://github.com/abhi1906singh (update per-project repoUrl/liveUrl when published).
 * - Replace `resumeUrl: "/resume"` with `"/resume.pdf"` if you add a static PDF at `public/resume.pdf`.
 */

export type ProjectVisualType = "account" | "chat" | "interview";

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  category: string;
  year: string;
  visual: ProjectVisualType;
  screenshot?: string;
  metrics: string;
  stack: string[];
  summary: string;
  featuredFull?: boolean;
  architecture: {
    frontend: string;
    backend: string;
    infrastructure: string;
  };
  contributions: string[];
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
  availability: "2.5+ years production frontend experience",
  headline: "Crafting accessible, high-performance interfaces and scalable web apps.",
  bio: "Frontend-focused Full Stack Developer with 2.5+ years of production experience across SvelteKit, React.js, Vue.js, and Next.js—specializing in WCAG 2.2 AA accessibility, reusable component libraries, and frontend performance optimization.",
  email: "singhabhinandan634@gmail.com",
  phone: "+91 77048 89455",
  resumeUrl: "/resume",
  githubUrl: "https://github.com/abhi1906singh",
  socials: [
    { label: "GitHub", href: "https://github.com/abhi1906singh" },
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
    tagline:
      "AI-powered interview preparation platform with resume PDF parsing & tailored question generation",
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
      "Built an end-to-end interview preparation platform using Next.js, TypeScript, and Tailwind CSS. Candidates upload a resume PDF, review extracted structured skills and experience, and practice tailored technical interview questions persisted per user account.",
    featuredFull: true,
    architecture: {
      frontend:
        "Next.js App Router + TypeScript + Tailwind CSS UI covering PDF upload validation, structured profile review, and interactive question-by-question sessions.",
      backend:
        "Server-side PDF text extraction and AI parsing pipeline converting unstructured resume content into structured JSON schemas for targeted question generation.",
      infrastructure:
        "Clerk authentication protecting user routes, paired with Prisma ORM and PostgreSQL hosted on Supabase to persist resumes and generated question sets.",
    },
    contributions: [
      "Designed and built the complete Next.js, TypeScript, and Tailwind CSS frontend flow from PDF upload to interactive practice sessions.",
      "Implemented server-side resume PDF parsing and structured candidate information extraction using AI.",
      "Built the automated interview question generation pipeline conditioned on parsed skills, projects, and role context.",
      "Integrated user authentication and relational persistence using Clerk, Prisma ORM, and Supabase PostgreSQL.",
    ],
    liveUrl: "https://interview-ai-chi-five.vercel.app/",
    repoUrl: "https://github.com/abhi1906singh/InterviewAI",
  },
  {
    slug: "account-management-app",
    title: "Account Management Application",
    tagline: "Accessible multi-factor account portal with dark & light themes",
    category: "Frontend · UI & Security",
    year: "2024",
    visual: "account",
    metrics: "MFA verification UI · Persistent light/dark theme tokens",
    stack: ["React.js", "Next.js", "TypeScript", "REST APIs", "Theming"],
    summary:
      "Built a modular account management interface in React.js and Next.js featuring reusable form primitives, multi-factor authentication (MFA) verification steps, and accessible dark/light theme switching.",
    architecture: {
      frontend:
        "Componentized React.js & Next.js architecture using shared form controls, optimistic UI feedback, and CSS custom-property theme tokens.",
      backend:
        "Typed REST API client handling MFA enrollment/verification challenges, profile updates, and session state synchronization.",
      infrastructure:
        "Resolved state-sync edge cases and UI/integration regressions across responsive breakpoints and theme transitions.",
    },
    contributions: [
      "Built reusable, scalable React.js and Next.js UI components for profile settings, security controls, and form validation.",
      "Implemented multi-factor authentication (MFA) verification screens and error-recovery states to safeguard user access.",
      "Developed and maintained accessible dark and light themes with consistent contrast across all views.",
      "Integrated REST API workflows, managed dynamic client state, and resolved cross-browser UI and integration bugs.",
    ],
  },
  {
    slug: "realtime-chat-app",
    title: "Real-Time Chat Application",
    tagline: "Next.js messaging interface with debounced smart-reply bar",
    category: "Frontend · Real-Time UI",
    year: "2025",
    visual: "chat",
    metrics: "1k+ DAU · 60% fewer redundant requests via debouncing",
    stack: ["Next.js", "React.js", "TypeScript", "API Routes", "Debouncing"],
    summary:
      "Architected a real-time Next.js chat interface handling active daily traffic (1k+ DAU) with a rolling 5-message context window and a debounced 3-chip quick-reply bar that trims redundant requests by 60%.",
    architecture: {
      frontend:
        "Low-latency React/Next.js message thread with stable scroll anchoring, keyboard-friendly reply chips, and client-side debounce timers.",
      backend:
        "Next.js API route handlers validating conversation payloads, trimming context to the last 5 messages, and securing server credentials.",
      infrastructure:
        "Debounce gating ensures suggestion requests fire only on new incoming messages, preventing duplicate calls during burst typing (~60% reduction).",
    },
    contributions: [
      "Architected the real-time Next.js messaging UI and responsive 3-option quick-reply bar without layout shifts.",
      "Implemented client-side debouncing so contextual requests trigger only when new messages arrive, cutting redundant API calls by ~60%.",
      "Built Next.js API route handlers to validate payloads and slice rolling conversation history to the latest 5 messages.",
      "Tuned state updates and memoization to keep active threads (1k+ DAU) smooth on both desktop and mobile viewports.",
    ],
    liveUrl: "https://www.business-in-a-box.com/",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: "Frontend & UI Engineering",
    description:
      "Production component libraries, WCAG 2.2 AA accessibility, and responsive interfaces.",
    items: [
      "SvelteKit",
      "React.js",
      "Next.js",
      "Vue.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "WCAG 2.2 AA & ARIA",
      "Design Systems",
    ],
  },
  {
    label: "State, Performance & Testing",
    description:
      "Predictable client state, bundle optimization, and automated component testing.",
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
    label: "Backend, Data & Delivery",
    description:
      "REST integration, relational modeling, authentication, and CI/CD pipelines.",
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
      "Owned SvelteKit UI library accessibility (WCAG 2.2 AA) and responsive web interfaces engineered for sub-2-second response times.",
    highlights: [
      "Audited and refactored ARIA semantics across a shared SvelteKit component library, standardizing accessible patterns for dialogs, menus, and form controls.",
      "Implemented deterministic focus management, keyboard navigation traps/restoration, and ARIA live regions to achieve WCAG 2.2 AA compliance.",
      "Built and tuned interactive search and conversational web UIs designed for sub-2-second perceived response times and smooth state transitions.",
    ],
    stack: ["SvelteKit", "TypeScript", "WCAG 2.2 AA", "ARIA", "Focus Management"],
  },
  {
    period: "Dec 2023 — Feb 2025",
    role: "Frontend Developer",
    company: "Excellence Technologies",
    location: "Noida",
    summary:
      "Built reusable React.js, Vue.js, and Next.js component systems, tuned bundle performance, and partnered with product teams on delivery speed.",
    highlights: [
      "Engineered reusable React.js, Vue.js, and Next.js UI components and shared design system primitives, cutting feature development time by 35%.",
      "Improved application load and runtime performance by 25% through route-based code splitting, lazy loading, and component-level refactoring.",
      "Partnered with PMs and tech leads on sprint scoping and UI reviews, shortening feature delivery timelines by 20%.",
    ],
    stack: ["React.js", "Vue.js", "Next.js", "TypeScript", "Code Splitting"],
  },
];
