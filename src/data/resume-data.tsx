import {
  AmbitLogo,
  BarepapersLogo,
  BimLogo,
  CDGOLogo,
  ClevertechLogo,
  ConsultlyLogo,
  EvercastLogo,
  Howdy,
  JarockiMeLogo,
  JojoMobileLogo,
  Minimal,
  MobileVikingsLogo,
  MonitoLogo,
  NSNLogo,
  ParabolLogo,
  TastyCloudLogo,
  YearProgressLogo,
} from "@/images/logos";
import { GitHubIcon, LinkedInIcon, XIcon } from "@/components/icons";

export const RESUME_DATA = {
  name: "Lucky Goyal",
  initials: "LG",
  location: "New Delhi, India",
  locationLink: "https://share.google/Mah4QSAxerE3CiBzd",
  about:
    "Full Stack Engineer focused on building products with extra attention to detail",
  summary:
    "Full Stack Developer with 3.5+ years of experience building scalable products for startups. Skilled in backend systems, responsive UIs, and end-to-end feature delivery. Building conversational AI tools at Ooloi Labs and contributing to Twenty CRM.",
  avatarUrl: "https://avatars.githubusercontent.com/u/74194341?s=400",
  personalWebsiteUrl: "https://jarocki.me",
  contact: {
    email: "luckygoyalconnect@gmail.com",
    tel: "+918882174408",
    social: [
      {
        name: "GitHub",
        url: "https://github.com/LuckyGoyal039",
        icon: GitHubIcon,
      },
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/lucky-goyal-57b1461b4/",
        icon: LinkedInIcon,
      },
      {
        name: "X",
        url: "https://x.com/Lucky_goyal_039",
        icon: XIcon,
      },
    ],
  },
  education: [
    {
      school: "Maharaja Surajmal Institute of Technology, GGSIPU",
      degree: "B.Tech in Information Technology - 8.96/10",
      start: "2019",
      end: "2023",
    },
  ],
  work: [
    {
      company: "Dots by Ooloi Labs",
      badges: ["remote"],
      title: "Software Engineer",
      logo: ParabolLogo,
      start: "Nov 2025",
      end: "Present",
      description:
        "Built a production conversational AI system for qualitative research using LangGraph, LLMs, SSE, Elasticsearch, vector search, BullMQ, Socket.io, and Redis-style async workers. Delivered document annotation, semantic clustering, hybrid search, and concurrent schema-modification safeguards.",
    },
    {
      company: "Utopian Dreams (DistrictD)",
      link: "https://districtd.co.in/",
      badges: ["onsite", "Noida"],
      title: "Software Development Engineer",
      logo: ParabolLogo,
      start: "Aug, 2023",
      end: "Oct 2025",
      description:
        "Engineered an interactive real-time equity valuation and DCF modeling tool for ICICI Prudential and improved API response times with Redis caching and endpoint refactoring. Spearheaded a portfolio system for 10,000+ users, streamlined Jenkins CI/CD deployments, and managed dynamic React/Redux forms and real-time charts.",
    },
    {
      company: "Adani Digital labs",
      link: "https://adanidigitallabs.com/",
      badges: ["onsite", "Gurugram"],
      title: "Software Developer",
      logo: ClevertechLogo,
      start: "Jul, 2022",
      end: "Jul, 2023",
      description:
        "Built a high-throughput Redis Pub/Sub notification system and historical notification archiver for distributed microservices. Maintained AdaniOne Payment and Adani Realty websites, including landing-page builds, bug fixes, code-smell removal, and SASS upgrades.",
    },
  ],
  skills: [
    "TypeScript",
    "Golang",
    "Next.js",
    "React",
    "TanStack Query",
    "Node.js",
    "Express.js",
    "Gin",
    "PostgreSQL",
    "Redis",
    "MongoDB",
    "Elasticsearch",
    "BullMQ",
    "Socket.io",
    "AWS",
    "GCP",
    "Docker",
    "Kafka",
  ],
  projects: [
    {
      title: "Twenty CRM",
      techStack: ["React", "TypeScript", "Node.js", "PostgreSQL"],
      description:
        "Contributed fixes to the 46k+ star open-source CRM for workflow state integrity, nested filter tooltip hierarchy, and precision-safe currency inputs.",
      link: {
        label: "GitHub",
        href: "https://github.com/twentyhq/twenty",
      },
      logo: CDGOLogo,
    },
    {
      title: "StreetTak",
      techStack: ["React", "React Native", "Node.js", "Real-time systems"],
      description:
        "Contributed to a funded social commerce platform combining short-form video, live shopping, auctions, real-time chat, parental controls, and creator tools.",
      logo: CDGOLogo,
    },
    {
      title: "Quizzr",
      techStack: ["Next.js", "Typescript", "Golang", "Postgresql"],
      description:
        "Developed a mock test platform for Indian exams using, enabling seamless exam simulations for students",
      logo: CDGOLogo,
    },
    {
      title: "Ui Forge",
      techStack: ["Next.js", "Typescript", "Motion"],
      description:
        "Custom UI components to demonstrate UI/UX design, styling, and interaction skills",
      logo: CDGOLogo,
    },
    {
      title: "Gathor Town",
      techStack: ["React", "Typescript", "Node.js","Sockt.io", "Postgresql","Phaser"],
      description:
        "Developed a real-time virtual meeting platform, enabling professionals to create virtual spaces, manage access through sign-up/sign-in systems, and organize events seamlessly",
      logo: CDGOLogo,
    },
    {
      title: "Probodevx",
      techStack: ["Next.js", "Typescript", "Golang", "Postgresql"],
      description:
        "Developed a mock test platform for Indian exams using, enabling seamless exam simulations for students",
      logo: CDGOLogo,
    },
  ],
} as const;
