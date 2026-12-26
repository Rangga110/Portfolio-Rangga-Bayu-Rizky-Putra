export type ProjectCategory =
  | 'All'
  | 'Systems & Web'
  | 'Mobile & UX'
  | 'Research & Concepts';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  subtitle: string;
  summary: string;
  impact: string[];
  tech: string[];
  year: string;
  image?: string;
  imageAlt?: string;
  visualType?: 'cpm' | 'dunhill' | 'hiking' | 'pos' | 'python';
  liveUrl?: string;
  liveLabel?: string;
  repoUrl?: string;
  featured?: boolean;
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

export interface LeadershipItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  scope: string;
  highlights: string[];
}

export interface CredentialItem {
  id: string;
  type: 'certification' | 'award';
  title: string;
  issuer: string;
  year: string;
  categoryLabel: string;
  referenceCode: string;
  summary: string;
  note?: string;
  image?: string;
}

export interface JournalReference {
  name: string;
  fullName: string;
  accreditation: string;
  publisher: string;
  skNumber: string;
  eIssn: string;
  validity: string;
  disclaimer: string;
  image?: string;
}

export const PROFILE = {
  name: 'Rangga Bayu Rizky Putra',
  shortName: 'Rangga Bayu',
  initials: 'RB',
  roleHeadline:
    'Information Systems Undergraduate · Data Analytics, BI & Systems Execution',
  email: 'bayurangga480@gmail.com',
  githubUrl: 'https://github.com/Rangga110',
  linkedinUrl: 'https://www.linkedin.com/in/rangga-bayu-r-403ab6392',
  location: 'Malang, East Java',
  availability:
    'Open to Internships & Entry-Level Roles (Data Analyst, BI, IT Project / Operations)',
  heroImage: '/assets/aistudio/IMG_6936_ea150650.PNG',
};

export const EDUCATION = {
  institution: 'Universitas Merdeka Malang (UNMER Malang)',
  degree: 'Bachelor of Science in Information Systems (B.Sc.)',
  faculty: 'Faculty of Information Technology',
  nimDisplay: 'Data Analysis Track · Class 5F',
  track: 'Data Analysis Track (Class 5F, Active)',
  location: 'Malang, East Java, Indonesia',
  coursework: [
    'IT Project Management (CPM)',
    'Information Systems Analysis',
    'Database Systems',
    'UI/UX Design',
  ],
  courseworkDisplay: [
    'IT Project Management (CPM)',
    'Information Systems Analysis',
    'Database Systems',
    'UI/UX Design',
  ],
};

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Systems & Web',
  'Mobile & UX',
  'Research & Concepts',
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'data',
    title: 'Data & Databases',
    description:
      'Relational schema design, structured querying, and analytical reporting foundations.',
    skills: [
      'PostgreSQL',
      'MySQL',
      'Microsoft SQL Server',
      'Data Analysis & BI Fundamentals',
    ],
  },
  {
    id: 'engineering',
    title: 'Engineering',
    description:
      'Full-stack web applications, scripting utilities, and cross-platform mobile interfaces.',
    skills: [
      'TypeScript',
      'Laravel 12',
      'Python',
      'Java',
      'HTML',
      'Kotlin (Jetpack Compose)',
      'Flutter',
    ],
  },
  {
    id: 'product',
    title: 'Product & Modeling',
    description:
      'Interface architecture, process flow diagramming, and critical-path project scheduling.',
    skills: [
      'Figma (html.to.design)',
      'FigJam',
      'draw.io',
      'Critical Path Method (CPM)',
      'Google AI Studio',
    ],
  },
  {
    id: 'cloud',
    title: 'Delivery & Concepts',
    description:
      'Modern deployment workflows, version control, and applied emerging technology concepts.',
    skills: [
      'Docker',
      'Vercel',
      'Git / GitHub',
      'VS Code',
      'macOS Workflow',
      'AI & Blockchain Concepts',
    ],
  },
];

export const LEADERSHIP_ITEMS: LeadershipItem[] = [
  {
    id: 'bem-fti',
    role: 'Entrepreneurship Division Member',
    organization:
      'BEM FTI (Faculty of Information Technology Student Executive Board)',
    period: '2025/2026',
    scope: 'Faculty Operations',
    highlights: [
      'Supported faculty-level initiatives, program revenue operations, and collaborative student execution.',
      'Coordinated across divisions to keep program timelines, logistics, and operational records aligned.',
    ],
  },
  {
    id: 'pkkmb',
    role: 'Group Mentorship Division',
    organization: 'PKKMB Orientation Committee',
    period: '2025/2026',
    scope: 'Student Onboarding',
    highlights: [
      'Guided incoming cohorts through structured orientation stages and academic adaptation (Ref: A.204/D-II/BEMFTI//UM/XII/2025, Sept 2025).',
      'Managed onboarding workflows and coordinated daily group readiness across committee leads.',
    ],
  },
  {
    id: 'pkm-pm',
    role: 'Team Contributor',
    organization: 'PKM-PM (Community Service Student Creativity Program)',
    period: '2025',
    scope: 'Community Grant Program',
    highlights: [
      'Contributed to community-focused proposal framing, needs assessment, and structured program execution.',
    ],
  },
  {
    id: 'kkn-field',
    role: 'Active Field Participant & Visual Support',
    organization: 'Community Service Field Program · Group KKN 24',
    period: 'Active',
    scope: 'Field Execution',
    highlights: [
      'Actively participating in Group KKN 24 in Landungsari Village, Dau District, Malang Regency under faculty supervisor coordination.',
      'Provided visual design and promotional support for Pandanlandung Village initiatives.',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'bandulan',
    title: 'Sistem Insentif Keagamaan Kelurahan Bandulan (SIKB)',
    category: 'Systems & Web',
    subtitle: 'Public Sector Web App · Live Deployment (5 Roles)',
    summary:
      'Operational web application managing and verifying honorarium and religious incentive records across 5 roles (Guru TPQ, Guru Sekolah Minggu, Marbot, Perawat Jenazah, and Penjaga Makam) in Kelurahan Bandulan, Malang.',
    impact: [
      'Delivered dual-access portals for recipients and municipal officers, including a public NIK verification lookup without login.',
      'Replaced fragmented manual records with structured relational data modeling backed by PostgreSQL.',
      'Maintained a clean TypeScript web interface deployed live on Vercel.',
    ],
    tech: ['TypeScript', 'PostgreSQL', 'Vercel'],
    year: '2025–2026',
    image: '/assets/projects/bandulan-live.jpg',
    imageAlt:
      'Live screenshot of Sistem Insentif Keagamaan Kelurahan Bandulan showing dual-mode login and NIK verification lookup',
    liveUrl: 'https://sistem-intensif-keagamaan-bandulan-sage.vercel.app',
    liveLabel: 'Visit Live App',
    featured: true,
  },
  {
    id: 'reloka',
    title: 'RELOKA — Malang Moving & Freight Platform',
    category: 'Systems & Web',
    subtitle: 'Live Web & Android Platform · User & Driver Partner Modes',
    summary:
      'Moving, boarding-house relocation, and freight booking platform for Greater Malang featuring RelokaAI item scanning, dual User/Driver Partner modes, dark mode, and RelokaChain Escrow transaction protection.',
    impact: [
      'Deployed live on Vercel with a full-stack TypeScript codebase (React, Express, Drizzle/PostgreSQL, Firebase) and Android build structure.',
      'Designed transparent fare estimation flows (up to 30% student KTM discount) serving Greater Malang (UB, UM, UMM, Suhat, Sawojajar).',
      'Published source code openly on GitHub across RELOKA and RELOKA.apk repositories.',
    ],
    tech: ['TypeScript', 'PostgreSQL', 'Git / GitHub', 'Vercel', 'AI Matching'],
    year: '2026',
    image: '/assets/projects/reloka-live.jpg',
    imageAlt:
      'Live screenshot of RELOKA moving platform showing mobile frame with User and Driver Partner mode switcher',
    liveUrl: 'https://reloka-apk.vercel.app',
    liveLabel: 'Visit Live App',
    repoUrl: 'https://github.com/Rangga110/RELOKA.apk',
    featured: true,
  },
  {
    id: 'web-daftar-tugas',
    title: 'Web Daftar Tugas Sederhana',
    category: 'Systems & Web',
    subtitle: 'Lightweight Task Tracker · Live on Netlify',
    summary:
      'Minimalist browser-based task management application supporting fast task creation, All/Active/Completed status filtering, and one-click cleanup of finished items.',
    impact: [
      'Deployed live on Netlify with a clean, distraction-free card layout and instant client-side filtering.',
      'Published source code and live deployment link on GitHub.',
    ],
    tech: ['HTML', 'Git / GitHub'],
    year: '2026',
    image: '/assets/projects/tugas-live.jpg',
    imageAlt:
      'Live screenshot of Web Daftar Tugas Sederhana showing task input, status filter buttons, and clean blue gradient backdrop',
    liveUrl: 'https://web-daftar-tugas-ranggabayu.netlify.app',
    liveLabel: 'Visit Live App',
    repoUrl: 'https://github.com/Rangga110/Web-Daftar-Tugas-Sederhana',
  },
  {
    id: 'dklms',
    title: 'dKLMS (Decentralized Knowledge & LMS)',
    category: 'Research & Concepts',
    subtitle: 'Preserve Knowledge. Empower Organizations.',
    summary:
      'Concept and prototype exploring AI- and blockchain-backed organizational knowledge retention to prevent institutional memory loss across handovers and team turnover.',
    impact: [
      'Architected core retention workflows combining structured knowledge indexing with verifiable provenance concepts.',
      'Positioned the system around real operational handover challenges for growing organizations.',
    ],
    tech: ['AI Concepts', 'Blockchain Concepts', 'Systems Architecture'],
    year: '2025',
    image: '/src/assets/images/project_dklms_network_1797958897825.jpg',
    imageAlt:
      'Interlocking glass and titanium lattice representing decentralized knowledge preservation networks',
    featured: true,
  },
  {
    id: 'pepper-sort',
    title: 'PEPPER-SORT (PKM-KC Concept)',
    category: 'Research & Concepts',
    subtitle: 'Export-Grade White Pepper Processing & Sorting',
    summary:
      'Semi-automatic white pepper processing and RGB color-sorting machine concept engineered to help producers consistently meet export quality standards.',
    impact: [
      'Designed an end-to-end mechanical and optical grading concept centered on RGB color-sorting thresholds.',
      'Targeted reduction of manual sorting bottlenecks and grading inconsistency for smallholders.',
    ],
    tech: ['PKM-KC', 'RGB Color Sorting', 'Process Engineering'],
    year: '2025',
    image: '/src/assets/images/project_pepper_sort_1797958897080.jpg',
    imageAlt:
      'Precision industrial sorting concept inspired by export-grade white pepper processing',
  },
  {
    id: 'cream-crust',
    title: 'Cream & Crust (Android)',
    category: 'Mobile & UX',
    subtitle: 'Multi-Screen Cheesecake Menu Application',
    summary:
      'Native multi-screen Android menu application built with Kotlin and Jetpack Compose featuring clean navigation and lightweight local persistence.',
    impact: [
      'Implemented multi-screen declarative UI layouts using Jetpack Compose.',
      'Persisted user preferences and menu state reliably via Android SharedPreferences.',
    ],
    tech: ['Kotlin', 'Jetpack Compose', 'SharedPreferences'],
    year: '2025',
    image: '/src/assets/images/project_cream_crust_ux_1797958902114.jpg',
    imageAlt:
      'Minimalist artisan dessert studio photography for the Cream & Crust Android menu app',
  },
  {
    id: 'cpm-cooperative',
    title: 'Cooperative Loan IS Project (MPSI)',
    category: 'Systems & Web',
    subtitle: 'Critical Path Method (CPM) Schedule Analysis',
    summary:
      'IT project scheduling and dependency analysis for a cooperative loan information system applying the Critical Path Method (CPM).',
    impact: [
      'Decomposed system delivery phases into ordered work packages with explicit predecessor dependencies.',
      'Identified zero-slack critical paths to manage schedule risk and resource allocation.',
    ],
    tech: ['Critical Path Method', 'IT Project Management', 'draw.io'],
    year: '2025',
    visualType: 'cpm',
  },
  {
    id: 'dunhill-case',
    title: 'PT Dunhill Malang IS/IT Case Study',
    category: 'Research & Concepts',
    subtitle: 'Systems Evolution & Problem Exploration',
    summary:
      'Analytical case study evaluating IS/IT evolution across business operations, accompanied by a structured problem-exploration presentation deck.',
    impact: [
      'Mapped enterprise information-flow bottlenecks across operational layers.',
      'Synthesized findings into an executive-ready deck prioritizing practical system upgrades.',
    ],
    tech: ['Systems Analysis', 'IS/IT Strategy', 'Executive Deck'],
    year: '2025',
    visualType: 'dunhill',
  },
  {
    id: 'hiking-redesign',
    title: 'Hiking Ticketing App Redesign (Figma)',
    category: 'Mobile & UX',
    subtitle: 'Collaborative UI/UX Overhaul',
    summary:
      'Collaborative Figma redesign streamlining route discovery, quota verification, and permit booking flows for mountain hiking tickets.',
    impact: [
      'Restructured key booking screens to lower cognitive friction and clarify confirmation steps.',
      'Co-authored reusable interface components and interactive flows inside Figma.',
    ],
    tech: ['Figma', 'UI/UX Design', 'Design Systems'],
    year: '2025',
    visualType: 'hiking',
  },
  {
    id: 'pos-redesign',
    title: 'Mobile POS App Redesign (FigJam)',
    category: 'Mobile & UX',
    subtitle: 'Nielsen Heuristic Usability Evaluation',
    summary:
      'Usability audit and interface redesign of a mobile Point of Sale application grounded in Nielsen heuristics to speed up checkout and cut entry errors.',
    impact: [
      'Evaluated cashier transaction screens against Nielsen usability heuristics in FigJam.',
      'Simplified order review and payment confirmation states for handheld ergonomics.',
    ],
    tech: ['FigJam', 'Nielsen Heuristics', 'Mobile UX'],
    year: '2025',
    visualType: 'pos',
  },
  {
    id: 'python-undo-redo',
    title: 'Python Undo/Redo Simulator',
    category: 'Systems & Web',
    subtitle: 'Linked-List Stack Text Editor',
    summary:
      'Command-line text simulator engineered in Python implementing deterministic undo and redo history via a linked-list stack data structure.',
    impact: [
      'Implemented linked-list stack nodes supporting accurate push, pop, undo, and redo state transitions.',
      'Separated edit history from active document state for clean, inspectable execution.',
    ],
    tech: ['Python', 'Data Structures', 'Linked List'],
    year: '2024',
    visualType: 'python',
  },
];

export const CERTIFICATIONS: CredentialItem[] = [
  {
    id: 'cert-huawei-network',
    type: 'certification',
    title: 'Computer Network Fundamentals',
    issuer: 'Huawei ICT Academy',
    year: 'Nov 11, 2025',
    categoryLabel: 'Course Completion',
    referenceCode: 'ICT20251111000663',
    note: 'Course completion certificate (Indonesian track), not an official Huawei certification exam.',
    summary:
      'Completed the foundational computer networking curriculum via Huawei ICT Academy covering network architectures, protocols, and switching/routing essentials.',
    image: '/assets/certificates/cert-huawei-network.jpg',
  },
  {
    id: 'cert-iot-webinar',
    type: 'certification',
    title:
      'Webinar: "Boundless Connections: The World of IoT for the Digital Generation"',
    issuer: 'BEM FTI UNMER Malang',
    year: '2025',
    categoryLabel: 'Technical Webinar',
    referenceCode: 'A.282/D-II/BEMFTI/UM/VII/2025',
    summary:
      'Participated in a faculty-level technical webinar (original title: "Koneksi Tanpa Batas: Dunia IoT untuk Generasi Digital") exploring practical Internet of Things architectures, connected device workflows, and digital adoption.',
    image: '/assets/certificates/cert-iot-webinar.jpg',
  },
  {
    id: 'cert-pkkmb-2024',
    type: 'certification',
    title: 'PKKMB Orientation Program Participant',
    issuer: 'Universitas Merdeka Malang',
    year: 'Sept–Nov 2024',
    categoryLabel: 'University Orientation',
    referenceCode: 'KET-265.1/UM/X/2024',
    summary:
      'Verified completion of the official university orientation and academic onboarding program at Universitas Merdeka Malang.',
    image: '/assets/certificates/cert-pkkmb-2024.jpg',
  },
];

export const AWARDS: CredentialItem[] = [
  {
    id: 'award-pkkmb-committee',
    type: 'award',
    title: 'Committee Member — Group Mentorship Division (PKKMB 2025/2026)',
    issuer: 'BEM FTI UNMER Malang',
    year: 'Sept 2025',
    categoryLabel: 'Committee Recognition',
    referenceCode: 'A.204/D-II/BEMFTI//UM/XII/2025',
    summary:
      'Recognized for committee leadership and mentorship guiding incoming Faculty of Information Technology cohorts through PKKMB 2025/2026 (Sept 2–3, 2025).',
    image: '/assets/certificates/award-pkkmb-committee.jpg',
  },
  {
    id: 'award-3cc-bplan',
    type: 'award',
    title:
      'Business Plan Participant — 3CC (Collaboration, Creativity, Competition)',
    issuer: 'FTI UNMER Malang',
    year: 'May 2025',
    categoryLabel: 'Competition',
    referenceCode: 'SBP-207/3CC/FTI/UM/V/2025',
    summary:
      'Participated in the 3CC business plan competition hosted by the Faculty of Information Technology, developing structured product and feasibility concepts.',
    image: '/assets/certificates/award-3cc-bplan.jpg',
  },
  {
    id: 'award-rektor-cup',
    type: 'award',
    title: 'Certificate of Appreciation — Rector Cup 2026 (Basketball)',
    issuer: 'BEM UNMER Malang',
    year: 'May 2026',
    categoryLabel: 'Appreciation',
    referenceCode: '611/BEM-U/UM/V/2026',
    summary:
      'Awarded a Certificate of Appreciation for participation and sportsmanship representing the basketball category at Rector Cup 2026 (May 2–16, 2026).',
    image: '/assets/certificates/award-rektor-cup.jpg',
  },
];

export const JOURNAL_REFERENCE: JournalReference = {
  name: 'JAPI',
  fullName: 'Jurnal Akses Pengabdian Indonesia',
  accreditation: 'SINTA 4 Accredited',
  publisher: 'UNITRI PRESS',
  skNumber: '177/E/KPT/2024',
  eIssn: '25483463',
  validity: 'Vol. 8 No. 2 (2023) – Vol. 13 No. 1 (2028)',
  disclaimer:
    'Published co-authored article in JAPI Vol. 11 No. 1 (2026), pp. 19–24 — "Peningkatan Kualitas Layanan melalui Implementasi Alat Antropometri Berbasis IoT Dan Sistem Pendataan Web Di Posyandu Flamboyan, Kota Malang" (DOI: 10.33366/japi.v11i1.8029).',
  image: '/assets/certificates/ref-japi-sinta4.jpg',
};
