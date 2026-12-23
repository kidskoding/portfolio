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
        title: 'Cloud and Integration Engineering Intern',
        employmentType: 'Internship',
        startDate: 'May 2027',
        endDate: 'Aug 2027',
        duration: calculateDuration('May 2027', 'Aug 2027'),
        description: ['Incoming for summer 2027 on the core networks infrastructure team'],
        skills: ['Kubernetes', 'Linux', 'Amazon Web Services', 'EKS', 'TCP/IP'],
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
        title: 'Student Fellow',
        startDate: 'May 2026',
        endDate: 'Present',
        duration: calculateDuration('May 2026', 'Present'),
        description: [
          'Building Databricks solutions with mentor guidance and organizing campus hackathons and events with Databricks',
        ],
        skills: ['Azure Databricks', 'Databricks', 'Business Intelligence (BI)', 'Data Engineering'],
      },
    ],
  },
  {
    id: '11',
    company: 'Brunswick Corporation',
    companyLogo: brunswickLogoIcon.src,
    location: 'Urbana-Champaign, Illinois',
    startDate: 'Aug 2026',
    endDate: 'Present',
    duration: calculateDuration('Aug 2026', 'Present'),
    roles: [
      {
        title: 'Software Development Engineering Intern',
        employmentType: 'Internship',
        startDate: 'Aug 2026',
        endDate: 'Present',
        duration: calculateDuration('Aug 2026', 'Present'),
        description: [
          'Boating Intelligence Design Lab at the UIUC Research Park, fall 2026 and spring 2027',
          'Full-stack development across boating intelligence apps that support the ACES (autonomous, connected, electrified, and shared) strategy',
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
        title: 'Software Engineering Intern',
        employmentType: 'Internship',
        startDate: 'May 2026',
        endDate: 'Aug 2026',
        duration: calculateDuration('May 2026', 'Aug 2026'),
        description: ['Worked on AI agents and AI governance in ServiceNow on the ITSM team'],
        skills: ['ServiceNow', 'Atlassian Suite', 'Agentic AI Development', 'Claude', 'Claude Cowork', 'Claude Code'],
      },
    ],
  },
  {
    id: '1',
    company: 'Agentic AI @ UIUC',
    companyLogo: agenticAiUiucLogoIcon.src,
    location: 'Champaign, Illinois',
    startDate: 'Feb 2026',
    endDate: 'Present',
    duration: calculateDuration('Feb 2026', 'Present'),
    roles: [
      {
        title: 'President',
        startDate: 'Aug 2026',
        endDate: 'Present',
        duration: calculateDuration('Aug 2026', 'Present'),
        description: [
          'Leading the largest AI student organization at UIUC and bringing the Bay Area build-night format to campus',
        ],
        skills: [],
      },
      {
        title: 'Member of Technical Staff',
        startDate: 'Feb 2026',
        endDate: 'Aug 2026',
        duration: calculateDuration('Feb 2026', 'Aug 2026'),
        description: [
          'Helped build a community of 200+ UIUC students who build AI agents for real business problems with coding agents',
        ],
        skills: [
          'Cursor',
          'LLMOps',
          'RAG',
          'LangChain',
          'Claude Code',
          'Agentic AI Development',
          'LangGraph',
          'Docker',
          'GitHub',
          'Vector Databases',
          'OpenAI Codex',
          'MCP',
          'Pinecone',
        ],
      },
    ],
  },
  {
    id: '13',
    company: 'VoiceOS (YC P25)',
    companyLogo: voiceosLogoIcon.src,
    location: 'San Francisco Bay Area',
    startDate: 'Sep 2026',
    endDate: 'Present',
    duration: calculateDuration('Sep 2026', 'Present'),
    roles: [
      {
        title: 'Product Manager',
        startDate: 'Sep 2026',
        endDate: 'Present',
        duration: calculateDuration('Sep 2026', 'Present'),
        description: [
          'Contract role through Agentic AI @ UIUC, leading an engineering team from the club',
          'Setting product requirements and design with engineering for VoiceOS MCP integrations, including DoorDash, TikTok, GitHub, Microsoft Office, and Salesforce',
        ],
        skills: ['Model Context Protocol (MCP)'],
      },
    ],
  },
  {
    id: '12',
    company: 'Epic Games',
    companyLogo: epicGamesLogoIcon.src,
    startDate: 'May 2026',
    endDate: 'Present',
    duration: calculateDuration('May 2026', 'Present'),
    roles: [
      {
        title: 'Open Source Developer',
        startDate: 'May 2026',
        endDate: 'Present',
        duration: calculateDuration('May 2026', 'Present'),
        description: ['Contributing to Lore, an open source version control system for game developers'],
        skills: ['Rust', 'GitHub', 'Git', 'CI/CD', 'Version Control'],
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
        title: 'Google Cloud AI & Data Intern',
        employmentType: 'Internship',
        startDate: 'Jun 2025',
        endDate: 'Aug 2025',
        duration: calculateDuration('Jun 2025', 'Aug 2025'),
        description: [
          'Placed with client IAA (Insurance Auto Auctions) on the data science and data engineering team',
          'Built a pipeline that uses Gemini and Python to extract data from vehicle registration documents into structured JSON and load it into Azure Blob Storage',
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
        title: 'AI & ML Research and Development',
        startDate: 'Aug 2024',
        endDate: 'May 2025',
        duration: calculateDuration('Aug 2024', 'May 2025'),
        description: [
          "Built and tuned reinforcement learning models with PyTorch, OpenAI Gym, and Unity's ML-Agents for simulated robot environments",
        ],
        skills: ['C#', 'Unity', '.NET', 'Python', 'Artificial Intelligence (AI)', 'Machine Learning'],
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
        title: 'Founder',
        startDate: 'Sep 2018',
        endDate: 'Aug 2023',
        duration: calculateDuration('Sep 2018', 'Aug 2023'),
        description: ['Founded and grew an edtech platform that taught coding to 1,000+ students'],
        skills: ['Cursor', 'Claude Code', 'Astro', 'Tailwind CSS', 'Go', 'MongoDB', 'Node.js'],
      },
    ],
  },
];
