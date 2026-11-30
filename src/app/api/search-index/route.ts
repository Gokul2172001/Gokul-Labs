import { NextResponse } from 'next/server'
import { getAllBlogPosts, getAllExperience, getAllProjects, getAllSkillGroups } from '@/lib/content'
import type { SearchResult } from '@/types'

export const revalidate = 3600

export async function GET() {
  const results: SearchResult[] = [
    ...getAllBlogPosts().map((b) => ({
      type: 'blog' as const,
      title: b.title,
      excerpt: b.excerpt,
      href: `/blog/${b.slug}`,
      tags: b.tags,
    })),
    ...getAllProjects().map((p) => ({
      type: 'project' as const,
      title: p.title,
      excerpt: p.summary,
      href: '/#projects',
      tags: [p.company, p.domain, ...p.technologies],
    })),
    ...getAllSkillGroups().map((g) => ({
      type: 'skill' as const,
      title: g.title,
      excerpt: g.items.join(', '),
      href: '/#skills',
      tags: g.items,
    })),
    ...getAllExperience().map((e) => ({
      type: 'experience' as const,
      title: `${e.role}, ${e.company}`,
      excerpt: e.summary,
      href: '/#experience',
      tags: e.technologies,
    })),
  ]
  return NextResponse.json(results)
}
