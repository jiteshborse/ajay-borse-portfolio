export const PROFILE = {
  name: 'Ajay Borse',
  firstName: 'Ajay',
  lastName: 'Borse',
  roleShort: 'Full-Stack Developer',
  tagline:
    'Full-Stack Developer | Java | Spring Boot | React.js | Node.js | Python | PostgreSQL | Exploring AI/ML & Generative AI',
  email: 'borseajay266@gmail.com',
  phone: '+91 7972944722',
  phoneHref: 'tel:+917972944722',
  location: 'Maharashtra, India',
  availability: 'Available for Work',
  socials: {
    linkedin: 'https://www.linkedin.com/in/ajay-borse-4a437a344/',
    github: 'https://github.com/ajay-borse',
    substack: 'https://substack.com/@ajayborse',
  },
  aboutNarrative:
    "I am a Full-Stack Developer driven by curiosity and clean engineering. From architecting secure REST APIs in Java Spring Boot, Node.js, and Django to crafting responsive interfaces in React.js and TypeScript, I build software that solves real-world problems. Currently pursuing my MCA at MIT World Peace University, Pune, I love turning complex workflows into reliable, scalable systems — while actively exploring Data Structures, System Design, Machine Learning, and Generative AI.",
  aboutShort:
    'Passionate Full-Stack Developer pursuing MCA at MIT-WPU, Pune. Focused on scalable backend engineering, modern React interfaces, and applied AI.',
};

export interface JournalEntry {
  pageNum: string;
  dateLabel: string;
  tag: string;
  title: string;
  subtitle: string;
  bullets: string[];
  stickyNote?: {
    metric: string;
    label: string;
    rotation: string;
  };
  handwriting: string;
  highlight?: string;
  techChipList?: string[];
  footerNote: string;
}

export const JOURNAL_PAGES: JournalEntry[] = [
  {
    pageNum: '01',
    dateLabel: 'AUG 2026 – DEC 2026 · NASHIK (HYBRID)',
    tag: 'INTERNSHIP',
    title: 'Software Engineer Intern',
    subtitle: 'Kantex Technologies',
    highlight: 'Expense Voucher Management System',
    bullets: [
      'Built full-stack modules using Node.js, Express.js, React.js, Tailwind CSS, and PostgreSQL.',
      'Digitized employee expense creation, approval, and tracking with role-based CRUD workflows.',
      'Engineered responsive, accessible frontend screens tailored to multi-role enterprise teams.',
    ],
    stickyNote: {
      metric: '62 / 62',
      label: 'Automated Backend Tests Passed (100%)',
      rotation: '-rotate-3',
    },
    handwriting: 'Shipping reliable workflows beats flashy shortcuts every single time.',
    footerNote: 'Kantex Technologies · Engineering Log',
  },
  {
    pageNum: '02',
    dateLabel: 'BACKEND & SECURITY NOTES',
    tag: 'ARCHITECTURE',
    title: 'Auth, RBAC & Auditability',
    subtitle: 'Production API Craft',
    highlight: 'Zero-Trust Access Control',
    bullets: [
      'Designed secure RESTful APIs protected with JWT authentication and strict RBAC guards.',
      'Modeled relational PostgreSQL schemas cleanly using Prisma ORM for traceable mutations.',
      'Integrated digital signature uploads and immutable audit trail logging across approvals.',
    ],
    handwriting: 'Every state change leaves a verifiable trail.',
    footerNote: 'API Design · Security & Integrity',
  },
  {
    pageNum: '03',
    dateLabel: 'QUALITY & COLLABORATION',
    tag: 'TESTING',
    title: 'Automated Verification',
    subtitle: 'Engineering Discipline',
    highlight: '100% Backend Test Pass Rate',
    bullets: [
      'Authored 62 automated backend tests validating auth flows, permissions, edge cases & CRUD.',
      'Refined frontend responsiveness and accessibility across desktop and mobile viewports.',
      'Maintained clean, modular codebases ready for collaborative iteration and code reviews.',
    ],
    stickyNote: {
      metric: 'RBAC',
      label: 'Role-Gated CRUD + Audit Trail',
      rotation: 'rotate-2',
    },
    handwriting: 'Tests turn late-night deploys into calm mornings.',
    footerNote: 'Reliability · Accessibility · Craft',
  },
  {
    pageNum: '04',
    dateLabel: 'NOV 2025 – AUG 2026 · PUNE',
    tag: 'CAMPUS ROLE',
    title: 'Placement Cell Member',
    subtitle: 'MIT-WPU Placement Cell, Alumni & IR',
    highlight: 'Bridging Students & Industry',
    bullets: [
      'Acted as the key communication link between students and the Placement Cell team.',
      'Broadcast placement updates, internship opportunities, and recruitment schedules accurately.',
      'Assisted with campus recruitment coordination and active student engagement initiatives.',
    ],
    handwriting: 'Clear communication scales trust faster than anything else.',
    footerNote: 'MIT World Peace University · Leadership',
  },
  {
    pageNum: '05',
    dateLabel: '2022 – 2027 · ACADEMICS',
    tag: 'MILESTONES',
    title: 'Academic Journey & Wins',
    subtitle: 'MIT-WPU Pune & NMU',
    highlight: 'Inter-Dept Ideathon Winner (2025)',
    bullets: [
      'MCA at MIT-WPU, Pune (Jul 2025 – Jun 2027) · Grade A · Serving as Class Representative (CR).',
      'BCA at North Maharashtra University (Jun 2022 – May 2025) · CGPA 7.60.',
      'Finalist at Inter-College Hackathon, CMCS College Nashik (2024) & community clean-up drives.',
    ],
    stickyNote: {
      metric: 'Grade A',
      label: 'MCA · MIT-WPU · CR & Winner',
      rotation: '-rotate-2',
    },
    handwriting: 'Curious student first, dependable builder always.',
    footerNote: 'Honors · Leadership · Community',
  },
  {
    pageNum: '06',
    dateLabel: 'TOOLBOX & PRINCIPLES',
    tag: 'INDEX CARD',
    title: 'Core Engineering Stack',
    subtitle: 'Languages, Frameworks & Data',
    bullets: [
      'Strong focus on clean architecture, DSA problem solving, DBMS fundamentals, and OOP.',
      'Actively building at the intersection of Full-Stack engineering, Cloud & Generative AI.',
    ],
    techChipList: [
      'Java',
      'Spring Boot',
      'Python',
      'Django',
      'JavaScript',
      'TypeScript',
      'React.js',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'REST APIs',
      'PostgreSQL',
      'MySQL',
      'MongoDB',
      'Prisma ORM',
      'JWT Auth',
      'Git & GitHub',
      'Postman',
    ],
    handwriting: 'Simple systems that scale cleanly.',
    footerNote: 'End of Field Journal · Ready to Ship',
  },
];

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  duration: string;
  accent: string;
  accentSoft: string;
  gradientBg: string;
  description: string;
  highlights: string[];
  tech: string[];
  liveUrl?: string;
  githubUrl: string;
  previewType: 'voucher' | 'stockmind' | 'dairy';
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'expense-voucher',
    number: '01',
    title: 'Expense Voucher Management System',
    subtitle: 'Enterprise Approval & Audit Platform',
    duration: 'Aug 2026 – Nov 2026',
    accent: '#4f46e5',
    accentSoft: 'rgba(79, 70, 229, 0.16)',
    gradientBg: 'from-[#171936] via-[#101225] to-[#0a0b14]',
    description:
      'A full-stack platform built to digitize and streamline employee expense creation, role-based approval workflows, digital signature verification, and complete financial audit tracking.',
    highlights: [
      'Role-Based Access Control (RBAC) with JWT-secured RESTful APIs in Node.js & Express.js.',
      'PostgreSQL database architected cleanly with Prisma ORM and end-to-end audit trails.',
      'Digital signature uploads paired with responsive React.js & Tailwind CSS interfaces.',
      'Verified by 62 automated backend tests achieving a 100% pass rate.',
    ],
    tech: ['React.js', 'Vite', 'Tailwind CSS', 'Node.js', 'Express.js', 'PostgreSQL', 'Prisma ORM'],
    githubUrl: 'https://github.com/ajay-borse',
    previewType: 'voucher',
  },
  {
    id: 'stockmind-ai',
    number: '02',
    title: 'StockMind AI',
    subtitle: 'AI Stock Prediction & Portfolio Manager',
    duration: 'Aug 2026 – Sep 2026',
    accent: '#10B981',
    accentSoft: 'rgba(16, 185, 129, 0.16)',
    gradientBg: 'from-[#0c251d] via-[#081914] to-[#060c0a]',
    description:
      'A fintech intelligence platform combining historical market analysis, next-day price-direction machine learning predictions, and unified portfolio, watchlist, and transaction management.',
    highlights: [
      'Predicts next-day stock price direction using the previous 10 days of historical data.',
      'Achieved approximately 74% accuracy across the evaluated historical dataset.',
      'Complete portfolio tracking, custom watchlists, and transaction history workflows.',
      'JWT-secured Django REST backend on Render paired with a Vercel-hosted frontend.',
    ],
    tech: ['Python', 'Django', 'Machine Learning', 'PostgreSQL', 'JavaScript', 'JWT'],
    liveUrl: 'https://stock-predictor-o486.vercel.app/login',
    githubUrl: 'https://github.com/ajay-borse',
    previewType: 'stockmind',
  },
  {
    id: 'dairy-erp',
    number: '03',
    title: 'Dairy ERP System',
    subtitle: 'Operations, Billing & Inventory Suite',
    duration: 'Jan 2026 – Apr 2026',
    accent: '#E11D48',
    accentSoft: 'rgba(225, 29, 72, 0.16)',
    gradientBg: 'from-[#2a0f18] via-[#190a10] to-[#0d070a]',
    description:
      'An end-to-end ERP solution engineered to manage daily dairy operations — unifying milk collection logs, customer accounts, automated billing cycles, inventory control, and reporting.',
    highlights: [
      'Streamlined daily milk collection entries with customer-level ledgers and accounts.',
      'Automated billing calculations reducing manual reconciliation across cycles.',
      'Real-time inventory tracking and structured operational report generation.',
      'Type-safe frontend backed by Java Spring Boot REST services and PostgreSQL.',
    ],
    tech: ['Java', 'Spring Boot', 'PostgreSQL', 'TypeScript', 'REST APIs'],
    liveUrl: 'https://dairy-erp-alpha.vercel.app/',
    githubUrl: 'https://github.com/ajay-borse',
    previewType: 'dairy',
  },
];

export type TechColumnKey = 'frontend' | 'languages' | 'backend' | 'storage' | 'tools';

export interface TechNode {
  id: string;
  label: string;
  column: TechColumnKey;
  row: number; // 0-indexed vertical order inside column
  color: string;
  shortIcon: string;
  // Stage 1 ellipse offset in percentage around (50, 50)
  orbitX: number;
  orbitY: number;
}

export const TECH_COLUMNS: { key: TechColumnKey; label: string; x: number }[] = [
  { key: 'frontend', label: 'FRONTEND & UI', x: 14 },
  { key: 'languages', label: 'LANGUAGES', x: 32 },
  { key: 'backend', label: 'CORE & BACKEND', x: 50 },
  { key: 'storage', label: 'DATA & ORM', x: 68 },
  { key: 'tools', label: 'TOOLS & AI', x: 86 },
];

export const TECH_NODES: TechNode[] = [
  // Frontend & UI (x: 14%)
  { id: 'react', label: 'React.js', column: 'frontend', row: 0, color: '#61dafb', shortIcon: 'Re', orbitX: 20, orbitY: 28 },
  { id: 'tailwind', label: 'Tailwind CSS', column: 'frontend', row: 1, color: '#38bdf8', shortIcon: 'Tw', orbitX: 12, orbitY: 46 },
  { id: 'htmlcss', label: 'HTML / CSS', column: 'frontend', row: 2, color: '#fb923c', shortIcon: '</>', orbitX: 16, orbitY: 68 },
  { id: 'ts', label: 'TypeScript', column: 'frontend', row: 3, color: '#3b82f6', shortIcon: 'TS', orbitX: 28, orbitY: 80 },

  // Languages (x: 32%)
  { id: 'java', label: 'Java', column: 'languages', row: 0, color: '#f97316', shortIcon: 'Jv', orbitX: 34, orbitY: 20 },
  { id: 'python', label: 'Python', column: 'languages', row: 1, color: '#facc15', shortIcon: 'Py', orbitX: 28, orbitY: 36 },
  { id: 'js', label: 'JavaScript', column: 'languages', row: 2, color: '#eab308', shortIcon: 'JS', orbitX: 38, orbitY: 72 },
  { id: 'sql', label: 'SQL', column: 'languages', row: 3, color: '#60a5fa', shortIcon: 'SQ', orbitX: 44, orbitY: 86 },

  // Core & Backend (x: 50%)
  { id: 'springboot', label: 'Spring Boot', column: 'backend', row: 0, color: '#22c55e', shortIcon: 'SB', orbitX: 50, orbitY: 16 },
  { id: 'node', label: 'Node.js', column: 'backend', row: 1, color: '#4ade80', shortIcon: 'Nd', orbitX: 48, orbitY: 32 },
  { id: 'express', label: 'Express.js', column: 'backend', row: 2, color: '#e4e4e7', shortIcon: 'Ex', orbitX: 54, orbitY: 66 },
  { id: 'django', label: 'Django', column: 'backend', row: 3, color: '#10b981', shortIcon: 'Dj', orbitX: 59, orbitY: 82 },

  // Data & ORM (x: 68%)
  { id: 'postgres', label: 'PostgreSQL', column: 'storage', row: 0, color: '#60a5fa', shortIcon: 'Pg', orbitX: 66, orbitY: 22 },
  { id: 'mysql', label: 'MySQL', column: 'storage', row: 1, color: '#38bdf8', shortIcon: 'My', orbitX: 74, orbitY: 36 },
  { id: 'mongo', label: 'MongoDB', column: 'storage', row: 2, color: '#22c55e', shortIcon: 'Mg', orbitX: 72, orbitY: 70 },
  { id: 'prisma', label: 'Prisma ORM', column: 'storage', row: 3, color: '#c4b5fd', shortIcon: 'Pr', orbitX: 66, orbitY: 84 },

  // Tools & AI (x: 86%)
  { id: 'jwt', label: 'JWT & REST', column: 'tools', row: 0, color: '#f472b6', shortIcon: 'JW', orbitX: 82, orbitY: 26 },
  { id: 'git', label: 'Git & GitHub', column: 'tools', row: 1, color: '#f87171', shortIcon: 'Gt', orbitX: 88, orbitY: 44 },
  { id: 'postman', label: 'Postman', column: 'tools', row: 2, color: '#fb923c', shortIcon: 'Pm', orbitX: 85, orbitY: 64 },
  { id: 'genai', label: 'AI / GenAI', column: 'tools', row: 3, color: '#a78bfa', shortIcon: 'AI', orbitX: 78, orbitY: 78 },
];

export const TECH_CONNECTIONS: [string, string][] = [
  ['react', 'java'],
  ['react', 'js'],
  ['tailwind', 'js'],
  ['htmlcss', 'js'],
  ['ts', 'js'],
  ['ts', 'sql'],
  ['java', 'springboot'],
  ['python', 'django'],
  ['js', 'node'],
  ['js', 'express'],
  ['sql', 'springboot'],
  ['sql', 'django'],
  ['springboot', 'postgres'],
  ['springboot', 'mysql'],
  ['node', 'postgres'],
  ['node', 'mongo'],
  ['express', 'prisma'],
  ['django', 'postgres'],
  ['postgres', 'jwt'],
  ['postgres', 'genai'],
  ['mysql', 'git'],
  ['mongo', 'postman'],
  ['prisma', 'jwt'],
  ['jwt', 'git'],
  ['git', 'postman'],
  ['postman', 'genai'],
];

export const EDUCATION = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'MIT World Peace University, Pune',
    duration: 'July 2025 – June 2027',
    score: 'Grade: A',
    accent: '#58a6ff',
    highlights: [
      'Currently pursuing MCA in Computer Science.',
      'Class Representative (CR).',
      'Winner – Inter-Department Ideathon 2025.',
      'Focus: Software Engineering, DSA, DBMS, OOP, Web Development & AI.',
    ],
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'North Maharashtra University',
    duration: 'June 2022 – May 2025',
    score: 'CGPA: 7.60',
    accent: '#818cf8',
    highlights: [
      'Finalist – Inter-College Hackathon, CMCS College, Nashik (2024).',
      'Participated in community initiatives and organized clean-up drives.',
    ],
  },
];

export const CERTIFICATIONS = [
  {
    title: 'BCG X GenAI Job Simulation',
    issuer: 'Forage',
    tag: 'Generative AI',
  },
  {
    title: 'AI in Action Job Simulation',
    issuer: 'Forage',
    tag: 'Applied AI',
  },
  {
    title: 'Networking Basics',
    issuer: 'Cisco Networking Academy',
    tag: 'Networking',
  },
  {
    title: 'Introduction to Java Spring Framework 101',
    issuer: 'Simplilearn',
    tag: 'Backend',
  },
  {
    title: 'Deloitte Data Analytics Job Simulation',
    issuer: 'Forage',
    tag: 'Analytics',
  },
];

export const ACHIEVEMENTS = [
  {
    title: 'Winner – Inter-Department Ideathon',
    meta: 'MIT-WPU · 2025',
  },
  {
    title: 'Finalist – Inter-College Hackathon',
    meta: 'CMCS College, Nashik · 2024',
  },
  {
    title: 'Class Representative (CR)',
    meta: 'MCA · MIT-WPU',
  },
  {
    title: 'Software Engineering Internship',
    meta: 'Kantex Technologies · Completed',
  },
];

export const INTERESTS = [
  'Full-Stack Development',
  'Backend Engineering',
  'Data Structures & Algorithms',
  'Artificial Intelligence',
  'Generative AI',
  'Machine Learning',
  'System Design',
  'Cloud Technologies',
];

export const EXTRA_TOOLS = ['VS Code', 'IntelliJ IDEA', 'Vite', 'Prisma ORM', 'JWT Auth', 'Git & GitHub', 'Postman'];
