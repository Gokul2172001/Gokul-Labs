/* ── Blog ────────────────────────────────────────────────────────────── */
export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  content: string
  coverImage: string
  date: string
  readingTime: string
  categories: string[]
  tags: string[]
  featured: boolean
  published: boolean
  seo?: { title?: string; description?: string; keywords?: string[] }
}

/* ── Profile ─────────────────────────────────────────────────────────── */
export interface Profile {
  role: string
  summary: string
  facts: { label: string; value: string }[]
  about: string[]
  focus: { title: string; description: string }[]
  education: { institution: string; degree: string; period: string; place: string }[]
}

/* ── Experience ──────────────────────────────────────────────────────── */
export interface Experience {
  id: string
  company: string
  role: string
  location: string
  startDate: string
  endDate: string
  current: boolean
  context: string
  summary: string
  highlights: string[]
  details: string[]
  technologies: string[]
}

/* ── Projects ────────────────────────────────────────────────────────── */
export type ProjectKind = 'automation' | 'performance' | 'testing'

export interface Project {
  slug: string
  title: string
  company: string
  domain: string
  status: string
  kind: ProjectKind
  featured: boolean
  defaultOpen?: boolean
  summary: string
  highlights: string[]
  technologies: string[]
}

export interface PersonalProject {
  id: string
  name: string
  description: string
  technologies: string[]
  repoName?: string
  note?: string
}

/* ── Skills ──────────────────────────────────────────────────────────── */
export interface SkillGroup {
  id: string
  title: string
  items: string[]
  note?: string
}

/* ── Workflow and AI ─────────────────────────────────────────────────── */
export interface WorkflowContent {
  intro: string
  pipelineTitle: string
  pipeline: { label: string; detail: string }[]
  items: { id: string; title: string; description: string; tags: string[] }[]
}

/* ── Achievements ────────────────────────────────────────────────────── */
export interface Achievements {
  stats: { value: string; label: string; href: string }[]
  runtimeTitle: string
  runtimeNote: string
  runtime: { label: string; minutes: number; display: string; kind: 'suite' | 'combined' }[]
  results: { title: string; description: string }[]
  certifications: { title: string; issuer: string }[]
}

/* ── GitHub ──────────────────────────────────────────────────────────── */
export interface GitHubRepo {
  name: string
  description: string
  url: string
  language: string
  updatedAt: string
  stars: number
}

/* ── Navigation and search ───────────────────────────────────────────── */
export interface NavItem {
  label: string
  href: string
  id: string
}

export interface SearchResult {
  type: 'blog' | 'project' | 'skill' | 'experience'
  title: string
  excerpt: string
  href: string
  tags: string[]
}
