import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import readingTime from 'reading-time'
import type {
  Achievements,
  BlogPost,
  Experience,
  PersonalProject,
  Profile,
  Project,
  SkillGroup,
  WorkflowContent,
} from '@/types'

const CONTENT_DIR = path.join(process.cwd(), 'content')

function readJson<T>(...segments: string[]): T | null {
  const full = path.join(CONTENT_DIR, ...segments)
  if (!fs.existsSync(full)) return null
  return JSON.parse(fs.readFileSync(full, 'utf-8')) as T
}

/* ── Structured content (JSON) ───────────────────────────────────────── */
export const getProfile = () => readJson<Profile>('profile', 'profile.json')
export const getAllExperience = () => readJson<Experience[]>('experience', 'experience.json') ?? []
export const getAllProjects = () => readJson<Project[]>('projects', 'projects.json') ?? []
export const getAllSkillGroups = () => readJson<SkillGroup[]>('skills', 'skills.json') ?? []
export const getPersonalProjects = () =>
  readJson<PersonalProject[]>('personal-projects', 'personal-projects.json') ?? []
export const getWorkflow = () => readJson<WorkflowContent>('workflow', 'workflow.json')
export const getAchievements = () => readJson<Achievements>('achievements', 'achievements.json')

/* ── Blog (MDX) ──────────────────────────────────────────────────────── */
function getBlogFiles(): string[] {
  const dir = path.join(CONTENT_DIR, 'blogs')
  if (!fs.existsSync(dir)) return []
  return fs.readdirSync(dir).filter((f) => /\.(md|mdx)$/.test(f))
}

export function getAllBlogPosts(): BlogPost[] {
  return getBlogFiles()
    .map((filename) => {
      const raw = fs.readFileSync(path.join(CONTENT_DIR, 'blogs', filename), 'utf-8')
      const { data, content } = matter(raw)
      return {
        slug: filename.replace(/\.(md|mdx)$/, ''),
        title: data.title ?? 'Untitled',
        excerpt: data.excerpt ?? '',
        content,
        coverImage: data.coverImage ?? '',
        date: data.date ?? new Date().toISOString(),
        readingTime: readingTime(content).text,
        categories: data.categories ?? [],
        tags: data.tags ?? [],
        featured: data.featured ?? false,
        published: data.published ?? true,
        seo: data.seo,
      } satisfies BlogPost
    })
    .filter((p) => p.published)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return getAllBlogPosts().find((p) => p.slug === slug)
}
