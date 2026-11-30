import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { MDXRemote } from 'next-mdx-remote/rsc'
import remarkGfm from 'remark-gfm'
import rehypeSlug from 'rehype-slug'
import rehypeHighlight from 'rehype-highlight'
import { ArrowLeft } from 'lucide-react'
import { getAllBlogPosts, getBlogPostBySlug } from '@/lib/content'
import { formatDate } from '@/lib/utils'
import { CodeBlock } from '@/components/blog/CodeBlock'
import { TableOfContents } from '@/components/blog/TableOfContents'

interface Props {
  params: { slug: string }
}

export function generateStaticParams() {
  return getAllBlogPosts().map((p) => ({ slug: p.slug }))
}

export function generateMetadata({ params }: Props): Metadata {
  const post = getBlogPostBySlug(params.slug)
  if (!post) return { title: 'Article not found' }
  return {
    title: post.seo?.title ?? post.title,
    description: post.seo?.description ?? post.excerpt,
    keywords: post.seo?.keywords ?? post.tags,
    openGraph: { type: 'article', title: post.title, description: post.excerpt, publishedTime: post.date },
  }
}

const components = {
  pre: (props: React.HTMLAttributes<HTMLPreElement>) => <CodeBlock {...props} />,
}

export default function BlogPostPage({ params }: Props) {
  const post = getBlogPostBySlug(params.slug)
  if (!post) notFound()

  const all = getAllBlogPosts()
  const index = all.findIndex((p) => p.slug === post.slug)
  const newer = index > 0 ? all[index - 1] : undefined
  const older = index < all.length - 1 ? all[index + 1] : undefined

  return (
    <div className="container-page py-16 md:py-20">
      <div className="grid gap-12 lg:grid-cols-[1fr_16rem]">
        <article>
          <Link href="/blog" className="link-quiet inline-flex items-center gap-2 text-sm">
            <ArrowLeft className="h-4 w-4" aria-hidden />
            All articles
          </Link>
          <h1 className="text-h2 mt-6 max-w-3xl">{post.title}</h1>
          <p className="mt-3 text-sm text-muted">
            <time dateTime={post.date}>{formatDate(post.date)}</time> &middot; {post.readingTime}
          </p>

          <div className="prose-blog mt-10">
            <MDXRemote
              source={post.content}
              components={components}
              options={{ mdxOptions: { remarkPlugins: [remarkGfm], rehypePlugins: [rehypeSlug, rehypeHighlight] } }}
            />
          </div>

          <nav aria-label="More articles" className="mt-16 grid gap-4 border-t border-line pt-8 sm:grid-cols-2">
            {older && (
              <Link href={`/blog/${older.slug}`} className="rounded-lg border border-line p-4 hover:border-accent">
                <span className="block text-sm text-muted">Older</span>
                <span className="font-medium">{older.title}</span>
              </Link>
            )}
            {newer && (
              <Link
                href={`/blog/${newer.slug}`}
                className="rounded-lg border border-line p-4 text-right hover:border-accent sm:col-start-2"
              >
                <span className="block text-sm text-muted">Newer</span>
                <span className="font-medium">{newer.title}</span>
              </Link>
            )}
          </nav>
        </article>

        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <TableOfContents content={post.content} />
          </div>
        </aside>
      </div>
    </div>
  )
}
