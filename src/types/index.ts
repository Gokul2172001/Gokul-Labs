/* ── Blog ────────────────────────────────────────────────────────────── */
export interface BlogPost {
  slug:        string
  title:       string
  excerpt:     string
  content:     string
  coverImage:  string
  date:        string
  readingTime: string
  categories:  string[]
  tags:        string[]
  featured:    boolean
  published:   boolean
  seo?: {
    title?:       string
    description?: string
    keywords?:    string[]
  }
}

/* ── Project ─────────────────────────────────────────────────────────── */
export interface Project {
  slug:             string
  title:            string
  description:      string
  longDescription:  string
  heroImage:        string
  screenshots:      string[]
  techStack:        TechItem[]
  categories:       string[]
  tags:             string[]
  features:         string[]
  challenges:       string[]
  learnings:        string[]
  folderStructure?: string
  githubUrl?:       string
  liveUrl?:         string
  docsUrl?:         string
  relatedProjects:  string[]
  featured:         boolean
  status:           'completed' | 'in-progress' | 'planned'
  date:             string
}

/* ── Experience ──────────────────────────────────────────────────────── */
export interface Experience {
  id:               string
  company:          string
  role:             string
  type:             string
  location:         string
  startDate:        string
  endDate:          string | 'Present'
  description:      string
  responsibilities: string[]
  achievements:     string[]
  technologies:     string[]
  companyLogo?:     string
  companyUrl?:      string
  current:          boolean
}

/* ── Skill ───────────────────────────────────────────────────────────── */
export interface Skill {
  name:        string
  icon:        string
  category:    SkillCategory
  proficiency: number        // 0–100
  years:       number
  featured:    boolean
}

export type SkillCategory =
  | 'automation'
  | 'programming'
  | 'api-testing'
  | 'performance'
  | 'frameworks'
  | 'tools'
  | 'cloud'
  | 'devops'
  | 'ai'
  | 'methodologies'

/* ── GitHub ──────────────────────────────────────────────────────────── */
export interface GitHubStats {
  username:      string
  name:          string
  bio:           string
  avatar:        string
  followers:     number
  following:     number
  publicRepos:   number
  totalStars:    number
  totalCommits:  number
  topLanguages:  { name: string; percentage: number; color: string }[]
  contributions: number[][]   // weeks × days (GitHub contribution grid)
  pinnedRepos:   GitHubRepo[]
}

export interface GitHubRepo {
  name:        string
  description: string
  url:         string
  stars:       number
  forks:       number
  language:    string
  updatedAt:   string
  topics:      string[]
}

/* ── LeetCode ────────────────────────────────────────────────────────── */
export interface LeetCodeStats {
  username:       string
  totalSolved:    number
  easySolved:     number
  mediumSolved:   number
  hardSolved:     number
  easyTotal:      number
  mediumTotal:    number
  hardTotal:      number
  acceptanceRate: number
  ranking:        number
  streak:         number
  recentSubmissions: {
    title:    string
    slug:     string
    status:   'Accepted' | 'Wrong Answer' | 'Time Limit Exceeded'
    language: string
    time:     string
  }[]
}

/* ── Nav ─────────────────────────────────────────────────────────────── */
export interface NavItem {
  label:     string
  href:      string
  icon?:     string
  children?: NavItem[]
  external?: boolean
}

/* ── Misc ────────────────────────────────────────────────────────────── */
export interface TechItem {
  name:  string
  icon?: string
  color?: string
}

export interface TimelineEntry {
  year:        string
  title:       string
  description: string
  type:        'education' | 'work' | 'achievement' | 'project'
}

export interface Certificate {
  title:      string
  issuer:     string
  date:       string
  credlyUrl?: string
  image?:     string
}

export interface SearchResult {
  type:    'blog' | 'project' | 'skill' | 'experience'
  title:   string
  excerpt: string
  href:    string
  tags:    string[]
}

export interface SiteConfig {
  name:        string
  title:       string
  description: string
  url:         string
  author: {
    name:     string
    email:    string
    linkedin: string
    github:   string
    medium:   string
    leetcode: string
    twitter?: string
  }
  og: {
    image: string
  }
}
