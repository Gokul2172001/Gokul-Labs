import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import readingTime from 'reading-time'
import type { BlogPost, Project, Experience, Skill } from '@/types'

const CONTENT_DIR = path.join(process.cwd(), 'content')

function getFiles(dir: string): string[] {
  const full = path.join(CONTENT_DIR, dir)
  if (!fs.existsSync(full)) return []
  return fs.readdirSync(full).filter((f) => /\.(md|mdx)$/.test(f))
}

function readFile(dir: string, filename: string) {
  const full = path.join(CONTENT_DIR, dir, filename)
  const raw = fs.readFileSync(full, 'utf-8')
  const { data, content } = matter(raw)
  const slug = filename.replace(/\.(md|mdx)$/, '')
  return { slug, data, content }
}

/* ── Blog ─────────────────────────────────────────────────────────── */
export function getAllBlogPosts(): BlogPost[] {
  return getFiles('blogs')
    .map((f) => {
      const { slug, data, content } = readFile('blogs', f)
      const rt = readingTime(content)
      return {
        slug,
        title:       data.title       ?? 'Untitled',
        excerpt:     data.excerpt      ?? '',
        content,
        coverImage:  data.coverImage   ?? '/images/blog/default.jpg',
        date:        data.date         ?? new Date().toISOString(),
        readingTime: rt.text,
        categories:  data.categories   ?? [],
        tags:        data.tags         ?? [],
        featured:    data.featured     ?? false,
        published:   data.published    ?? true,
        seo:         data.seo,
      } satisfies BlogPost
    })
    .filter((p) => p.published)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return getAllBlogPosts().find((p) => p.slug === slug)
}

export function getFeaturedPosts(count = 3): BlogPost[] {
  const all = getAllBlogPosts()
  const featured = all.filter((p) => p.featured)
  return (featured.length >= count ? featured : all).slice(0, count)
}

/* ── Projects ─────────────────────────────────────────────────────── */
export function getAllProjects(): Project[] {
  const jsonPath = path.join(CONTENT_DIR, 'projects', 'projects.json')
  if (!fs.existsSync(jsonPath)) return []
  const raw = JSON.parse(fs.readFileSync(jsonPath, 'utf-8')) as Project[]
  return raw.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getAllProjects().find((p) => p.slug === slug)
}

export function getFeaturedProjects(count = 3): Project[] {
  return getAllProjects().filter((p) => p.featured).slice(0, count)
}

/* ── Experience ───────────────────────────────────────────────────── */
export function getAllExperience(): Experience[] {
  const jsonPath = path.join(CONTENT_DIR, 'experience', 'experience.json')
  if (!fs.existsSync(jsonPath)) return []
  return JSON.parse(fs.readFileSync(jsonPath, 'utf-8')) as Experience[]
}

/* ── Skills ───────────────────────────────────────────────────────── */
export function getAllSkills(): Skill[] {
  const jsonPath = path.join(CONTENT_DIR, 'skills', 'skills.json')
  if (!fs.existsSync(jsonPath)) return []
  return JSON.parse(fs.readFileSync(jsonPath, 'utf-8')) as Skill[]
}

export function getSkillsByCategory(category: string): Skill[] {
  return getAllSkills().filter((s) => s.category === category)
}
