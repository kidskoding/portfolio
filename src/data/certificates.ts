import googleLogo from '../assets/google-logo.svg';
import ibmLogo from '../assets/ibm-logo.svg';

export interface CertificateFile {
  name: string;
  href: string;
}

export interface Certificate {
  id: string;
  name: string;
  issuer: string;
  issuerLogo?: string;
  issuedDate: string;
  files: CertificateFile[];
  courses?: CertificateFile[];
  skills: string[];
}

export const certificates: Certificate[] = [
  {
    id: 'ibm-watsonx',
    name: 'watsonx: Technical Essentials',
    issuer: 'IBM',
    issuerLogo: ibmLogo.src,
    issuedDate: 'Jul 2026',
    files: [
      { name: 'watsonx: Technical Essentials', href: '/certs/watsonxTechnicalEssentials_Badge20260727-21-e0qbsa.pdf' },
    ],
    skills: ['IBM watsonx', 'Generative AI'],
  },
  {
    id: 'anthropic-ai-fluency',
    name: 'AI Fluency: Framework & Foundations',
    issuer: 'Anthropic',
    issuedDate: 'Jul 2026',
    files: [{ name: 'AI Fluency: Framework & Foundations', href: '/certs/ai-fluency-foundations.pdf' }],
    skills: ['AI Fluency'],
  },
  {
    id: 'anthropic-claude-101',
    name: 'Claude 101',
    issuer: 'Anthropic',
    issuedDate: 'Jul 2026',
    files: [{ name: 'Claude 101', href: '/certs/claude-101-cert.pdf' }],
    skills: ['Claude'],
  },
  {
    id: 'google-ai-fundamentals',
    name: 'AI Fundamentals',
    issuer: 'Google',
    issuerLogo: googleLogo.src,
    issuedDate: 'Jul 2026',
    files: [{ name: 'AI Fundamentals', href: '/certs/google-ai-fundamentals.pdf' }],
    skills: ['Artificial Intelligence'],
  },
  {
    id: 'snowflake-data-engineering',
    name: 'Snowflake Data Engineering Professional Certificate',
    issuer: 'Snowflake',
    issuedDate: 'May 2026',
    files: [{ name: 'Snowflake Data Engineering', href: '/certs/snowflake-de.pdf' }],
    courses: [
      {
        name: 'Intro to Snowflake for Devs, Data Scientists, Data Engineers',
        href: '/certs/coursera-snowflake-intro.pdf',
      },
      {
        name: 'Introduction to Modern Data Engineering with Snowflake',
        href: '/certs/coursera-snowflake-modern-de.pdf',
      },
      { name: 'Advanced Data Engineering with Snowflake', href: '/certs/coursera-snowflake-advanced-de.pdf' },
    ],
    skills: ['Snowflake', 'Data Engineering'],
  },
  {
    id: 'claude-code',
    name: 'Claude Code in Action',
    issuer: 'Anthropic',
    issuedDate: 'Mar 2026',
    files: [{ name: 'Claude Code in Action', href: '/certs/anirudh-konidala-claude-code-in-action.jpg' }],
    skills: ['Claude Code'],
  },
  {
    id: 'databricks-ai-agents',
    name: 'AI Agent Fundamentals',
    issuer: 'Databricks',
    issuedDate: 'Jan 2026',
    files: [{ name: 'AI Agent Fundamentals', href: '/certs/databricks-ai-agents-cert.pdf' }],
    skills: ['Databricks'],
  },
  {
    id: 'meta-frontend',
    name: 'Meta Front End Development Capstone',
    issuer: 'Meta',
    issuedDate: 'Aug 2024',
    files: [],
    courses: [
      { name: 'Introduction to Front-End Development', href: '/certs/coursera-intro-to-front-end.pdf' },
      { name: 'Programming with JavaScript', href: '/certs/coursera-meta-js.pdf' },
      { name: 'HTML and CSS in depth', href: '/certs/coursera-html-css-advanced.pdf' },
      { name: 'React Basics', href: '/certs/coursera-meta-reactbasics.pdf' },
      { name: 'Advanced React', href: '/certs/coursera-meta-reactadvanced.pdf' },
    ],
    skills: ['Front-End Development', 'HTML', 'Cascading Style Sheets (CSS)', 'React.js', 'Git', 'JavaScript'],
  },
  {
    id: 'meta-backend',
    name: 'Meta Backend Development Capstone',
    issuer: 'Meta',
    issuedDate: 'Aug 2024',
    files: [],
    courses: [
      { name: 'Programming in Python', href: '/certs/coursera-python.pdf' },
      { name: 'Version Control', href: '/certs/coursera-version-control.pdf' },
    ],
    skills: ['Python', 'Back-End Web Development'],
  },
  {
    id: 'oracle-java',
    name: 'Oracle Certified Associate, Java SE 8 Programmer',
    issuer: 'Oracle',
    issuedDate: 'Jul 2024',
    files: [{ name: 'Oracle Certified Associate, Java SE 8 Programmer', href: '/certs/OCA-certificate.pdf' }],
    skills: ['Java', 'Computer Science'],
  },
  {
    id: 'certiport-java',
    name: 'Java IT Specialist',
    issuer: 'Certiport',
    issuedDate: 'May 2022',
    files: [],
    skills: ['Java', 'Computer Science'],
  },
];
