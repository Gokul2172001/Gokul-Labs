import type { Metadata } from 'next'
import Link from 'next/link'
import { getAllBlogPosts } from '@/lib/content'
import { formatDate, uniqueTags } from '@/lib/utils'
import { siteConfig } from '@/lib/config'

export const metadata: Metadata = {
  title: 'Articles',
  description: 'Articles by Gokul E on test automation, Playwright and TypeScript.',
}

export default function BlogPage({ searchParams }: { searchParams: { tag?: string } }) {
  const all = getAllBlogPosts()
  const posts = searchParams.tag ? all.filter((p) => p.tags.includes(searchParams.tag as string)) : all
  const tags = uniqueTags(all)

  return (
    <div className="container-page max-w-3xl py-16 md:py-20">
      <h1 className="text-h2">Articles</h1>

      {all.length === 0 ? (
        <p className="mt-4 text-lg text-muted">
          No articles are published on this site yet. My 20+ technical articles are on{' '}
          <a href={siteConfig.author.medium} target="_blank" rel="noopener noreferrer" className="link-quiet">
            Medium
          </a>
          . To publish here, add an .mdx file to <code>content/blogs</code>.
        </p>
      ) : (
        <>
          {tags.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Filter by tag">
              <li>
                <Link href="/blog" className="rounded-md border border-line px-2.5 py-1 text-sm hover:border-accent">
                  All
                </Link>
              </li>
              {tags.map((t) => (
                <li key={t}>
                  <Link
                    href={`/blog?tag=${encodeURIComponent(t)}`}
                    className="rounded-md border border-line px-2.5 py-1 text-sm hover:border-accent"
                  >
                    {t}
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <ul className="mt-8 divide-y divide-line border-y border-line">
            {posts.map((post) => (
              <li key={post.slug} className="py-6">
                <h2 className="text-xl font-semibold">
                  <Link href={`/blog/${post.slug}`} className="hover:text-accent-ink">
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-2 text-muted">{post.excerpt}</p>
                <p className="mt-3 text-sm text-muted">
                  <time dateTime={post.date}>{formatDate(post.date)}</time> &middot; {post.readingTime}
                </p>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}
