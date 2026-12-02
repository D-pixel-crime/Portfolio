export interface ProjectItem {
  id: "pulse" | "devguide" | "synack" | "endeavour";
  index: string;
  name: string;
  category: string;
  description: string;
  stack: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  mode: string;
  period: string;
  highlights: string[];
}

export interface AchievementItem {
  id: "leetcode" | "codeforces" | "codechef";
  platform: string;
  rank: string;
  metric: string;
  detail: string;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface PortfolioLinks {
  email: string;
  collegeEmail: string;
  github: string;
  linkedin: string;
  resumeUrl: string;
  substack: string;
  projects: Record<ProjectItem["id"], string>;
  profiles: Record<AchievementItem["id"], string>;
}

export interface PortfolioConfig {
  identity: {
    name: string;
    shortMark: string;
    role: string;
    institution: string;
    degree: string;
    graduation: string;
    cgpa: string;
    eyebrow: string;
    headline: string;
    supportingHeadline: string;
    intro: string;
  };
  links: PortfolioLinks;
  navItems: { label: string; href: string }[];
  projects: ProjectItem[];
  about: {
    summary: string;
    skills: SkillGroup[];
  };
  experience: ExperienceItem[];
  achievements: AchievementItem[];
  education: {
    institution: string;
    degree: string;
    graduation: string;
    cgpa: string;
    coursework: string[];
  };
  writing: {
    platform: string;
    title: string;
    description: string;
  };
}

export const portfolioConfig: PortfolioConfig = {
  identity: {
    name: "Deepak Kumar Pal",
    shortMark: "dkp.",
    role: "Software Developer",
    institution: "IIITM Gwalior",
    degree: "B.Tech in Information Technology",
    graduation: "Class of 2027",
    cgpa: "9.13 CGPA",
    eyebrow: "SOFTWARE DEVELOPER · OPEN TO OPPORTUNITIES",
    headline: "Hi, I'm Deepak Kumar Pal.",
    supportingHeadline: "I build software and backend systems.",
    intro:
      "I enjoy designing reliable APIs, exploring low-level systems programming, and building practical AI-powered applications.",
  },
  // Single place to configure all external profile URLs, project repos, and resume link.
  // Any entry left as an empty string ("") will not render a link in the UI.
  links: {
    email: "official.dpk.kumar@gmail.com",
    collegeEmail: "img_2022023@iiitm.ac.in",
    github: "https://github.com/D-pixel-crime",
    linkedin: "https://www.linkedin.com/in/deepak-kumar-pal",
    resumeUrl: "https://drive.google.com/file/d/1VgvWULXQfmissLO0vvWnRe0scD-_OHMF/view?usp=sharing",
    substack: "https://dpkpal.substack.com/",
    projects: {
      pulse: "https://github.com/D-pixel-crime/Pulse",
      devguide: "https://github.com/D-pixel-crime/DevGuide",
      synack: "https://github.com/D-pixel-crime/SynAck", // Add verified repository URL when available
      endeavour: "https://github.com/D-pixel-crime/Endeavour", // Add verified repository URL when available
    },
    profiles: {
      leetcode: "https://leetcode.com/u/dark_dementor/",
      codeforces: "https://codeforces.com/profile/temp_cp",
      codechef: "https://www.codechef.com/users/steam_song_11",
    },
  },
  navItems: [
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Achievements", href: "#achievements" },
    { label: "Blog", href: "#writing" },
    { label: "Contact", href: "#contact" },
  ],
  projects: [
    {
      id: "pulse",
      index: "01",
      name: "Pulse",
      category: "Backend",
      description:
        "An API uptime monitoring service built with Go, featuring scheduled health checks and availability tracking.",
      stack: ["Go", "Gin", "PostgreSQL", "Docker"],
    },
    {
      id: "devguide",
      index: "02",
      name: "DevGuide",
      category: "AI / RAG",
      description:
        "A RAG-based documentation assistant providing semantic search and source-cited answers.",
      stack: ["Python", "FastAPI", "Supabase pgvector", "Google Gemini"],
    },
    {
      id: "synack",
      index: "03",
      name: "SynAck",
      category: "Systems Programming",
      description:
        "A user-space TCP/IP stack built in modern C++ using Linux TUN/TAP.",
      stack: ["C++", "Linux", "TUN/TAP", "Networking"],
    },
    {
      id: "endeavour",
      index: "04",
      name: "Endeavour",
      category: "Distributed Systems",
      description:
        "A Go-based project exploring Saga orchestration for multi-step distributed workflows.",
      stack: ["Go", "PostgreSQL", "Amazon SQS"],
    },
  ],
  about: {
    summary:
      "I'm a B.Tech IT student at IIITM Gwalior graduating in June 2027. I spend most of my time building backend services, digging into systems programming, and experimenting with retrieval-based AI tools.",
    skills: [
      {
        label: "Languages",
        items: ["C++", "Go", "Python", "JavaScript", "SQL"],
      },
      {
        label: "Web & APIs",
        items: ["Node.js", "Express", "REST APIs", "React", "Next.js", "Tailwind CSS"],
      },
      {
        label: "Data & Cloud",
        items: ["MongoDB", "AWS", "Git", "GitHub"],
      },
      {
        label: "Focus Areas",
        items: ["Distributed Systems", "RAG", "Vector Search"],
      },
    ],
  },
  experience: [
    {
      company: "Inditech",
      role: "Development Intern",
      mode: "Remote",
      period: "Oct 2024 – Apr 2025",
      highlights: [
        "Built custom software solutions adopted by SAPA, AIIMS, and Serum Institute.",
        "Improved application interfaces and UI/UX performance to boost engagement.",
        "Automated routine engineering workflows with AI, PHP, and SQL.",
      ],
    },
    {
      company: "AlgoUniversity (YC-21)",
      role: "Software Development Extern",
      mode: "Remote",
      period: "May 2024 – Aug 2024",
      highlights: [
        "Built backend REST APIs for the education platform and its online-judge system.",
        "Refactored core backend services to streamline the code submission workflow.",
        "Mentored by engineers from Google London, Apple, ByteDance, and Alphagrep.",
      ],
    },
  ],
  achievements: [
    {
      id: "leetcode",
      platform: "LeetCode",
      rank: "Knight",
      metric: "1850+",
      detail: "Top 5% globally · 1000+ problems solved",
    },
    {
      id: "codeforces",
      platform: "Codeforces",
      rank: "Specialist",
      metric: "1400+",
      detail: "Competitive programming rating",
    },
    {
      id: "codechef",
      platform: "CodeChef",
      rank: "3-Star",
      metric: "1600+",
      detail: "Rated points on CodeChef",
    },
  ],
  education: {
    institution: "Indian Institute of Information Technology, Gwalior",
    degree: "Bachelor of Technology (B.Tech) — Information Technology",
    graduation: "Graduating June 2027",
    cgpa: "9.13 / 10.00",
    coursework: [
      "Object-Oriented Programming",
      "Software Engineering",
      "Database Management Systems",
      "Operating Systems",
      "Distributed Systems",
      "Computer Networks",
    ],
  },
  writing: {
    platform: "Substack",
    title: "Technical Writing",
    description:
      "Long-form engineering notes and articles exploring software architecture, backend systems, and problem solving.",
  },
};

export function getConfiguredSocialLinks(): { label: string; href: string }[] {
  const { github, linkedin, substack } = portfolioConfig.links;
  return [
    { label: "GitHub", href: github },
    { label: "LinkedIn", href: linkedin },
    { label: "Substack", href: substack },
  ].filter((item) => Boolean(item.href));
}
