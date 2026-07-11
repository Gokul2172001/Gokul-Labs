import type { Metadata } from 'next'
import Link from 'next/link'
import { BookMarked, Clock, ArrowRight } from 'lucide-react'
import { getAllBlogPosts } from '@/lib/content'
import { formatDate } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Case Studies',
  description: 'Deep-dive engineering articles — architecture decisions, automation challenges, and solutions.',
}

export default async function CaseStudiesPage() {
  // Case studies are blogs tagged 'case-study'
  const all = await getAllBlogPosts()
  const caseStudies = all.filter((p) => p.tags.includes('case-study') || p.categories.includes('Case Study'))

  return (
    <div className="pt-28 pb-24">
      <div className="section-container">
        <div className="mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-brand-500/30 text-brand-400 text-sm font-medium mb-6">
            <BookMarked className="h-4 w-4" aria-hidden />Deep Dives
          </span>
          <h1 className="heading-display text-[var(--text-primary)] mb-4">Case Studies</h1>
          <p className="text-[var(--text-secondary)] text-lg max-w-xl">
            Long-form engineering articles documenting real problems, architecture decisions, challenges, and what I learned building automation systems.
          </p>
        </div>

        {caseStudies.length === 0 ? (
          <div className="text-center py-24">
            <BookMarked className="h-16 w-16 mx-auto mb-4 text-brand-400/20" aria-hidden />
            <p className="text-[var(--text-secondary)] mb-2">Case studies coming soon.</p>
            <p className="text-sm text-[var(--text-muted)]">
              Add a blog post with tag <code className="text-brand-400">case-study</code> to populate this page.
            </p>
          </div>
        ) : (
          <div className="space-y-6 max-w-3xl">
            {caseStudies.map((cs) => (
              <article key={cs.slug}
                className="glass border border-[var(--border-default)] rounded-2xl p-8 hover:border-brand-500/30 transition-all duration-200 group">
                <div className="flex flex-wrap gap-2 mb-4">
                  {cs.categories.map((c) => (
                    <span key={c} className="px-2.5 py-1 rounded-full text-xs bg-brand-600/10 text-brand-400 border border-brand-500/20">{c}</span>
                  ))}
                </div>
                <h2 className="heading-md text-[var(--text-primary)] mb-3 group-hover:text-brand-400 transition-colors">
                  <Link href={`/blog/${cs.slug}`}>{cs.title}</Link>
                </h2>
                <p className="text-[var(--text-secondary)] mb-6 leading-relaxed">{cs.excerpt}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-sm text-[var(--text-muted)]">
                    <time dateTime={cs.date}>{formatDate(cs.date)}</time>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" aria-hidden />{cs.readingTime}
                    </span>
                  </div>
                  <Link href={`/blog/${cs.slug}`}
                    className="flex items-center gap-1.5 text-sm font-medium text-brand-400 hover:text-brand-300 transition-colors">
                    Read Case Study <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
