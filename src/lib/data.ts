export const SITE = {
  name: "Ahqaf Ali",
  handle: "AhqafCoder",
  role: "Full-stack Developer & R&D Engineer",
  email: "ahqafaliofficial@gmail.com",
  location: "Bareilly, India",
  site: "https://ahqafali.dev",
  git: "https://github.com/AhqafCoder",
  linkedin: "https://linkedin.com/in/ahqafali",
  studio: "https://wtfbuilds.com",
};

export type Project = {
  id: string;
  name: string;
  description: string;
  detail: string;
  tools: string;
  live?: string;
  repo?: string;
};

export const projects: Project[] = [
  {
    id: "aquasense",
    name: "AquaSense",
    description: "An autonomous floating robot that surveys water for algae, microplastics and macroplastics.",
    detail:
      "I worked on the software that guides a water survey and processes hyperspectral readings as they come in. The team can trace measurements back to the survey route and analyze water quality in the cloud.",
    tools: "Autonomous navigation · IoT · Cloud processing",
  },
  {
    id: "minex",
    name: "MineX",
    description: "A rover that streams video, maps mine tunnels and flags unsafe gas levels.",
    detail:
      "I connected a rover’s camera and environmental sensors to a web console. Operators can view live video, check gas and temperature alerts, and follow a 3D tunnel map. A vision model flags people in the camera feed.",
    tools: "Next.js · FastAPI · YOLOv8 · ESP32",
    live: "https://minex-alpha.vercel.app",
    repo: "MineX-AI-MINE-ROVER",
  },
  {
    id: "prep",
    name: "InvertisPrep",
    description: "Past papers and course notes for a community of 7,000+ students.",
    detail:
      "I founded InvertisPrep to give students one place to find study materials. Our team won Inverthon 2025 and is now bringing the platform to Android.",
    tools: "Product development · EdTech",
    live: "https://www.invertisprep.in/",
    repo: "InvertisPrep",
  },
  {
    id: "healing",
    name: "Showers Healing",
    description: "A website for a London wellness practice, from interface design to launch.",
    detail:
      "I took this client site from the first interface designs through implementation and deployment for a London-based practice.",
    tools: "UI design · Web development · Deployment",
    live: "https://showershealing.com/",
  },
  {
    id: "cweb",
    name: "CWeb",
    description: "HTTP server framework in C",
    detail:
      "A lightweight HTTP framework I built to explore how servers handle web requests at a lower level.",
    tools: "C · HTTP",
    repo: "CWEB",
  },
  {
    id: "crop",
    name: "Crop recommendations",
    description: "Machine learning for agriculture",
    detail:
      "I connected machine learning models to a web interface for crop selection, disease detection, fertilizer planning and profit estimates.",
    tools: "React · Python · TensorFlow",
  },
  {
    id: "ez",
    name: "EZ Code",
    description: "Programming challenge platform",
    detail:
      "A place for students to practice programming through data structure and algorithm challenges.",
    tools: "EdTech · Web development",
    repo: "ezcode",
  },
];

type Experience = {
  id: string;
  company: string;
  role: string;
  tag: string;
  period: string;
  location?: string;
  previous?: { role: string; period: string; context: string };
  note: string;
  extra?: string;
  points?: string[];
  skills: string;
  href?: string;
};

export const experience: Experience[] = [
  {
    company: "InvertisPrep",
    id: "prep",
    tag: "Full-time",
    role: "Chief Executive Officer",
    period: "May 2026 – Present",
    location: "Bareilly, Uttar Pradesh, India · On-site",
    previous: {
      role: "Founder and CTO",
      period: "May 2025 – May 2026",
      context: "Self-employed · India · On-site",
    },
    note: "I founded InvertisPrep to make past papers and course notes easier to find. More than 7,000 students now use the platform.",
    points: [
      "We’re building a student team to manage the platform and keep study materials up to date.",
      "We’re developing Android apps so students can study on their phones.",
      "For V3, we’re planning stronger access controls and a more scalable backend, with Redis caching to reduce repeat database queries during exam season.",
    ],
    skills: "System design · Android · Application security · Community management",
    href: "https://www.invertisprep.in/",
  },
  {
    company: "WTFBuilds",
    id: "wtf",
    tag: "Full-time",
    role: "Founder",
    period: "Nov 2026 – Present",
    location: "India · Hybrid",
    skills: "Open source · Robotics · Web development",
    href: SITE.studio,
    note: "I started WTFBuilds to share open-source tools, student projects and robotics experiments as I build them.",
  },
  {
    company: "Invertis Innovation and Incubation",
    id: "invertis",
    tag: "Full-time",
    role: "Software Engineer",
    period: "Oct 2025 – Nov 2026",
    location: "Bareilly, Uttar Pradesh, India · On-site",
    skills: "Prototyping · Product engineering · Communication · Leadership",
    note: "I helped startup teams test their prototypes and turn them into software they could deploy and maintain.",
  },
  {
    company: "EduSphere Technologies",
    id: "edu",
    tag: "Startup",
    role: "Full-stack Developer",
    period: "Feb – Jul 2026 · 6 months",
    skills: "Full-stack development · EdTech",
    note: "I built features across the interface and backend of an early-stage education product.",
  },
  {
    company: "Invertis University",
    id: "itech",
    tag: "Student club",
    role: "Active Member | Abhiruchi I-TECH Club",
    period: "Sep 2024 – Jan 2025",
    location: "Bareilly, Uttar Pradesh, India · On-site",
    skills: "Event management · Teamwork",
    note: "I helped organize technical events and worked with other club members on engineering projects.",
  },
  {
    company: "IndiPixel",
    id: "indi",
    tag: "Gaming",
    skills: "Discord · Cloud hosting · Java",
    extra: "I handled moderation, engagement and technical support for players.",
    role: "Community Manager",
    period: "2024",
    note: "I managed a Discord community of over 400 members. Around the same time I ran multiplayer game servers on cloud infrastructure in Singapore.",
  },
];
