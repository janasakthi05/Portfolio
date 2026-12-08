export interface SceneMeta {
  id: string;
  number: string;
  act: string;
  title: string;
  subtitle: string;
  timecodeStart: string;
}

export const SCENES: SceneMeta[] = [
  {
    id: 'scene-opening',
    number: '01',
    act: 'ACT I',
    title: 'Opening Titles',
    subtitle: 'Prologue & Billing',
    timecodeStart: '00:00:00:00',
  },
  {
    id: 'scene-protagonist',
    number: '02',
    act: 'ACT I',
    title: 'The Protagonist',
    subtitle: 'Character & Cast Sheet',
    timecodeStart: '00:00:24:08',
  },
  {
    id: 'scene-projects',
    number: '03',
    act: 'ACT II',
    title: 'Featured Presentations',
    subtitle: 'Now Showing',
    timecodeStart: '00:00:52:16',
  },
  {
    id: 'scene-certificates',
    number: '04',
    act: 'ACT II',
    title: 'Official Selections',
    subtitle: 'Credentials & Laurels',
    timecodeStart: '00:01:28:04',
  },
  {
    id: 'scene-toolkit',
    number: '05',
    act: 'ACT III',
    title: 'The Toolkit',
    subtitle: 'Camera Kit & Crew',
    timecodeStart: '00:01:56:19',
  },
  {
    id: 'scene-journey',
    number: '06',
    act: 'ACT III',
    title: 'Behind the Scenes',
    subtitle: 'Production Reel',
    timecodeStart: '00:02:24:11',
  },
  {
    id: 'scene-achievements',
    number: '07',
    act: 'ACT IV',
    title: 'Critical Reception',
    subtitle: 'Dispatches & Honors',
    timecodeStart: '00:02:51:02',
  },
  {
    id: 'scene-credits',
    number: '08',
    act: 'FINALE',
    title: 'End Credits',
    subtitle: 'Now Casting',
    timecodeStart: '00:03:18:14',
  },
];

export const HERO_ROLES = [
  'Full-stack developer',
  'Human-centered designer',
  'Applied AI explorer',
];

export const ABOUT_CONTENT = {
  greeting: 'Frame by frame, I build software that feels calm in the hand and solid under the hood.',
  narrative:
    "I'm a Computer Science and Design undergraduate seeking an entry-level Software Engineer role where I can turn full-stack engineering, database management, and problem-solving into scalable, efficient, and user-centric software.",
  objectiveVerbatim:
    'Motivated Computer Science and Design undergraduate seeking an entry-level Software Engineer position to apply technical skills in programming, full-stack development, database management, and problem-solving. Eager to contribute to scalable, efficient, and user-centric software solutions.',
  portraitPath: `${import.meta.env.BASE_URL}photo.jpg`,
  castSheet: [
    { role: 'INSTITUTION', value: 'Kongu Engineering College' },
    { role: 'PROGRAM', value: 'B.E. CSD · 2023 to 2027' },
    { role: 'DISCIPLINES', value: 'Software Engineering · HCD · Applied AI' },
    { role: 'LANGUAGES', value: 'Tamil (Native) · English (Proficient) · Hindi (Beginner)' },
  ],
};

export interface SkillGroup {
  department: string;
  rigRole: string;
  items: { name: string; note: string }[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    department: 'Languages',
    rigRole: 'Core Script & Logic',
    items: [
      { name: 'Java', note: 'Object-oriented systems & Oracle Java SE 17 craft' },
      { name: 'C', note: 'Foundational memory & algorithmic reasoning' },
      { name: 'JavaScript', note: 'Interactive UI & asynchronous runtimes' },
      { name: 'Python', note: 'Scripting, data pipelines & applied AI experiments' },
      { name: 'SQL', note: 'Relational queries, schema design & indexing' },
    ],
  },
  {
    department: 'Frontend',
    rigRole: 'Optics & Picture',
    items: [
      { name: 'React.js', note: 'Component architectures & interactive interfaces' },
      { name: 'Next.js', note: 'Full-stack SSR & production web deployments' },
      { name: 'React Native', note: 'Cross-platform real-time mobile apps' },
      { name: 'HTML', note: 'Semantic document & accessible structure' },
      { name: 'CSS', note: 'Precision layout, motion & visual polish' },
      { name: 'Tailwind CSS', note: 'Token-driven utility design systems' },
    ],
  },
  {
    department: 'Backend',
    rigRole: 'Sound & Signal Routing',
    items: [
      { name: 'Node.js', note: 'Event-driven services & API servers' },
      { name: 'Express.js', note: 'REST middleware, auth & routing' },
      { name: 'REST APIs', note: 'Clean contracts & client-server integration' },
    ],
  },
  {
    department: 'Databases',
    rigRole: 'Film Vault & Storage',
    items: [
      { name: 'MongoDB', note: 'Document modeling for MERN workflows' },
      { name: 'PostgreSQL', note: 'ACID relational persistence with Neon & Prisma' },
      { name: 'SQLite', note: 'Lightweight embedded storage for local & hybrid apps' },
      { name: 'Firebase Firestore', note: 'Real-time cloud sync & live messaging' },
    ],
  },
  {
    department: 'Tools & Platforms',
    rigRole: 'Grip, Lighting & Distribution',
    items: [
      { name: 'Git', note: 'Clean branching & commit discipline' },
      { name: 'GitHub', note: 'Source hosting & collaborative reviews' },
      { name: 'Jenkins', note: 'Automated build & CI pipelines' },
      { name: 'AWS EC2', note: 'Cloud compute & production hosting' },
      { name: 'Vercel', note: 'Zero-config edge & Next.js/Vite deployments' },
      { name: 'Render', note: 'Managed backend & service deployments' },
      { name: 'Prisma', note: 'Type-safe ORM & database migrations' },
      { name: 'Unity', note: 'Interactive 3D & AR Foundation experiences' },
      { name: 'Figma', note: 'Wireframing, prototyping & design systems' },
    ],
  },
];

export interface JourneyFrame {
  frameNumber: string;
  era: string;
  category: string;
  title: string;
  place: string;
  metric?: { value: number; decimals: number; suffix: string; label: string };
  detail: string;
}

export const JOURNEY_FRAMES: JourneyFrame[] = [
  {
    frameNumber: 'FRAME 01',
    era: '2023 – 2027',
    category: 'EDUCATION',
    title: 'B.E. Computer Science and Design Engineering',
    place: 'Kongu Engineering College',
    metric: { value: 7.52, decimals: 2, suffix: '', label: 'CGPA' },
    detail:
      'Undergraduate study bridging systems engineering, human-centered interaction design, and full-stack software delivery.',
  },
  {
    frameNumber: 'FRAME 02',
    era: '2021 – 2023',
    category: 'EDUCATION',
    title: 'Higher Secondary Education',
    place: 'Sri Vinayaga Matric Hr. Sec. School',
    metric: { value: 88.17, decimals: 2, suffix: '%', label: 'HSC (SSLC: 2021)' },
    detail:
      'Completed Higher Secondary in 2023 with 88.17%, building on SSLC (2021) fundamentals.',
  },
  {
    frameNumber: 'FRAME 03',
    era: 'TRAINING',
    category: 'IN-PLANT TRAINING',
    title: 'Game Development In-Plant Training',
    place: 'Practical Studio Immersion',
    detail:
      'Gained practical experience in game development, gameplay mechanics, performance and user experience.',
  },
  {
    frameNumber: 'FRAME 04',
    era: 'LEADERSHIP',
    category: 'CAMPUS ROLES',
    title: 'Club & Community Leadership',
    place: 'Kongu Engineering College',
    detail:
      'Chairman, Srinivasa Ramanujan Mathematics Club; Executive Member, National Service Scheme.',
  },
];

export interface AchievementItem {
  id: string;
  source: string;
  year: string;
  headline: string;
  context: string;
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'gct-cloud',
    source: 'GCT SYMPOSIUM',
    year: '2025',
    headline: 'Presented "Cloud Computing and its Advantages" at GCT (2025)',
    context: 'Paper & technical presentation on cloud infrastructure and deployment models.',
  },
  {
    id: 'kec-presentations',
    source: 'KONGU ENGINEERING COLLEGE',
    year: '2024 – 2025',
    headline:
      'Presented "Library Management System Using Java" (2025) and "Neuro Nexus" (2024) at Kongu Engineering College',
    context: 'Consecutive technical showcases across Java software systems and emerging tech.',
  },
  {
    id: 'ramanujan-club',
    source: 'LEADERSHIP CREDIT',
    year: 'CAMPUS',
    headline: 'Chairman, Srinivasa Ramanujan Mathematics Club',
    context: 'Leading analytical workshops, problem-solving sessions, and peer initiatives.',
  },
  {
    id: 'nss-exec',
    source: 'SERVICE CREDIT',
    year: 'CAMPUS',
    headline: 'Executive Member, National Service Scheme',
    context: 'Organizing community outreach and civic responsibility programs.',
  },
];

export const CONTACT_INFO = {
  email: 'janasakthip2005@gmail.com',
  phone: '+91 8610578201',
  phoneHref: 'tel:+918610578201',
  linkedin: 'https://www.linkedin.com/in/janasakthi-p',
  github: 'https://github.com/janasakthi05',
  resumePath: `${import.meta.env.BASE_URL}Janasakthi_P_Resume.pdf`,
};
