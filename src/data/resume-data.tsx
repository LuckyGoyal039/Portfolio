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
    "Full Stack Engineer with 2+ years of experience building and scaling high-traffic web applications. Skilled in TypeScript, React, Node.js, and PostgreSQL. Passionate about performance, reliability, and user-focused solutions.",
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
      school: "Maharaja Surajmal Institute of Technology",
      degree: "Bachelor's Degree in Information Technology",
      start: "2019",
      end: "2023",
    },
  ],
  work: [
    {
      company: "Utopian Dreams (DistrictD)",
      link: "https://districtd.co.in/",
      badges: ["onsite, Noida"],
      title: "Full Stack Developer",
      logo: ParabolLogo,
      start: "Aug, 2023",
      end: "Present",
      description:
        "Implemented new features, led squad, worked on improving the way developers ship the code, started migration from Emotion to Tailwind CSS and more. Technologies: React, TypeScript, GraphQL",
    },
    {
      company: "Adani Digital labs",
      link: "https://adanidigitallabs.com/",
      badges: ["onsite, Gurugram"],
      title: "Frontend Developer",
      logo: ClevertechLogo,
      start: "Jan, 2023",
      end: "Jul, 2023",
      description:
        "Created Android mobile apps and led teams for companies like Vision Media, DKMS, or AAA. Built live streaming application for Evercast from scratch. Technologies: Android, Kotlin, React, TypeScript, GraphQL",
    },
  ],
  skills: [
    "JavaScript",
    "TypeScript",
    "Golang",
    "React/Next.js",
    "Node.js",
    "Postgresql"
  ],
  projects: [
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
