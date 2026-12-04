export type PosterTheme = 'amber-neural' | 'teal-diagnostic' | 'crimson-gate' | 'signal-pulse';

export interface ProjectItem {
  id: string;
  reelCode: string;
  title: string;
  tagline: string;
  stack: string[];
  description: string;
  liveUrl: string;
  githubUrl: string;
  posterTheme: PosterTheme;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ar-tadss',
    reelCode: 'REEL 01',
    title: 'AR-TaDSS',
    tagline: 'AR-Based Tamil and English Dyslexia Screening',
    stack: ['React', 'Three.js', 'Node.js', 'SQLite', 'Unity AR Foundation'],
    description:
      'Developed a dual-language screening platform with interactive AR tasks, response-time tracking and risk summaries, integrating React, Three.js, Node.js, SQLite and Unity AR Foundation.',
    // TODO: Add live deployment URL when available
    liveUrl: '',
    // TODO: Add GitHub repository URL when public
    githubUrl: '',
    posterTheme: 'amber-neural',
  },
  {
    id: 'saraswathy-lab',
    reelCode: 'REEL 02',
    title: 'Saraswathy Lab & Medicals',
    tagline: 'Diagnostic Services Website',
    stack: ['Next.js', 'Prisma', 'Neon PostgreSQL', 'Vercel'],
    description:
      'Built and deployed a website with a diagnostic test catalog, enquiry forms and an admin dashboard using Next.js, Prisma, Neon PostgreSQL and Vercel.',
    liveUrl: 'https://www.saraswathylab.com/',
    // TODO: Add GitHub repository URL when available
    githubUrl: '',
    posterTheme: 'teal-diagnostic',
  },
  {
    id: 'hostel-leave-system',
    reelCode: 'REEL 03',
    title: 'Digital Hostel Leave Management System',
    tagline: 'Role-Based Campus Leave & QR Gate Verification',
    stack: ['MERN Stack'],
    description:
      'Implemented student leave requests, warden approvals and QR-based security verification with role-based access, analytics and Twilio integration.',
    liveUrl: 'https://hostel-leave-system.vercel.app/',
    // TODO: Add GitHub repository URL when available
    githubUrl: '',
    posterTheme: 'crimson-gate',
  },
  {
    id: 'superpaac',
    reelCode: 'REEL 04',
    title: 'SuperPaac',
    tagline: 'Anonymous Student-Mentor Chat',
    stack: ['React Native', 'Firebase'],
    description:
      'Developed a real-time mobile mentorship platform using React Native and Firebase, with anonymous student identities, role-based access and live messaging.',
    liveUrl: 'https://superpaac.vercel.app/login',
    // TODO: Add GitHub repository URL when available
    githubUrl: '',
    posterTheme: 'signal-pulse',
  },
];
