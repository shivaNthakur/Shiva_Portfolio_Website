export const navItems = [
  { name: "About", link: "#about" },
  { name: "Projects", link: "#projects" },
  { name: "Contact", link: "#contact" },
];

export const gridItems = [
  {
    id: 1,
    title:
      "I build projects end to end, from data and models to APIs and dashboards",
    description: "",
    className: "md:col-span-2 min-h-[26rem] sm:min-h-[28rem] md:min-h-[30rem] lg:min-h-[60vh]",
    imgClassName: "w-full h-full",
    titleClassName: "justify-end",
    img: "/cogniguard-card@2x.png",
    spareImg: "",
  },
  {
    id: 2,
    title: "Based in India (IST)",
    description: "",
    className: "md:col-span-1",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    spareImg: "",
  },
  {
    id: 4,
    title: "Electrical Engineering student who builds software and robots",
    description: "",
    className: "md:col-span-1",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    spareImg: "",
  },

  {
    id: 5,
    title: "A multimodal RAG assistant for documents with charts, tables and images",
    description: "Currently building",
    className: "md:col-span-1",
    imgClassName: "absolute right-0 bottom-0 md:w-96 w-60",
    titleClassName: "justify-center md:justify-start lg:justify-center",
    img: "",
    spareImg: "",
  },
  {
    id: 6,
    title: "Want to collaborate? Let's talk",
    description: "",
    className: "md:col-span-1",
    imgClassName: "",
    titleClassName: "justify-center md:max-w-full max-w-60 text-center",
    img: "",
    spareImg: "",
  },
];

export const techStackGroups = [
  {
    title: "Languages",
    items: ["Python", "C++", "JavaScript", "TypeScript", "SQL", "CSS"],
  },
  {
    title: "Backend and databases",
    items: [
      "FastAPI",
      "Node.js",
      "REST API",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "Docker",
    ],
  },
  {
    title: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS"],
  },
  {
    title: "AI / ML",
    items: [
      "Machine Learning",
      "Deep Learning",
      "NLP",
      "scikit-learn",
      "PyTorch",
      "TensorFlow",
    ],
  },
  {
    title: "GenAI and agents",
    items: [
      "LangChain",
      "LangGraph",
      "LangSmith",
      "Qdrant",
      "RAG",
      "RAG Evaluation",
      "Multimodal LLM Pipelines",
      "Agent Testing",
      "MCP",
    ],
  },
  {
    title: "Tools",
    items: ["Git", "GitHub", "VS Code"],
  },
];

export const educationAndActivities = {
  heading: "Education and activities",
  headingAccent: "activities",
  sectionId: "activities",
  education: {
    category: "Education",
    title: "B.Tech, Electrical Engineering",
    place: "Motilal Nehru National Institute of Technology Allahabad (MNNIT)",
    period: "2024 to 2028",
  },
  robotics: {
    category: "Robotics Club",
    title: "Tech Team Member",
    place: "MNNIT Robotics Club",
    shortText: "Part of the technical team of the club.",
    detail: "Worked on a 10-DOF bipedal humanoid robot.",
  },
  mentoring: {
    category: "Mentoring",
    title: "Summer Project Mentor",
    place: "MNNIT Robotics Club",
    shortText: "Currently mentoring three summer projects:",
    projects: [
      { name: "Autonomous Robotic Arm", icon: "cog", description: "" },
      { name: "Bipedal Humanoid Robot", icon: "bot", description: "" },
      { name: "Ball BOT", icon: "circle", description: "" },
    ],
  },
} as const;

type ProjectTechnology = {
  name: string;
  icon?: string;
};

type Project = {
  id: number;
  title: string;
  status?: string;
  des: string;
  img: string;
  techStack: ProjectTechnology[];
  link?: string;
};

export const projects: Project[] = [
  {
    id: 1,
    title: "CogniGuard",
    des: "Zero Trust behavioral authentication API for banks. Returns allow / step-up / block decisions with a trust score and reasons, using 5 ML/DL models. Includes a JavaScript SDK, an analyst console and a demo bank app (CogniBank). I built the backend.",
    img: "/cogniguard-card@2x.png",
    techStack: [
      { name: "FastAPI" },
      { name: "Redis Streams" },
      { name: "PostgreSQL" },
      { name: "Docker" },
      { name: "Railway" },
      { name: "JavaScript" },
    ],
    link: "https://github.com/shivaNthakur/CogniGuard",
  },
  {
    id: 2,
    title: "MicroSOC Command Centre",
    des: "Real-time SOC monitoring platform. A Python rule engine turns simulated attack logs (10 attack types) into incidents streamed live to admin and analyst dashboards.",
    img: "/MICROSOC.svg",
    techStack: [
      { name: "Next.js", icon: "/next.svg" },
      { name: "TypeScript", icon: "/ts.svg" },
      { name: "Tailwind CSS", icon: "/tail.svg" },
      { name: "Node.js" },
      { name: "MongoDB" },
      { name: "Redis" },
      { name: "Socket.IO" },
      { name: "Python" },
      { name: "FastAPI" },
      { name: "REST API" },
    ],
    link: "https://github.com/shivaNthakur/microsoc-command-centre",
  },
  {
    id: 3,
    title: "AtomQuest Portal",
    des: "Goal setting and tracking portal built for the AtomQuest Hackathon 1.0, with goal approval workflow, quarterly check-ins, Excel reports and real-time updates.",
    img: "/ATOMQUEST.svg",
    techStack: [
      { name: "Next.js", icon: "/next.svg" },
      { name: "React", icon: "/re.svg" },
      { name: "TypeScript", icon: "/ts.svg" },
      { name: "Tailwind CSS", icon: "/tail.svg" },
      { name: "Prisma" },
      { name: "PostgreSQL" },
      { name: "Socket.io" },
      { name: "Redis" },
    ],
    link: "https://github.com/shivaNthakur/AtomQuest-Portal",
  },
  {
    id: 4,
    title: "Multimodal RAG Assistant",
    status: "In progress",
    des: "Document assistant that answers questions over PDF, PPTX, DOCX and TXT files, including charts and tables, with citations. In progress.",
    img: "/rag-card@2x.png",
    techStack: [
      { name: "Python" },
      { name: "LangChain" },
      { name: "Qdrant" },
      { name: "FastAPI" },
      { name: "Docker" },
    ],
  },
];

type SocialMediaLink = {
  id: number;
  name: string;
  href: string;
  img?: string;
};

export const contactEmail = "shjadoniva@gmail.com";

export const socialMedia: SocialMediaLink[] = [
  {
    id: 1,
    name: "GitHub",
    href: "https://github.com/shivaNthakur",
    img: "/git.svg",
  },
  {
    id: 2,
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/shiva-jadaun-38707831b/",
    img: "/link.svg",
  },
  {
    id: 3,
    name: "Email",
    href: `mailto:${contactEmail}`,
  },
];