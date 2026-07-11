'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Code2, ArrowRight, Trophy, Flame, Target } from 'lucide-react'
import type { LeetCodeStats } from '@/types'

interface Props { stats: LeetCodeStats }

export function LeetCodePreview({ stats }: Props) {
  const levels = [
    { label: 'Easy',   solved: stats.easySolved,   total: stats.easyTotal,   color: 'text-green-400',  bar: 'bg-green-500',  track: 'bg-green-500/15' },
    { label: 'Medium', solved: stats.mediumSolved,  total: stats.mediumTotal, color: 'text-yellow-400', bar: 'bg-yellow-500', track: 'bg-yellow-500/15' },
    { label: 'Hard',   solved: stats.hardSolved,    total: stats.hardTotal,   color: 'text-red-400',    bar: 'bg-red-500',    track: 'bg-red-500/15' },
  ]

  return (
    <section className="py-24" aria-labelledby="leetcode-heading">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <div className="mb-4 flex justify-center">
            <span className="flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-yellow-500/30 text-yellow-400 text-sm font-medium">
              <Code2 className="h-4 w-4" aria-hidden />
              LeetCode Progress
            </span>
          </div>
          <h2 id="leetcode-heading" className="heading-xl text-[var(--text-primary)] mb-4">
            Consistent Problem Solving
          </h2>
          <p className="text-[var(--text-secondary)] max-w-lg mx-auto">
            Sharpening algorithmic thinking and data structures — because great SDETs understand how code works at its core.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          {/* Main stat card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-strong border border-[var(--border-default)] rounded-3xl p-8 mb-6"
          >
            <div className="grid grid-cols-3 gap-6 mb-8 text-center">
              {[
                { icon: Trophy, value: stats.totalSolved, label: 'Total Solved',     color: 'text-brand-400' },
                { icon: Flame,  value: `${stats.acceptanceRate}%`, label: 'Acceptance Rate', color: 'text-green-400' },
                { icon: Target, value: `#${stats.ranking?.toLocaleString() || 'N/A'}`, label: 'Global Rank', color: 'text-yellow-400' },
              ].map(({ icon: Icon, value, label, color }) => (
                <div key={label}>
                  <Icon className={`h-6 w-6 mx-auto mb-2 ${color}`} aria-hidden />
                  <div className={`text-3xl font-bold mb-1 ${color}`}>{value}</div>
                  <div className="text-xs text-[var(--text-muted)]">{label}</div>
                </div>
              ))}
            </div>

            {/* Progress bars */}
            <div className="space-y-5">
              {levels.map(({ label, solved, total, color, bar, track }) => (
                <div key={label}>
                  <div className="flex justify-between mb-2">
                    <span className={`text-sm font-semibold ${color}`}>{label}</span>
                    <span className="text-sm text-[var(--text-muted)] font-mono">
                      {solved} / {total}
                    </span>
                  </div>
                  <div className={`h-2.5 rounded-full ${track}`}>
                    <motion.div
                      className={`h-full rounded-full ${bar}`}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${Math.min((solved / total) * 100, 100)}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="text-center">
            <Link
              href="/leetcode"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass border border-[var(--border-strong)] text-[var(--text-primary)] hover:bg-white/5 font-medium transition-all hover:scale-105"
            >
              View All Stats <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
