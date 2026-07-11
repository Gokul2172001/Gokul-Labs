'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Github, Star, GitFork, ArrowRight, Users, BookMarked } from 'lucide-react'
import type { GitHubStats } from '@/types'

interface Props { stats: GitHubStats }

export function GitHubPreview({ stats }: Props) {
  return (
    <section className="py-24" aria-labelledby="github-heading">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <div className="mb-4 flex justify-center">
            <span className="flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-[var(--border-default)] text-[var(--text-secondary)] text-sm font-medium">
              <Github className="h-4 w-4" aria-hidden />
              Open Source
            </span>
          </div>
          <h2 id="github-heading" className="heading-xl text-[var(--text-primary)] mb-4">
            GitHub Activity
          </h2>
          <p className="text-[var(--text-secondary)] max-w-lg mx-auto">
            Active contributor with 20+ repositories — mostly automation tooling, frameworks, and open source QA utilities.
          </p>
        </motion.div>

        {/* Summary stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10 max-w-2xl mx-auto"
        >
          {[
            { icon: BookMarked, value: stats.publicRepos, label: 'Repositories' },
            { icon: Users,      value: stats.followers,   label: 'Followers'    },
            { icon: Star,       value: stats.totalStars,  label: 'Stars Earned' },
            { icon: GitFork,    value: '20+',             label: 'Active Repos' },
          ].map(({ icon: Icon, value, label }) => (
            <div key={label} className="glass border border-[var(--border-default)] rounded-2xl p-5 text-center hover:border-brand-500/30 transition-all">
              <Icon className="h-5 w-5 mx-auto mb-2 text-brand-400" aria-hidden />
              <div className="text-2xl font-bold text-[var(--text-primary)] mb-1">{value}</div>
              <div className="text-xs text-[var(--text-muted)]">{label}</div>
            </div>
          ))}
        </motion.div>

        {/* Language breakdown */}
        {stats.topLanguages.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="max-w-2xl mx-auto glass border border-[var(--border-default)] rounded-2xl p-6 mb-10"
          >
            <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-5">Top Languages</h3>
            <div className="space-y-3">
              {stats.topLanguages.map((lang) => (
                <div key={lang.name}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-[var(--text-secondary)] font-medium">{lang.name}</span>
                    <span className="text-[var(--text-muted)] font-mono">{lang.percentage}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/5">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ backgroundColor: lang.color }}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${lang.percentage}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: 'easeOut' }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Pinned repos */}
        {stats.pinnedRepos.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
            {stats.pinnedRepos.slice(0, 6).map((repo, i) => (
              <motion.a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className="glass border border-[var(--border-default)] rounded-xl p-4 hover:border-brand-500/30 hover:bg-brand-600/5 transition-all duration-200 group"
              >
                <div className="flex items-start justify-between mb-2">
                  <h4 className="text-sm font-semibold text-[var(--text-primary)] group-hover:text-brand-400 transition-colors font-mono truncate mr-2">
                    {repo.name}
                  </h4>
                  <div className="flex items-center gap-2 shrink-0 text-xs text-[var(--text-muted)]">
                    <span className="flex items-center gap-1"><Star className="h-3 w-3" />{repo.stars}</span>
                    <span className="flex items-center gap-1"><GitFork className="h-3 w-3" />{repo.forks}</span>
                  </div>
                </div>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed line-clamp-2 mb-3">
                  {repo.description || 'No description provided.'}
                </p>
                {repo.language && (
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-[var(--text-muted)]">
                    {repo.language}
                  </span>
                )}
              </motion.a>
            ))}
          </div>
        )}

        <div className="text-center">
          <Link
            href="/github"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass border border-[var(--border-strong)] text-[var(--text-primary)] hover:bg-white/5 font-medium transition-all hover:scale-105"
          >
            <Github className="h-4 w-4" aria-hidden />
            View Full GitHub Profile <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
