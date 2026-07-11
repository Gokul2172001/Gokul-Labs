'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { Briefcase, ArrowRight, ChevronDown, MapPin, Calendar } from 'lucide-react'
import type { Experience } from '@/types'
import { cn } from '@/lib/utils'

interface Props { experience: Experience[]; preview?: boolean }

export function ExperienceSection({ experience, preview }: Props) {
  const [expanded, setExpanded] = useState<string | null>(experience[0]?.id ?? null)
  const items = preview ? experience.slice(0, 2) : experience

  return (
    <section className="py-24" aria-labelledby="experience-heading">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <div className="mb-4 flex justify-center">
            <span className="flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-brand-500/30 text-brand-400 text-sm font-medium">
              <Briefcase className="h-4 w-4" aria-hidden />
              Career
            </span>
          </div>
          <h2 id="experience-heading" className="heading-xl text-[var(--text-primary)] mb-4">
            Work Experience
          </h2>
        </motion.div>

        <div className="max-w-3xl mx-auto relative">
          {/* Timeline line */}
          <div className="timeline-line" aria-hidden />

          <div className="space-y-6 pl-12">
            {items.map((exp, i) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                {/* Timeline dot */}
                <div className="timeline-dot absolute -left-[0.1875rem] mt-6" aria-hidden />

                <div
                  className={cn(
                    'glass border rounded-2xl overflow-hidden transition-all duration-300',
                    expanded === exp.id
                      ? 'border-brand-500/30 shadow-glow-sm'
                      : 'border-[var(--border-default)] hover:border-[var(--border-strong)]',
                  )}
                >
                  {/* Header */}
                  <button
                    onClick={() => setExpanded(expanded === exp.id ? null : exp.id)}
                    className="w-full p-6 text-left flex items-start justify-between gap-4"
                    aria-expanded={expanded === exp.id}
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2 flex-wrap">
                        <h3 className="heading-sm text-[var(--text-primary)]">{exp.role}</h3>
                        {exp.current && (
                          <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-500/15 text-green-400 border border-green-500/25">
                            Current
                          </span>
                        )}
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-brand-600/15 text-brand-400 border border-brand-500/25">
                          {exp.type}
                        </span>
                      </div>
                      <div className="text-brand-400 font-semibold mb-2">{exp.company}</div>
                      <div className="flex items-center gap-4 text-sm text-[var(--text-muted)]">
                        <span className="flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5" aria-hidden />
                          {exp.startDate} – {exp.endDate}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5" aria-hidden />
                          {exp.location}
                        </span>
                      </div>
                    </div>
                    <ChevronDown
                      className={cn('h-5 w-5 text-[var(--text-muted)] shrink-0 mt-1 transition-transform duration-300', expanded === exp.id && 'rotate-180')}
                      aria-hidden
                    />
                  </button>

                  {/* Body */}
                  <AnimatePresence initial={false}>
                    {expanded === exp.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 border-t border-[var(--border-subtle)] pt-4">
                          <p className="text-[var(--text-secondary)] mb-4">{exp.description}</p>

                          <div className="grid md:grid-cols-2 gap-6">
                            <div>
                              <h4 className="text-sm font-semibold text-[var(--text-primary)] mb-3">Key Responsibilities</h4>
                              <ul className="space-y-2">
                                {exp.responsibilities.map((r, j) => (
                                  <li key={j} className="flex gap-2.5 text-sm text-[var(--text-secondary)]">
                                    <span className="text-brand-400 mt-0.5 shrink-0">▸</span>
                                    {r}
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div>
                              <h4 className="text-sm font-semibold text-[var(--text-primary)] mb-3">Achievements</h4>
                              <ul className="space-y-2">
                                {exp.achievements.map((a, j) => (
                                  <li key={j} className="flex gap-2.5 text-sm text-[var(--text-secondary)]">
                                    <span className="text-green-400 mt-0.5 shrink-0">✓</span>
                                    {a}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          <div className="mt-4 flex flex-wrap gap-2">
                            {exp.technologies.map((t) => (
                              <span key={t} className="px-2.5 py-1 rounded-lg text-xs font-mono bg-brand-600/10 border border-brand-500/20 text-brand-400">
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {preview && (
          <div className="text-center mt-12">
            <Link
              href="/experience"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass border border-[var(--border-strong)] text-[var(--text-primary)] hover:bg-white/5 font-medium transition-all hover:scale-105"
            >
              Full Timeline <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}
