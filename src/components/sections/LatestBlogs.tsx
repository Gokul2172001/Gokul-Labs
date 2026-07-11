'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, BookOpen, Clock, Tag } from 'lucide-react'
import type { BlogPost } from '@/types'
import { formatDate } from '@/lib/utils'

interface Props { posts: BlogPost[] }

export function LatestBlogs({ posts }: Props) {
  if (!posts.length) return null

  return (
    <section className="py-24 bg-gradient-to-b from-transparent via-purple-600/3 to-transparent" aria-labelledby="blog-heading">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 flex items-end justify-between flex-wrap gap-4"
        >
          <div>
            <div className="mb-4 flex">
              <span className="flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-purple-500/30 text-purple-400 text-sm font-medium">
                <BookOpen className="h-4 w-4" aria-hidden />
                Writing
              </span>
            </div>
            <h2 id="blog-heading" className="heading-xl text-[var(--text-primary)]">
              Latest Articles
            </h2>
          </div>
          <Link href="/blog" className="flex items-center gap-2 text-sm font-medium text-brand-400 hover:text-brand-300 transition-colors">
            All articles <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.map((post, i) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group glass border border-[var(--border-default)] rounded-2xl p-6 hover:border-purple-500/30 hover:shadow-glow-sm transition-all duration-300 flex flex-col"
            >
              {/* Category */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {post.categories.slice(0, 2).map((cat) => (
                  <span key={cat} className="px-2 py-0.5 rounded-md text-xs font-medium bg-purple-600/10 text-purple-400 border border-purple-500/20">
                    {cat}
                  </span>
                ))}
              </div>

              <h3 className="heading-sm text-[var(--text-primary)] mb-3 group-hover:text-brand-400 transition-colors line-clamp-2 flex-1">
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h3>

              <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4 line-clamp-3">
                {post.excerpt}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1 mb-4">
                {post.tags.slice(0, 3).map((tag) => (
                  <span key={tag} className="flex items-center gap-1 text-[10px] font-mono text-[var(--text-muted)] px-1.5 py-0.5 rounded bg-white/5">
                    <Tag className="h-2.5 w-2.5" aria-hidden />#{tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-[var(--border-subtle)] text-xs text-[var(--text-muted)]">
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                <span className="flex items-center gap-1">
                  <Clock className="h-3 w-3" aria-hidden />
                  {post.readingTime}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
