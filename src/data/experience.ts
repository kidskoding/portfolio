import brunswickLogoIcon from '../assets/brunswick.jpg';
import databricksLogoIcon from '../assets/databricks-logo.jpeg';
import epicGamesLogoIcon from '../assets/epic-games-logo.png';
import ericssonLogoIcon from '../assets/ericsson.jpg';
import sapienceLogoIcon from '../assets/sapience-logo.jpeg';
import agenticAiUiucLogoIcon from '../assets/agentic-ai-uiuc.jpg';
import ivrLogoIcon from '../assets/ivr-logo.jpeg';
import kidskodingLogoIcon from '../assets/kidskoding-logo.jpeg';
import tmobileLogoIcon from '../assets/tmobile-logo.png';
import voiceosLogoIcon from '../assets/voiceos.jpg';

const calculateDuration = (startDate: string, endDate: string) => {
  const start = new Date(startDate);
  const end = endDate === 'Present' ? new Date() : new Date(endDate);
  const totalMonths = (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth()) + 1;
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  const parts = [];
  if (years > 0) parts.push(`${years} yr${years > 1 ? 's' : ''}`);
  if (months > 0) parts.push(`${months} mo${months > 1 ? 's' : ''}`);
  return parts.join(' ') || '1 mo';
};

export interface ExperienceRole {
  title: string;
  employmentType?: string;
  startDate: string;
  endDate: string;
  duration: string;
  description: string[];
  skills: string[];
  media?: { url: string; title: string; description?: string; image?: string }[];
}

export interface Experience {
  id: string;
  company: string;
  companyLogo: string;
  location?: string;
  locationType?: string;
  hidden?: boolean;
  startDate: string;
  endDate: string;
  duration: string;
  roles: ExperienceRole[];
}

export const experiences: Experience[] = [
  {
    id: '14',
    company: 'Ericsson',
    companyLogo: ericssonLogoIcon.src,
    location: 'Plano, Texas',
    startDate: 'May 2027',
    endDate: 'Aug 2027',
    duration: calculateDuration('May 2027', 'Aug 2027'),
    roles: [
      {
        title: 'cloud engineering intern',
        employmentType: 'Internship',
        startDate: 'May 2027',
        endDate: 'Aug 2027',
        duration: calculateDuration('May 2027', 'Aug 2027'),
        description: ['summer 2027 | 5G core networks infrastructure 🗼📶'],
        skills: ['Kubernetes', 'Linux', 'Amazon Web Services', 'EKS', 'TCP/IP'],
      },
    ],
  },
  {
    id: '11',
    company: 'Brunswick Corporation',
    companyLogo: brunswickLogoIcon.src,
    location: 'Champaign, Illinois',
    startDate: 'Aug 2026',
    endDate: 'Present',
    duration: calculateDuration('Aug 2026', 'Present'),
    roles: [
      {
        title: 'software development engineer',
        startDate: 'Aug 2026',
        endDate: 'Present',
        duration: calculateDuration('Aug 2026', 'Present'),
        description: [
          'fall 2026 + spring 2027 | via uiuc research park, boating intelligence design lab 🚤',
          'full stack development across various boating intelligence applications, enabling an ACES (autonomous, connected, electrified, and shared) strategy',
        ],
        skills: [
          'Cloudflare Workers',
          'Git',
          'GitHub',
          'Okta',
          'PostgreSQL',
          'EffectTS',
          'Rust',
          'Nix',
          'Vite Plus',
          'Vite',
        ],
      },
    ],
  },
  {
    id: '8',
    company: 'T-Mobile',
    companyLogo: tmobileLogoIcon.src,
    location: 'Frisco, Texas',
    startDate: 'May 2026',
    endDate: 'Aug 2026',
    duration: calculateDuration('May 2026', 'Aug 2026'),
    roles: [
      {
        title: 'software engineering intern',
        employmentType: 'Internship',
        startDate: 'May 2026',
        endDate: 'Aug 2026',
        duration: calculateDuration('May 2026', 'Aug 2026'),
        description: ['summer 2026 | servicenow itsm team; ai agents and ai governance within servicenow as a PaaS 📱'],
        skills: ['ServiceNow', 'Agentic AI Development', 'Claude', 'Claude Cowork', 'Claude Code'],
      },
    ],
  },
  {
    id: '1',
    company: 'Agentic AI @ UIUC',
    companyLogo: agenticAiUiucLogoIcon.src,
    location: 'Champaign, Illinois',
    startDate: 'Aug 2026',
    endDate: 'Present',
    duration: calculateDuration('Aug 2026', 'Present'),
    roles: [
      {
        title: 'president',
        startDate: 'Aug 2026',
        endDate: 'Present',
        duration: calculateDuration('Aug 2026', 'Present'),
        description: [
          'leading the biggest ai student organization on uiuc campus | fostering ai fluency by mimicking the build night / build sesh experience from the sf/bay to uiuc',
        ],
        skills: [],
        media: [
          {
            url: 'https://agenticaiuiuc.com/',
            title: 'Agentic AI @ UIUC',
            description:
              'Student AI consultants at the University of Illinois. Real clients, shipped systems, and weekly build nights.',
            image: '/media/agentic-ai-uiuc-site.png',
          },
          {
            url: 'https://github.com/Agentic-AI-UIUC/elonmusk',
            title: 'Agentic-AI-UIUC/elonmusk',
            description:
              "AI Discord bot that answers from your server's own message history, cites jump links, and respects channel permissions. Built internally for Agentic AI @ UIUC.",
            image: 'https://opengraph.githubassets.com/1/Agentic-AI-UIUC/elonmusk',
          },
        ],
      },
    ],
  },
  {
    id: '9',
    company: 'Databricks',
    companyLogo: databricksLogoIcon.src,
    startDate: 'May 2026',
    endDate: 'Present',
    duration: calculateDuration('May 2026', 'Present'),
    roles: [
      {
        title: 'student fellowship',
        startDate: 'May 2026',
        endDate: 'Present',
        duration: calculateDuration('May 2026', 'Present'),
        description: [
          'building practical and scalable Databricks solutions with mentor guidance, while deepening technical expertise and organizing campus hackathons and events in collaboration with Databricks!!',
        ],
        skills: ['Azure Databricks', 'Databricks', 'Business Intelligence (BI)', 'Data Engineering'],
      },
    ],
  },
  {
    id: '13',
    company: 'VoiceOS (YC P25)',
    companyLogo: voiceosLogoIcon.src,
    startDate: 'Sep 2026',
    endDate: 'Present',
    duration: calculateDuration('Sep 2026', 'Present'),
    roles: [
      {
        title: 'product manager',
        startDate: 'Sep 2026',
        endDate: 'Present',
        duration: calculateDuration('Sep 2026', 'Present'),
        description: [
          '**contract position via agentic ai @ uiuc** | leading an engineering team within agentic ai @ uiuc',
          'driving voice productivity for operating systems',
          'aligning with an engineering team on product requirements and product design regarding various MCP integrations for VoiceOS (i.e. DoorDash, TikTok, GitHub, Microsoft Suite, Salesforce etc.)',
        ],
        skills: ['Agentic AI Development', 'Model Context Protocol (MCP)'],
        media: [
          {
            url: 'https://github.com/Agentic-AI-UIUC/voiceos-integrations',
            title: 'Agentic-AI-UIUC/voiceos-integrations',
            description: 'voice os (yc p25) mcp integrations built by Agentic AI @ UIUC MTS',
            image: 'https://opengraph.githubassets.com/1/Agentic-AI-UIUC/voiceos-integrations',
          },
        ],
      },
    ],
  },
  {
    id: '12',
    company: 'Epic Games',
    companyLogo: epicGamesLogoIcon.src,
    startDate: 'May 2026',
    endDate: 'Dec 2026',
    duration: calculateDuration('May 2026', 'Dec 2026'),
    roles: [
      {
        title: 'oss developer',
        startDate: 'May 2026',
        endDate: 'Dec 2026',
        duration: calculateDuration('May 2026', 'Dec 2026'),
        description: ['**lore**: an open source version control system designed for game developers'],
        skills: ['Rust', 'GitHub', 'Git', 'CI/CD', 'Version Control'],
        media: [
          {
            url: 'https://github.com/EpicGames/lore/commit/ed0299b7e5dc9f88ba2c5f5931295867e54b5895',
            title: 'lore-server: Support file:// JWKS endpoints in JWK service',
            description: 'fixes #32 · +95 −28 in lore-server/src/auth/jwk.rs',
            image:
              'https://opengraph.githubassets.com/1/EpicGames/lore/commit/ed0299b7e5dc9f88ba2c5f5931295867e54b5895',
          },
        ],
      },
    ],
  },
  {
    id: '2',
    company: 'Sapience Inc',
    companyLogo: sapienceLogoIcon.src,
    location: 'Naperville, Illinois',
    startDate: 'Jun 2025',
    endDate: 'Aug 2025',
    duration: calculateDuration('Jun 2025', 'Aug 2025'),
    roles: [
      {
        title: 'google cloud ai & data intern',
        employmentType: 'Internship',
        startDate: 'Jun 2025',
        endDate: 'Aug 2025',
        duration: calculateDuration('Jun 2025', 'Aug 2025'),
        description: [
          'summer 2025 | interned at client IAA (Insurance Auto Auctions) on the data science & data engineering team 🚗',
          'google gemini and python **extract** important data from automobile registration documents → **transform** into structured JSON → **load** into Azure Blob Storage',
        ],
        skills: [
          'Google Cloud Platform',
          'Microsoft Azure',
          'Vertex AI',
          'Agile Project Management',
          'Prompt Engineering',
          'Python',
          'SQL',
        ],
      },
    ],
  },
  {
    id: '3',
    company: 'Illini VEX Robotics',
    companyLogo: ivrLogoIcon.src,
    location: 'Champaign, Illinois',
    startDate: 'Aug 2024',
    endDate: 'May 2025',
    duration: calculateDuration('Aug 2024', 'May 2025'),
    roles: [
      {
        title: 'vex software - ai & ml research and development',
        startDate: 'Aug 2024',
        endDate: 'May 2025',
        duration: calculateDuration('Aug 2024', 'May 2025'),
        description: [
          "**ai/ml research & development**: built and optimized reinforcement learning models using PyTorch, OpenAI Gym, and Unity's MLAgents framework for simulated environments",
        ],
        skills: ['C#', 'Unity', '.NET', 'Python', 'Artificial Intelligence (AI)', 'Machine Learning'],
        media: [
          {
            url: 'https://github.com/abhay-harpalani/vex-software',
            title: 'abhay-harpalani/vex-software',
            description: "github repo for the vex robotics r&d fall '24 / spring '25 project",
            image: 'https://opengraph.githubassets.com/1/abhay-harpalani/vex-software',
          },
          {
            url: 'https://github.com/kidskoding/neural-network',
            title: 'kidskoding/neural-network',
            description: 'I decided to create a neural network in C++ to show and explain ML, DL, and RL training',
            image: 'https://opengraph.githubassets.com/1/kidskoding/neural-network',
          },
        ],
      },
    ],
  },
  {
    id: '4',
    company: 'kidskoding.com',
    companyLogo: kidskodingLogoIcon.src,
    startDate: 'Sep 2018',
    endDate: 'Aug 2023',
    duration: calculateDuration('Sep 2018', 'Aug 2023'),
    roles: [
      {
        title: 'founder',
        startDate: 'Sep 2018',
        endDate: 'Aug 2023',
        duration: calculateDuration('Sep 2018', 'Aug 2023'),
        description: ['founded and scaled an edtech platform teaching coding to 1,000+ students'],
        skills: ['Cursor', 'Claude Code', 'Astro', 'Tailwind CSS', 'Go', 'MongoDB', 'Node'],
      },
    ],
  },
];
