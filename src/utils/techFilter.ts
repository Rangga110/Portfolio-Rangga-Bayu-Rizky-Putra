import { AWARDS, CERTIFICATIONS, PROJECTS } from '../content/portfolio';

interface TechRelation {
  projectIds: string[];
  credentialIds: string[];
  techTerms: string[];
}

const TECH_RELATIONS: Record<string, TechRelation> = {
  // Data & Databases
  PostgreSQL: {
    projectIds: ['bandulan', 'reloka'],
    credentialIds: [],
    techTerms: ['PostgreSQL'],
  },
  MySQL: {
    projectIds: [],
    credentialIds: [],
    techTerms: ['MySQL'],
  },
  'Microsoft SQL Server': {
    projectIds: [],
    credentialIds: [],
    techTerms: ['Microsoft SQL Server', 'SQL Server'],
  },
  'Data Analysis & BI Fundamentals': {
    projectIds: ['bandulan', 'dunhill-case'],
    credentialIds: ['award-3cc-bplan'],
    techTerms: ['Systems Analysis', 'IS/IT Strategy', 'PostgreSQL'],
  },

  // Engineering
  TypeScript: {
    projectIds: ['bandulan', 'reloka'],
    credentialIds: [],
    techTerms: ['TypeScript'],
  },
  'Laravel 12': {
    projectIds: [],
    credentialIds: [],
    techTerms: ['Laravel'],
  },
  Python: {
    projectIds: ['python-undo-redo'],
    credentialIds: [],
    techTerms: ['Python'],
  },
  Java: {
    projectIds: [],
    credentialIds: [],
    techTerms: ['Java'],
  },
  HTML: {
    projectIds: ['web-daftar-tugas'],
    credentialIds: [],
    techTerms: ['HTML', 'HTML5'],
  },
  'Kotlin (Jetpack Compose)': {
    projectIds: ['cream-crust'],
    credentialIds: [],
    techTerms: ['Kotlin', 'Jetpack Compose', 'SharedPreferences'],
  },
  Flutter: {
    projectIds: [],
    credentialIds: [],
    techTerms: ['Flutter'],
  },

  // Product & Modeling
  'Figma (html.to.design)': {
    projectIds: ['hiking-redesign'],
    credentialIds: [],
    techTerms: ['Figma', 'UI/UX Design', 'Design Systems'],
  },
  FigJam: {
    projectIds: ['pos-redesign'],
    credentialIds: [],
    techTerms: ['FigJam', 'Nielsen Heuristics', 'Mobile UX'],
  },
  'draw.io': {
    projectIds: ['cpm-cooperative'],
    credentialIds: [],
    techTerms: ['draw.io'],
  },
  'Critical Path Method (CPM)': {
    projectIds: ['cpm-cooperative'],
    credentialIds: ['award-pkkmb-committee'],
    techTerms: ['Critical Path Method', 'IT Project Management'],
  },
  'Google AI Studio': {
    projectIds: [],
    credentialIds: [],
    techTerms: ['Google AI Studio'],
  },

  // Delivery & Concepts
  Docker: {
    projectIds: [],
    credentialIds: [],
    techTerms: ['Docker'],
  },
  Vercel: {
    projectIds: ['bandulan', 'reloka'],
    credentialIds: [],
    techTerms: ['Vercel'],
  },
  'Git / GitHub': {
    projectIds: ['reloka', 'web-daftar-tugas'],
    credentialIds: [],
    techTerms: ['Git', 'GitHub'],
  },
  'VS Code': {
    projectIds: [],
    credentialIds: [],
    techTerms: ['VS Code', 'Visual Studio Code'],
  },
  'macOS Workflow': {
    projectIds: [],
    credentialIds: [],
    techTerms: ['macOS'],
  },
  'AI & Blockchain Concepts': {
    projectIds: ['dklms', 'reloka'],
    credentialIds: ['cert-iot-webinar', 'award-3cc-bplan'],
    techTerms: ['AI Concepts', 'Blockchain Concepts', 'AI Matching'],
  },

  // Coursework
  'IT Project Management (CPM)': {
    projectIds: ['cpm-cooperative'],
    credentialIds: ['award-pkkmb-committee', 'award-3cc-bplan'],
    techTerms: ['IT Project Management', 'Critical Path Method', 'draw.io'],
  },
  'Information Systems Analysis': {
    projectIds: ['dunhill-case', 'dklms', 'bandulan'],
    credentialIds: ['cert-huawei-network', 'cert-iot-webinar', 'award-3cc-bplan'],
    techTerms: ['Systems Analysis', 'IS/IT Strategy', 'Systems Architecture'],
  },
  'Database Systems': {
    projectIds: ['bandulan'],
    credentialIds: [],
    techTerms: ['PostgreSQL'],
  },
  'UI/UX Design': {
    projectIds: ['hiking-redesign', 'pos-redesign', 'cream-crust'],
    credentialIds: ['award-3cc-bplan'],
    techTerms: ['UI/UX Design', 'Figma', 'FigJam', 'Mobile UX', 'Design Systems', 'Jetpack Compose'],
  },
};

const TECH_ALIASES: Record<string, string> = {
  // Map project tech tokens to canonical skill/coursework badges
  kotlin: 'Kotlin (Jetpack Compose)',
  'jetpack compose': 'Kotlin (Jetpack Compose)',
  figma: 'Figma (html.to.design)',
  'design systems': 'UI/UX Design',
  'mobile ux': 'UI/UX Design',
  'critical path method': 'Critical Path Method (CPM)',
  'it project management': 'IT Project Management (CPM)',
  'systems analysis': 'Information Systems Analysis',
  'is/it strategy': 'Information Systems Analysis',
  'systems architecture': 'Information Systems Analysis',
  'ai concepts': 'AI & Blockchain Concepts',
  'blockchain concepts': 'AI & Blockchain Concepts',
  'ai matching': 'AI & Blockchain Concepts',
  'nielsen heuristics': 'FigJam',
  // Short labels used in Hero coursework strip
  cpm: 'IT Project Management (CPM)',
  'is analysis': 'Information Systems Analysis',
  databases: 'Database Systems',
  'ui/ux': 'UI/UX Design',
  html5: 'HTML',
  vscode: 'VS Code',
  'visual studio code': 'VS Code',
};

export function normalizeTechLabel(label: string): string {
  const trimmed = label.trim();
  if (TECH_RELATIONS[trimmed]) return trimmed;
  const alias = TECH_ALIASES[trimmed.toLowerCase()];
  return alias || trimmed;
}

export function getRelatedProjectIds(selectedTech: string | null): Set<string> {
  if (!selectedTech) return new Set();
  const canonical = normalizeTechLabel(selectedTech);
  const relation = TECH_RELATIONS[canonical];

  if (relation) {
    return new Set(relation.projectIds);
  }

  const target = canonical.toLowerCase();
  return new Set(
    PROJECTS.filter((project) =>
      project.tech.some((term) => term.toLowerCase() === target)
    ).map((project) => project.id)
  );
}

export function getRelatedCredentialIds(selectedTech: string | null): Set<string> {
  if (!selectedTech) return new Set();
  const canonical = normalizeTechLabel(selectedTech);
  const relation = TECH_RELATIONS[canonical];
  if (!relation) return new Set();
  return new Set(relation.credentialIds);
}

export function isProjectTechMatched(projectTech: string, selectedTech: string | null): boolean {
  if (!selectedTech) return false;
  const canonical = normalizeTechLabel(selectedTech);
  const relation = TECH_RELATIONS[canonical];
  const lower = projectTech.toLowerCase();

  if (relation) {
    return relation.techTerms.some((term) => term.toLowerCase() === lower);
  }
  return lower === canonical.toLowerCase();
}

export function getTechMatchCounts(tech: string): {
  projects: number;
  credentials: number;
  certifications: number;
  awards: number;
  total: number;
} {
  const projectIds = getRelatedProjectIds(tech);
  const credentialIds = getRelatedCredentialIds(tech);
  const certifications = CERTIFICATIONS.filter((c) => credentialIds.has(c.id)).length;
  const awards = AWARDS.filter((a) => credentialIds.has(a.id)).length;
  const credentials = certifications + awards;
  return {
    projects: projectIds.size,
    credentials,
    certifications,
    awards,
    total: projectIds.size + credentials,
  };
}
