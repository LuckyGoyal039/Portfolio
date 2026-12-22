import { GitHubIcon, LinkedInIcon, XIcon } from "@/components/icons";

export const RESUME_DATA = {
  name: "Lucky Goyal",
  initials: "LG",
  location: "New Delhi, India",
  locationLink: "https://share.google/Mah4QSAxerE3CiBzd",
  about:
    "Full Stack Engineer building AI-powered products, from LangGraph agents to real-time commerce",
  roles: [
    "Full Stack Engineer",
    "AI Systems Builder",
    "Open-Source Contributor",
    "Real-Time Systems Engineer",
  ],
  summary:
    "I build products end to end: LangGraph agents that answer research questions in plain language, live-auction streams where buyers bid in real time, and the backends that keep them fast. 4+ years across startups and enterprise teams, with a bias for clean architecture, smooth interfaces and shipping. Right now I'm building conversational AI at Dots by Ooloi Labs and contributing to Twenty CRM.",
  stats: [
    { value: 4, suffix: "+", label: "years shipping production software" },
    {
      value: 46,
      suffix: "k+",
      label: "GitHub stars on Twenty CRM, where I contribute",
    },
    { value: 10000, suffix: "+", label: "users on a portfolio platform I led" },
    { value: 3, suffix: "", label: "product teams shipped with" },
  ],
  avatarUrl: "https://avatars.githubusercontent.com/u/74194341?s=400",
  personalWebsiteUrl: "https://github.com/LuckyGoyal039",
  // Lives in /public. Relative so it resolves under the GitHub Pages basePath.
  resumeUrl: "Lucky_Goyal_Resume.pdf",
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
      degree: "B.Tech in Information Technology · CGPA 8.96/10",
      start: "2019",
      end: "2023",
    },
  ],
  work: [
    {
      company: "Dots by Ooloi Labs",
      badges: ["Remote"],
      title: "Software Engineer",
      start: "Nov 2025",
      end: "Present",
      description:
        "Building conversational AI for qualitative research: LangGraph agents, LLM annotation pipelines, embedding-based clustering and hybrid search.",
      highlights: [
        "Architected a conversational AI engine on LangGraph state machines. It splits multi-intent questions into parallel sub-tasks, routes each to the right tool (structured fetch, vector search, time-series aggregation), self-corrects with a ReAct loop and streams answers live over SSE.",
        "Built an LLM annotation pipeline with semantic chunking and per-chunk embeddings. A dual-agent pattern (two parallel attempts, best result wins) beat single-pass quality, with batch jobs running on BullMQ workers.",
        "Shipped automatic topic discovery: DBSCAN and HDBSCAN clustering on content embeddings, with LLM-written labels surfaced in an Annotation Explorer.",
        "Unified Elasticsearch full-text and vector semantic search behind one query layer, with content-aware routing and indices kept in sync by async workers.",
        "Added a socket-level lock that serializes concurrent schema changes, preventing index corruption.",
      ],
      tech: [
        "LangGraph",
        "LLMs",
        "SSE",
        "Elasticsearch",
        "Vector Search",
        "BullMQ",
      ],
    },
    {
      company: "Utopian Dreams (DistrictD)",
      link: "https://districtd.co.in/",
      badges: ["Onsite", "Noida"],
      title: "Software Development Engineer",
      start: "Aug 2023",
      end: "Oct 2025",
      description:
        "Built fintech products for ICICI Prudential and DistrictD: real-time valuation tools, a 10,000+ user portfolio platform and CI/CD.",
      highlights: [
        "ICICI Prudential: engineered a real-time valuation tool with interactive DCF modeling and automated financial metrics, cutting equity-research turnaround for fund managers.",
        "Slashed API response times with Redis caching and refactors of the heaviest endpoints on critical user flows.",
        "Spearheaded a portfolio platform for 10,000+ users: designed the API architecture and automated deployments with a Jenkins CI/CD pipeline.",
        "Managed complex UI state for dynamic forms and real-time charts with React and Redux.",
      ],
      tech: ["React", "Redux", "Node.js", "Redis", "Jenkins"],
    },
    {
      company: "Adani Digital Labs",
      link: "https://adanidigitallabs.com/",
      badges: ["Onsite", "Gurugram"],
      title: "Software Developer",
      start: "Jul 2022",
      end: "Jul 2023",
      description:
        "Built real-time notification infrastructure for distributed microservices and maintained AdaniOne Payment and Adani Realty websites.",
      highlights: [
        "Built a high-throughput notification system on Redis Pub/Sub, delivering real-time, subscriber-specific payloads across distributed microservices.",
        "Developed a notification archiver for historical tracking and auditing, with 100% data persistence for analytics.",
        "Maintained the AdaniOne Payment and Adani Realty websites: landing pages, bug fixes, code-smell cleanup and SASS upgrades.",
      ],
      tech: ["Redis Pub/Sub", "Microservices", "React", "SASS"],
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
    "LangGraph",
    "AWS",
    "GCP",
    "Docker",
    "Kafka",
  ],
  skillGroups: [
    { label: "Languages", items: ["TypeScript", "Golang"] },
    { label: "Frontend", items: ["Next.js", "React", "TanStack Query"] },
    {
      label: "Backend",
      items: [
        "Node.js",
        "Express.js",
        "Gin",
        "PostgreSQL",
        "Redis",
        "MongoDB",
        "Elasticsearch",
        "BullMQ",
        "Socket.io",
      ],
    },
    {
      label: "AI",
      items: ["LangGraph", "LLMs", "Embeddings", "Vector Search"],
    },
    { label: "Cloud & DevOps", items: ["AWS", "GCP", "Docker", "Kafka"] },
  ],
  shipped: [
    {
      title: "Twenty CRM",
      tagline: "Open-source CRM · 46k+ GitHub stars",
      link: { label: "GitHub", href: "https://github.com/twentyhq/twenty" },
      highlights: [
        {
          text: "Fixed a state-leakage bug in the workflow editor where renaming one step silently overwrote its sibling nodes' titles.",
          ref: "#16762",
          href: "https://github.com/twentyhq/twenty/pull/16762",
        },
        {
          text: "Built a full-path filter tooltip that reveals the complete relational hierarchy on hover, so deeply nested filters are no longer ambiguous.",
          ref: "#16580",
          href: "https://github.com/twentyhq/twenty/pull/16580",
        },
        {
          text: "Re-architected currency inputs with integer micro-unit converters, eliminating floating-point rounding drift in every money field.",
          ref: "#16330",
          href: "https://github.com/twentyhq/twenty/pull/16330",
        },
      ],
      techStack: ["React", "TypeScript", "Node.js", "PostgreSQL"],
    },
    {
      title: "StreetTak",
      tagline:
        "Funded social commerce startup, Canada · Android beta on Google Play, iOS in TestFlight",
      highlights: [
        {
          text: "Designed live auction and livestream as one experience: the seller goes live, pins a product and buyers bid with live counters, taking a sale from discovery to close in a single session.",
        },
        {
          text: "Engineered parental controls with screen-time limits, purchase approval gates and stranger-contact restrictions, opening the app to families.",
        },
        {
          text: "Built the Buzz and Story studio: short-form videos and 24-hour stories with drawing tools, filters and music.",
        },
      ],
      techStack: ["React", "React Native", "Node.js", "Real-time"],
    },
    {
      title: "StreetFast",
      tagline:
        "Ride-hailing, parcel and food-delivery platform · rider and driver apps live on the App Store and Google Play",
      highlights: [
        {
          text: "Built the rider and driver React Native apps end to end: OTP sign-in, pickup and drop search, ride booking, driver matching and live trips, plus step-by-step driver KYC onboarding.",
        },
        {
          text: "Shipped parcel and food-order delivery with photo proof, PIN-verified drop-off, vouchers and checkout, and live courier tracking over MQTT.",
        },
        {
          text: "Designed and built StreetFast Family across the backend and both apps: parents invite teens and seniors, set weekly spending limits enforced on the server and follow their rides live, while drivers see a Teen or Senior badge with safety rules.",
        },
        {
          text: "Worked full stack on the Fastify and gRPC microservices backend: order and parcel services, promo codes and hardened refunds.",
        },
      ],
      techStack: [
        "React Native",
        "TypeScript",
        "Node.js",
        "gRPC",
        "MongoDB",
        "MQTT",
      ],
    },
  ],
  projects: [
    {
      title: "Clipcart",
      techStack: ["Next.js", "TypeScript", "Python", "Modal", "PostgreSQL"],
      description:
        "An AI image and video studio that keeps one person's face consistent across generations and scores every result for identity. Built on my own 47-component design system with Storybook.",
      link: {
        label: "clipcart-murex.vercel.app",
        href: "https://clipcart-murex.vercel.app/",
      },
    },
    {
      title: "Quizzr",
      techStack: ["Next.js", "TypeScript", "Golang", "PostgreSQL"],
      description:
        "A mock test platform for Indian entrance exams with realistic, timed exam simulations for students.",
      link: {
        label: "quizrr-jee-eight.vercel.app",
        href: "https://quizrr-jee-eight.vercel.app",
      },
    },
    {
      title: "UI Forge",
      techStack: ["Next.js", "TypeScript", "Motion"],
      description:
        "A playground of hand-crafted UI components showing interaction design, styling and motion.",
      link: {
        label: "luckygoyal039.github.io/UIForge",
        href: "https://luckygoyal039.github.io/UIForge/",
      },
    },
    {
      title: "Gathor Town",
      techStack: [
        "React",
        "TypeScript",
        "Node.js",
        "Socket.io",
        "PostgreSQL",
        "Phaser",
      ],
      description:
        "A real-time virtual meeting space where teams create rooms, control access with sign-up and sign-in, and run events together.",
    },
    {
      title: "Probodevx",
      techStack: ["Next.js", "TypeScript", "Golang", "PostgreSQL"],
      description:
        "A mock test platform for Indian exams, enabling seamless exam simulations for students.",
      link: {
        label: "GitHub",
        href: "https://github.com/LuckyGoyal039/probodevx",
      },
    },
  ],
} as const;
