'use client'
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import type { Experience } from '@/types'
import { Section } from '@/components/ui/Section'
import { Chips } from '@/components/ui/Chips'
import { BulletList } from '@/components/ui/BulletList'
import { cn } from '@/lib/utils'

export function ExperienceSection({ experience }: { experience: Experience[] }) {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({})
  const toggle = (id: string) => setExpanded((prev) => ({ ...prev, [id]: !prev[id] }))

  return (
    <Section
      id="experience"
      title="Professional experience"
      description="Two roles in test automation, newest first."
    >
      <ol className="relative ml-1.5 border-l border-line">
        {experience.map((job) => {
          const isOpen = Boolean(expanded[job.id])
          const panelId = `${job.id}-details`
          return (
            <li key={job.id} className="relative pb-14 pl-8 last:pb-0 md:pl-12">
              <span
                aria-hidden
                className={cn(
                  'absolute -left-[6px] top-2 h-[11px] w-[11px] rounded-full border-2 border-bg',
                  job.current ? 'bg-accent' : 'bg-subtle',
                )}
              />
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className="text-xl font-semibold">{job.role}</h3>
                <p className="text-sm text-muted">
                  {job.startDate} to {job.endDate}
                </p>
              </div>
              <p className="mt-1 font-medium text-accent-ink">{job.company}</p>
              <p className="mt-1 text-sm text-muted">{job.context}</p>

              <p className="mt-5 max-w-2xl leading-relaxed">{job.summary}</p>
              <div className="mt-5 max-w-3xl">
                <BulletList items={job.highlights} />
              </div>

              {job.details.length > 0 && (
                <>
                  <button
                    type="button"
                    onClick={() => toggle(job.id)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent-ink underline-offset-4 hover:underline"
                  >
                    {isOpen ? 'Show less' : `Show ${job.details.length} more`}
                    <ChevronDown className={cn('h-4 w-4 transition-transform', isOpen && 'rotate-180')} aria-hidden />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="max-w-3xl overflow-hidden"
                      >
                        <div className="pt-4">
                          <BulletList items={job.details} />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </>
              )}

              <Chips items={job.technologies} className="mt-6" />
            </li>
          )
        })}
      </ol>
    </Section>
  )
}
