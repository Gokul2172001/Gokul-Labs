import { NextResponse } from 'next/server'
import { getAllBlogPosts, getAllProjects, getAllSkills, getAllExperience } from '@/lib/content'
import type { SearchResult } from '@/types'

export const revalidate = 3600

export async function GET() {
  const [blogs, projects, skills, experience] = await Promise.all([
    getAllBlogPosts(),
    getAllProjects(),
    getAllSkills(),
    getAllExperience(),
  ])

  const results: SearchResult[] = [
    ...blogs.map((b) => ({
      type:    'blog'   as const,
      title:   b.title,
      excerpt: b.excerpt,
      href:    `/blog/${b.slug}`,
      tags:    b.tags,
    })),
    ...projects.map((p) => ({
      type:    'project' as const,
      title:   p.title,
      excerpt: p.description,
      href:    `/projects/${p.slug}`,
      tags:    p.tags,
    })),
    ...skills.map((s) => ({
      type:    'skill'  as const,
      title:   s.name,
      excerpt: `${s.category} — ${s.proficiency}% proficiency`,
      href:    '/skills',
      tags:    [s.category],
    })),
    ...experience.map((e) => ({
      type:    'experience' as const,
      title:   `${e.role} @ ${e.company}`,
      excerpt: e.description,
      href:    '/experience',
      tags:    e.technologies,
    })),
  ]

  return NextResponse.json(results)
}
