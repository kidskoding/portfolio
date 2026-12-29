import uiucLogoIcon from '../assets/illini-logo.png';
import codepathLogoIcon from '../assets/codepath-logo.png';
import type { ExperienceRole } from './experience';

export interface Education {
  id: string;
  institution: string;
  institutionLogo: string;
  degree: string;
  field: string;
  concentration?: string;
  location?: string;
  startDate?: string;
  endDate: string;
  description?: string[];
  coursework?: string[];
  media?: ExperienceRole['media'];
}

export const educations: Education[] = [
  {
    id: '1',
    institution: 'University of Illinois Urbana-Champaign',
    institutionLogo: uiucLogoIcon.src,
    degree: 'Bachelor of Science',
    field: 'Computer Science and Education',
    concentration: 'Learning Sciences and Learning Technologies',
    startDate: 'Aug 2024',
    endDate: 'May 2027',
    description: [],
    coursework: [
      'Software Design',
      'Discrete & Data Structures',
      'Computer Architecture',
      'Algorithms',
      'Programming Languages & Compilers',
      'Artificial Intelligence',
      'Machine Learning',
      'Data Science',
      'Database Systems',
      'Data Mining',
    ],
  },
  {
    id: '2',
    institution: 'CodePath',
    institutionLogo: codepathLogoIcon.src,
    degree: 'Technical Interview Prep',
    field: 'Data Structures & Algorithms',
    startDate: 'Jun 2026',
    endDate: 'Aug 2026',
    description: [
      'writing optimal solutions and analyzing time and space complexity for programming problems using data structures and algorithms',
    ],
    media: [
      {
        url: '/certs/codepath-tip102.pdf',
        title: 'CodePath Intermediate Technical Interview Prep',
        description: 'certificate of achievement · summer 2026',
        image: '/certs/codepath-tip102.png',
      },
    ],
  },
];
