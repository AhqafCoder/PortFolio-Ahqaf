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
    description: "Smart India Hackathon 2025 winner",
    detail:
      "I worked on the software that guides a water survey and processes hyperspectral readings as they come in. The team can trace measurements back to the survey route and analyze water quality in the cloud.",
    tools: "Autonomous navigation · IoT · Cloud processing",
  },
  {
    id: "minex",
    name: "MineX",
    description: "Autonomous mine rover",
    detail:
      "I connected a rover’s camera and environmental sensors to a web console. Operators can view live video, check gas and temperature alerts, and follow a 3D tunnel map. A vision model flags people in the camera feed.",
    tools: "Next.js · FastAPI · YOLOv8 · ESP32",
    live: "https://minex-alpha.vercel.app",
    repo: "MineX-AI-MINE-ROVER",
  },
  {
    id: "prep",
    name: "InvertisPrep",
    description: "Exam prep for university students",
    detail:
      "I helped build a place for Invertis students to find past papers and notes, with game mechanics to keep practice sessions engaging. Our team won Inverthon 2025 with the platform.",
    tools: "Product development · EdTech",
    live: "https://www.invertisprep.in/",
    repo: "InvertisPrep",
  },
  {
    id: "healing",
    name: "Showers Healing",
    description: "Client website · London",
    detail:
      "I took this client site from the first interface designs through implementation and deployment for a London-based practice.",
    tools: "UI design · Web development · Deployment",
    live: "https://showershealing.com/",
  },
  {
    id: "opengeek",
    name: "OpenGeek",
    description: "Developer community platform",
    detail:
      "I built the platform for the OpenGeek developer community, including its responsive interface, authentication system and backend.",
    tools: "Full-stack development · Authentication",
    repo: "OPENGEEK",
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

export const experience = [
  {
    company: "WTFBuilds",
    id: "wtf",
    tag: "Open source",
    skills: "Open source · Robotics · Web development",
    extra:
      "I started WTFBuilds to share projects as they take shape, from early experiments to working demos.",
    role: "Founder",
    period: "2026 – Present",
    href: SITE.studio,
    note: "I build open-source tools, student products and robotics projects in public.",
  },
  {
    company: "EduSphere Technologies",
    id: "edu",
    tag: "Startup",
    skills: "Full-stack development · EdTech",
    extra:
      "I help shape new features as the platform grows, working across the interface and the backend.",
    role: "Full-stack Developer",
    period: "Feb 2026 – Present",
    note: "I work across the stack on an early-stage education product.",
  },
  {
    company: "Invertis Incubation Center",
    id: "invertis",
    tag: "Incubation",
    skills: "Prototyping · Product engineering",
    extra: "I work with teams at Invertis to test ideas and refine the first version of their products.",
    role: "Tech Associate",
    period: "Oct 2025 – Present",
    note: "I help startup teams turn their prototypes into software they can deploy and maintain.",
  },
  {
    company: "OpenGeek Tech Community",
    id: "opengeek",
    tag: "Community",
    skills: "Authentication · Responsive UI · Deployment",
    extra: "I also worked on the main website where developers discover OpenGeek.",
    role: "Developer",
    period: "2025",
    note: "I built and deployed the community platform, from member sign-in to the responsive interface.",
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
