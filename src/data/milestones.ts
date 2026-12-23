export interface Milestone {
  hash: string;
  type: string;
  msg: string;
  date: string;
  tag?: string;
  href?: string;
}

export const milestones: Milestone[] = [
  {
    hash: '2f9c7a1',
    type: 'feat(career)',
    msg: 'incoming Ericsson cloud & integration engineering intern',
    href: '/resume',
    date: 'May 2027',
    tag: 'HEAD',
  },
  {
    hash: '6e1b3d8',
    type: 'feat(career)',
    msg: 'product manager at VoiceOS (YC P25)',
    href: '/resume',
    date: 'Sep 2026',
  },
  {
    hash: '5a7c2e9',
    type: 'feat(clubs)',
    msg: 'president of Agentic AI @ UIUC',
    href: '/resume',
    date: 'Aug 2026',
  },
  {
    hash: '8d4a6f2',
    type: 'feat(career)',
    msg: 'accepted Brunswick SDE internship offer',
    href: '/resume',
    date: 'Aug 2026',
  },
  {
    hash: '4c8d1f7',
    type: 'feat(oss)',
    msg: 'contributing to Epic Games Lore, a VCS for game devs',
    href: '/resume',
    date: 'Jun 2026',
  },
  {
    hash: '7b2e9c4',
    type: 'feat(fellowship)',
    msg: 'joined the Databricks student fellowship',
    href: '/resume',
    date: 'May 2026',
  },
  {
    hash: 'a7f3d2e',
    type: 'feat(career)',
    msg: 'accepted T-Mobile SWE internship offer',
    href: '/resume',
    date: 'Apr 2026',
  },
  {
    hash: 'b9c1e45',
    type: 'feat(ambassador)',
    msg: 'joined Microsoft Student Ambassador program',
    date: 'Apr 2026',
  },
  {
    hash: 'c4d8f12',
    type: 'feat(oss)',
    msg: 'contributing to Microsoft OSS: Rust and automation',
    date: 'Mar 2026',
  },
  {
    hash: 'd2a9b67',
    type: 'feat(clubs)',
    msg: 'member of technical staff at Agentic AI @ UIUC',
    href: '/resume',
    date: 'Feb 2026',
  },
  {
    hash: 'e5c3f89',
    type: 'feat(career)',
    msg: 'interned at Sapience: Google Cloud AI and data engineering',
    href: '/resume',
    date: 'Jun 2025',
  },
  {
    hash: 'f1b7e34',
    type: 'feat(clubs)',
    msg: 'joined Illini VEX Robotics: AI/ML R&D',
    href: '/resume',
    date: 'Aug 2024',
  },
  {
    hash: '9e4d2c1',
    type: 'chore(edu)',
    msg: 'started CS + Education @ UIUC',
    href: '/resume',
    date: 'Aug 2024',
  },
  {
    hash: '3f8a5b6',
    type: 'feat(startup)',
    msg: 'founded KidsKoding, 1,000+ students taught',
    href: '/resume',
    date: 'Sep 2018',
  },
];

export const commitTypeColor: Record<string, string> = {
  'feat(career)': 'var(--color-nvim-orange)',
  'feat(fellowship)': 'var(--color-nvim-red)',
  'feat(clubs)': 'var(--color-nvim-aqua)',
  'feat(ambassador)': 'var(--color-nvim-blue)',
  'feat(oss)': 'var(--color-nvim-purple)',
  'feat(startup)': 'var(--color-nvim-green)',
  'chore(edu)': 'var(--color-nvim-fg3)',
};
