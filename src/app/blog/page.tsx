import type { Metadata } from 'next'
import Link from 'next/link'
import { Clock, Tag, Search } from 'lucide-react'
import { getAllBlogPosts } from '@/lib/content'
import { formatDate, uniqueTags } from '@/lib/utils'
import type { BlogPost } from '@/types'

export const metadata: Metadata = {
  title: 'Blog',
  description: '20+ articles on test automation, Playwright, TypeScript, BDD, and modern QA engineering practices.',
}

export default async function BlogPage({
  searchParams,
}: {
  searchParams: { tag?: string; q?: string }
}) {
  const allPosts = await getAllBlogPosts()
  const tags     = uniqueTags(allPosts)

  let posts = allPosts
  if (searchParams.tag) posts = posts.filter((p) => p.tags.includes(searchParams.tag!))
  if (searchParams.q)   {
    const q = searchParams.q.toLowerCase()
    posts = posts.filter(
      (p) => p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q),
    )
  }

  return (
    <div className="pt-28 pb-24">
      <div className="section-container">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-purple-500/30 text-purple-400 text-sm font-medium mb-6">
            Writing
          </span>
          <h1 className="heading-display text-[var(--text-primary)] mb-4">
            Blog &amp; Articles
          </h1>
          <p className="text-[var(--text-secondary)] text-lg">
            Thoughts on test automation, quality engineering, Playwright, TypeScript, BDD, and building better software.
          </p>
        </div>

        {/* Search + filter */}
        <form method="GET" className="mb-12 flex flex-wrap gap-4 items-start">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-muted)]" aria-hidden />
            <input
              name="q"
              defaultValue={searchParams.q}
              placeholder="Search articles…"
              className="pl-10 pr-4 py-2.5 w-72 rounded-xl glass border border-[var(--border-default)] bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-brand-500/50"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/blog"
              className={`px-3 py-1.5 rounded-lg text-sm border transition-colors ${!searchParams.tag ? 'bg-brand-600/20 border-brand-500/40 text-brand-400' : 'glass border-[var(--border-default)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'}`}
            >
              All
            </Link>
            {tags.map((tag) => (
              <Link
                key={tag}
                href={`/blog?tag=${tag}`}
                className={`px-3 py-1.5 rounded-lg text-sm border transition-colors ${searchParams.tag === tag ? 'bg-brand-600/20 border-brand-500/40 text-brand-400' : 'glass border-[var(--border-default)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'}`}
              >
                #{tag}
              </Link>
            ))}
          </div>
        </form>

        {/* Post grid */}
        {posts.length === 0 ? (
          <div className="text-center py-20 text-[var(--text-muted)]">
            No articles found. <Link href="/blog" className="text-brand-400 hover:underline">Clear filters</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="glass border border-[var(--border-default)] rounded-2xl p-6 flex flex-col hover:border-brand-500/30 transition-all duration-200 group">
      <div className="flex flex-wrap gap-1.5 mb-4">
        {post.categories.slice(0, 2).map((c) => (
          <span key={c} className="px-2 py-0.5 rounded-md text-xs font-medium bg-purple-600/10 text-purple-400 border border-purple-500/20">{c}</span>
        ))}
      </div>
      <h2 className="heading-sm text-[var(--text-primary)] mb-2 group-hover:text-brand-400 transition-colors line-clamp-2 flex-1">
        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
      </h2>
      <p className="text-sm text-[var(--text-secondary)] line-clamp-2 mb-4">{post.excerpt}</p>
      <div className="flex flex-wrap gap-1 mb-4">
        {post.tags.slice(0, 3).map((t) => (
          <span key={t} className="text-[10px] font-mono text-[var(--text-muted)] px-1.5 py-0.5 rounded bg-white/5 flex items-center gap-1">
            <Tag className="h-2.5 w-2.5" aria-hidden />#{t}
          </span>
        ))}
      </div>
      <div className="flex justify-between items-center pt-4 border-t border-[var(--border-subtle)] text-xs text-[var(--text-muted)]">
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        <span className="flex items-center gap-1"><Clock className="h-3 w-3" aria-hidden />{post.readingTime}</span>
      </div>
    </article>
  )
}
