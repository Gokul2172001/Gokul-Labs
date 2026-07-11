'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Zap } from 'lucide-react'
import type { Skill, SkillCategory } from '@/types'
import { cn } from '@/lib/utils'

interface Props { skills: Skill[] }

const CATEGORIES: { key: SkillCategory | 'all'; label: string }[] = [
  { key: 'all',          label: 'All' },
  { key: 'automation',   label: 'Automation' },
  { key: 'programming',  label: 'Languages' },
  { key: 'api-testing',  label: 'API Testing' },
  { key: 'frameworks',   label: 'Frameworks' },
  { key: 'tools',        label: 'Tools' },
]

export function SkillsPreview({ skills }: Props) {
  const [active, setActive] = useState<SkillCategory | 'all'>('all')

  const filtered = active === 'all'
    ? skills.filter((s) => s.featured).slice(0, 12)
    : skills.filter((s) => s.category === active).slice(0, 12)

  return (
    <section className="py-24 bg-gradient-to-b from-transparent via-brand-600/3 to-transparent" aria-labelledby="skills-heading">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <div className="mb-4 flex justify-center">
            <span className="flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-brand-500/30 text-brand-400 text-sm font-medium">
              <Zap className="h-4 w-4" aria-hidden />
              Tech Stack
            </span>
          </div>
          <h2 id="skills-heading" className="heading-xl text-[var(--text-primary)] mb-4">
            Skills &amp; Expertise
          </h2>
        </motion.div>

        {/* Category filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-10" role="tablist" aria-label="Skill categories">
          {CATEGORIES.map((c) => (
            <button
              key={c.key}
              role="tab"
              aria-selected={active === c.key}
              onClick={() => setActive(c.key)}
              className={cn(
                'px-4 py-2 text-sm font-medium rounded-xl border transition-all duration-200',
                active === c.key
                  ? 'bg-brand-600/20 border-brand-500/40 text-brand-400'
                  : 'glass border-[var(--border-default)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)]',
              )}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Skills grid */}
        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mb-12"
          role="list"
          aria-label="Skills"
        >
          {filtered.map((skill, i) => (
            <motion.div
              key={skill.name}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: i * 0.04 }}
              role="listitem"
              className="glass border border-[var(--border-default)] rounded-2xl p-4 hover:border-brand-500/30 hover:bg-brand-600/5 transition-all duration-200 group"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="text-2xl" role="img" aria-label={skill.name}>{skill.icon}</div>
                <span className="text-sm font-semibold text-[var(--text-primary)] group-hover:text-brand-400 transition-colors">
                  {skill.name}
                </span>
              </div>
              <div className="h-1.5 rounded-full bg-white/5">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-brand-600 to-brand-accent"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.proficiency}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: i * 0.05, ease: 'easeOut' }}
                  aria-label={`${skill.proficiency}% proficiency`}
                />
              </div>
              <div className="mt-1.5 flex justify-between">
                <span className="text-[10px] text-[var(--text-muted)]">{skill.years}yr</span>
                <span className="text-[10px] text-[var(--text-muted)]">{skill.proficiency}%</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="text-center">
          <Link
            href="/skills"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass border border-[var(--border-strong)] text-[var(--text-primary)] hover:bg-white/5 font-medium transition-all hover:scale-105"
          >
            View All Skills <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
