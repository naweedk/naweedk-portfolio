import profilePhoto from "../assets/profile.jpg";

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle?: string;
  category: string;
  featured?: boolean;
  summary: string;
  contributionsLabel: string;
  stack: string[];
  screenshotUrl?: string | null;
  liveUrl?: string | null;
  githubUrl?: string | null;
  architecture?: string;
  disclaimer?: string;
  highlights: string[];
}

export interface CapabilityItem {
  index: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  employmentType?: string;
  note: string;
  responsibilities?: string[];
  techStack?: string[];
  relatedProjects?: string[];
}

export interface PortfolioProfile {
  firstName: string;
  lastName: string;
  displayName: string;
  initials: string;
  role: string;
  stackSummary: string;
  edition: string;
  passId: string;
  backPassId: string;
  backHeadingTop: string;
  backHeadingBottom: string;
  backFooterTag: string;
  strapText: string;
  locationLabel: string;
  timezone: string;
  footerBuildLabel: string;
  availabilityLabel: string;
  bio: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  instagramUrl: string;
  portraitUrl: string | null;
  accessZones: string[];
  tickerItems: string[];
  projects: ProjectItem[];
  capabilities: CapabilityItem[];
  experience: ExperienceItem[];
}

export const PROFILE: PortfolioProfile = {
  firstName: "MOHD NAWEED",
  lastName: "KHAN",
  displayName: "MOHD NAWEED KHAN",
  initials: "NK",
  role: "Software Developer",
  stackSummary: "React.js · Next.js · TypeScript",
  edition: "FOLIO 26",
  passId: "001 / ALL-ACCESS",
  backPassId: "001 / DEVELOPER ACCESS",
  backHeadingTop: "SOFTWARE",
  backHeadingBottom: "DEVELOPER",
  backFooterTag: "DEVELOPER · ALL ACCESS",
  strapText: "FOLIO 26 · SOFTWARE DEVELOPER · ",
  locationLabel: "MUMBAI, INDIA",
  timezone: "Asia/Kolkata",
  footerBuildLabel: "BUILDING FOR THE WEB",
  availabilityLabel: "OPEN FOR SELECTED WORK",
  bio: "Software Developer crafting modern digital experiences. I build responsive interfaces, scalable web applications, and intuitive user experiences using React, Next.js, TypeScript, and modern frontend technologies.",
  email: "naweed2900@gmail.com",
  githubUrl: "https://github.com/naweedk",
  linkedinUrl: "https://www.linkedin.com/in/mohdnaweedkhan29/",
  instagramUrl: "https://www.instagram.com/__thenaweedkhan__/",
  portraitUrl: profilePhoto,
  accessZones: [
    "FRONTEND DEVELOPMENT",
    "FULL STACK DEVELOPMENT",
    "SOFTWARE ENGINEERING",
    "RESPONSIVE WEB DESIGN",
    "API INTEGRATION",
    "UI / UX IMPLEMENTATION",
  ],
  tickerItems: [
    "REACT.JS",
    "NEXT.JS",
    "JAVASCRIPT",
    "TYPESCRIPT",
    "HTML5",
    "CSS3",
    "TAILWIND CSS",
    "MATERIAL UI",
    "RADIX UI",
    "SHADCN UI",
    "ZUSTAND",
    "TANSTACK QUERY",
    "NODE.JS",
    "PYTHON",
    "FASTAPI",
    "POSTGRESQL",
    "REDIS",
    "PRISMA",
    "GIT",
    "GITHUB",
    "DOCKER",
    "VERCEL",
  ],
  projects: [
    {
      id: "vsme",
      number: "01",
      title: "VSME",
      subtitle: "Virtual Sales & Marketing Employee",
      category: "AI-Powered SaaS / Social Media Automation",
      featured: true,
      summary:
        "An AI-powered social media management platform designed to simplify content creation and publishing across Instagram and Facebook.",
      contributionsLabel: "Key Features",
      stack: ["React.js", "TypeScript", "Vite", "OpenAI API", "Meta Graph API"],
      screenshotUrl: null,
      liveUrl: null,
      githubUrl: null,
      highlights: [
        "AI-generated social media captions.",
        "AI image generation using OpenAI.",
        "Instagram and Facebook integration.",
        "Social media post scheduling.",
        "Automated publishing workflows.",
        "Meta Graph API integration.",
      ],
    },
    {
      id: "jobsyfi-recruiter",
      number: "02",
      title: "JobsyFi Recruiter",
      category: "Recruitment Management Platform",
      summary:
        "A recruitment management platform focused on recruiter-facing interfaces and streamlined recruitment workflows.",
      contributionsLabel: "Key Contributions",
      stack: ["React.js", "TypeScript", "NestJS"],
      screenshotUrl: null,
      liveUrl: null,
      githubUrl: null,
      highlights: [
        "Developed recruiter-facing interfaces.",
        "Implemented recruitment workflows.",
        "Worked on role-based access control.",
        "Supported debugging and logging.",
        "Contributed to application improvements.",
      ],
    },
    {
      id: "jobsyfi-campus",
      number: "03",
      title: "JobsyFi Campus",
      category: "Campus Recruitment Platform",
      summary:
        "A campus recruitment platform designed to improve the recruitment experience through intuitive interfaces and student-focused functionality.",
      contributionsLabel: "Key Contributions",
      stack: ["Next.js", "Tailwind CSS", "Node.js", "Docker"],
      screenshotUrl: null,
      liveUrl: null,
      githubUrl: null,
      highlights: [
        "UI/UX enhancements.",
        "API integration.",
        "Resume-design modules.",
        "Frontend interface development.",
      ],
    },
    {
      id: "katalyst",
      number: "04",
      title: "Katalyst",
      category: "Report Management Module",
      summary:
        "A report management module developed to streamline report listing, creation, and detail workflows through dynamic configurations and API integrations.",
      contributionsLabel: "Key Contributions",
      stack: ["React.js", "Next.js", "TypeScript", "Node.js"],
      screenshotUrl: null,
      liveUrl: null,
      githubUrl: null,
      highlights: [
        "Developed report listing functionality.",
        "Implemented report creation workflows.",
        "Built report detail views.",
        "Integrated dynamic configurations.",
        "Implemented form validation.",
        "Integrated backend APIs.",
      ],
    },
    {
      id: "connexa",
      number: "05",
      title: "Connexa",
      category: "Full-Stack Web Application / Business Platform",
      summary:
        "A full-stack business platform involving authentication, onboarding, profile management, and reusable form workflows.",
      contributionsLabel: "Key Contributions",
      stack: ["NestJS", "Fastify", "Prisma", "PostgreSQL", "TypeScript"],
      screenshotUrl: null,
      liveUrl: null,
      githubUrl: null,
      highlights: [
        "Worked on authentication and session management.",
        "Implemented signup and profile workflows.",
        "Developed reusable form components.",
        "Improved multi-step onboarding and profile forms.",
        "Implemented company validation and form validation.",
        "Worked on autocomplete and selection components.",
        "Improved user-facing validation messages.",
      ],
    },
    {
      id: "catrdr",
      number: "06",
      title: "CATRDR",
      category: "Business Website / Frontend Development",
      summary:
        "A responsive business website developed independently, focusing on service presentation, interactive components, and optimized frontend experiences.",
      contributionsLabel: "Key Contributions",
      stack: ["Next.js", "MUI", "TypeScript"],
      screenshotUrl: null,
      liveUrl: null,
      githubUrl: null,
      highlights: [
        "Independently developed the complete frontend.",
        "Built responsive website interfaces.",
        "Implemented service showcase sections.",
        "Developed interactive UI components.",
        "Focused on frontend performance optimization.",
      ],
    },
    {
      id: "le-grande-bleu-hotel",
      number: "07",
      title: "Le Grande Bleu Hotel",
      category: "Hotel Website / Web Development",
      summary:
        "A premium hotel website developed independently, designed to present the property through a responsive and multilingual digital experience.",
      contributionsLabel: "Key Contributions",
      stack: ["Next.js", "Next-Intl", "MUI", "TypeScript"],
      screenshotUrl: null,
      liveUrl: null,
      githubUrl: null,
      highlights: [
        "Independently developed the complete frontend.",
        "Implemented responsive website layouts.",
        "Developed multilingual support for French and English.",
        "Implemented localization using Next-Intl.",
        "Focused on user experience and presentation.",
      ],
    },
    {
      id: "fresher-jobs-india",
      number: "08",
      title: "Fresher Jobs India",
      category: "Job Aggregation / Automation Platform",
      featured: true,
      summary:
        "An India-focused job aggregation platform designed to discover, normalize, validate, and organize fresher and internship opportunities through automated data collection and AI-assisted classification.",
      contributionsLabel: "Key Components",
      stack: [
        "Python",
        "Gemini API",
        "PostgreSQL",
        "Prisma",
        "Next.js",
        "Material UI",
        "GitHub Actions",
      ],
      screenshotUrl: null,
      liveUrl: null,
      highlights: [
        "Python-based job collectors.",
        "Job data normalization.",
        "Duplicate detection and deduplication.",
        "Senior-role filtering.",
        "Gemini-based structured job classification.",
      ],
    },
  ],
  capabilities: [
    {
      index: "01",
      title: "Interactive 3D & WebGL",
      description:
        "Custom Three.js and React Three Fiber scenes, procedural geometry, PBR acrylic/glass materials, and spring-physics interactions that run smoothly across devices.",
      deliverables: [
        "R3F / Three.js Hero Scenes",
        "Custom GLSL Shaders",
        "Verlet & Spring Physics",
        "GPU Performance Tuning",
      ],
    },
    {
      index: "02",
      title: "Product Engineering",
      description:
        "Production TypeScript & React applications built with strict component contracts, crisp state architecture, and accessible UI overlays.",
      deliverables: [
        "React & TypeScript Apps",
        "Design Systems & Tokens",
        "Interactive Data & Canvas UI",
        "Zero-Jank Scroll Choreography",
      ],
    },
    {
      index: "03",
      title: "Motion & Brand Craft",
      description:
        "Editorial art direction, bold typographic hierarchy, and tactile micro-interactions that turn technical products into memorable signatures.",
      deliverables: [
        "Art Direction & Prototypes",
        "Kinetic Typography",
        "SVG & Procedural Graphics",
        "Launch-Ready Polish",
      ],
    },
  ],
  experience: [
    {
      period: "May 2025 – Present",
      role: "Frontend Developer",
      company: "JAK Technologies Pvt. Ltd.",
      location: "Mumbai, India",
      note: "Working on modern web applications and production-ready digital products, focusing on responsive interfaces, reusable components, API integrations, and frontend performance.",
      responsibilities: [
        "Integrated OpenAI and Meta Graph APIs to implement AI-powered features and social media automation.",
        "Improved application performance through lazy loading, code splitting, and efficient state management.",
        "Developed responsive web applications using React.js, Next.js, and TypeScript.",
        "Built reusable UI components and integrated REST APIs and backend services.",
        "Developed and integrated backend APIs using Node.js, Express.js, and NestJS.",
        "Implemented multilingual websites with Server-Side Rendering (SSR) and SEO optimization.",
      ],
      techStack: [
        "REACT.JS",
        "NEXT.JS",
        "TYPESCRIPT",
        "JAVASCRIPT",
        "NODE.JS",
        "EXPRESS.JS",
        "NESTJS",
        "OPENAI API",
        "META GRAPH API",
        "REST APIs",
      ],
    },
    {
      period: "July 2023 – September 2023",
      role: "Frontend Developer Intern",
      company: "Raza Software & Technologies",
      location: "Mumbai, India",
      note: "Worked on frontend interface development, reusable UI components, and improving the usability and maintainability of web applications.",
      responsibilities: [
        "Developed responsive interfaces using HTML, CSS, and JavaScript.",
        "Implemented and debugged reusable UI components.",
        "Improved application usability.",
        "Followed maintainable coding practices.",
      ],
      techStack: ["HTML5", "CSS3", "JAVASCRIPT"],
    },
  ],
};
