import type { Metadata } from 'next'
import { notFound }       from 'next/navigation'
import Link               from 'next/link'
import { MDXRemote }      from 'next-mdx-remote/rsc'
import { ArrowLeft, Clock, Calendar, Tag, Share2 } from 'lucide-react'
import { getAllBlogPosts, getBlogPostBySlug } from '@/lib/content'
import { formatDate }     from '@/lib/utils'
import { CodeBlock }      from '@/components/blog/CodeBlock'
import { TableOfContents }from '@/components/blog/TableOfContents'

interface Props { params: { slug: string } }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getBlogPostBySlug(params.slug)
  if (!post) return { title: 'Post Not Found' }
  return {
    title:       post.seo?.title       ?? post.title,
    description: post.seo?.description ?? post.excerpt,
    keywords:    post.seo?.keywords    ?? post.tags,
    openGraph: {
      title:       post.title,
      description: post.excerpt,
      type:        'article',
      publishedTime: post.date,
      tags:        post.tags,
    },
  }
}

export function generateStaticParams() {
  return getAllBlogPosts().map((p) => ({ slug: p.slug }))
}

const MDX_COMPONENTS = {
  pre: ({ children, ...props }: React.HTMLAttributes<HTMLPreElement>) => (
    <CodeBlock {...props}>{children}</CodeBlock>
  ),
}

export default function BlogPostPage({ params }: Props) {
  const post = getBlogPostBySlug(params.slug)
  if (!post) notFound()

  const all   = getAllBlogPosts()
  const idx   = all.findIndex((p) => p.slug === post.slug)
  const prev  = all[idx + 1]
  const next  = all[idx - 1]

  return (
    <div className="pt-28 pb-24">
      <div className="section-container">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-12">
            {/* Main content */}
            <article>
              {/* Back */}
              <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-[var(--text-muted)] hover:text-brand-400 transition-colors mb-8">
                <ArrowLeft className="h-4 w-4" aria-hidden />Back to Blog
              </Link>

              {/* Categories */}
              <div className="flex flex-wrap gap-2 mb-4">
                {post.categories.map((c) => (
                  <span key={c} className="px-3 py-1 rounded-full text-xs font-medium bg-purple-600/10 text-purple-400 border border-purple-500/20">{c}</span>
                ))}
              </div>

              {/* Title */}
              <h1 className="heading-xl text-[var(--text-primary)] mb-6">{post.title}</h1>

              {/* Meta */}
              <div className="flex flex-wrap items-center gap-6 mb-8 pb-8 border-b border-[var(--border-subtle)] text-sm text-[var(--text-muted)]">
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" aria-hidden />
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4" aria-hidden />{post.readingTime}
                </span>
                <div className="flex flex-wrap gap-1 ml-auto">
                  {post.tags.map((t) => (
                    <Link key={t} href={`/blog?tag=${t}`} className="flex items-center gap-1 text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/5 hover:bg-brand-600/10 hover:text-brand-400 transition-colors">
                      <Tag className="h-2.5 w-2.5" aria-hidden />#{t}
                    </Link>
                  ))}
                </div>
              </div>

              {/* MDX content */}
              <div className="prose-custom">
                <MDXRemote source={post.content} components={MDX_COMPONENTS} />
              </div>

              {/* Prev / Next */}
              <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-8 border-t border-[var(--border-subtle)]">
                {prev && (
                  <Link href={`/blog/${prev.slug}`} className="glass border border-[var(--border-default)] rounded-xl p-4 hover:border-brand-500/30 transition-all group">
                    <div className="text-xs text-[var(--text-muted)] mb-1">← Previous</div>
                    <div className="text-sm font-medium text-[var(--text-primary)] group-hover:text-brand-400 line-clamp-2">{prev.title}</div>
                  </Link>
                )}
                {next && (
                  <Link href={`/blog/${next.slug}`} className="glass border border-[var(--border-default)] rounded-xl p-4 hover:border-brand-500/30 transition-all group text-right sm:col-start-2">
                    <div className="text-xs text-[var(--text-muted)] mb-1">Next →</div>
                    <div className="text-sm font-medium text-[var(--text-primary)] group-hover:text-brand-400 line-clamp-2">{next.title}</div>
                  </Link>
                )}
              </div>
            </article>

            {/* Sidebar */}
            <aside className="hidden lg:block">
              <div className="sticky top-24 space-y-6">
                <TableOfContents content={post.content} />
              </div>
            </aside>
          </div>
        </div>
      </div>
    </div>
  )
}
