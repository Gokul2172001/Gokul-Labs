'use client'
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import type { Project, ProjectKind } from '@/types'
import { Section } from '@/components/ui/Section'
import { Chips } from '@/components/ui/Chips'
import { BulletList } from '@/components/ui/BulletList'
import { cn } from '@/lib/utils'

const KIND_DOT: Record<ProjectKind, string> = {
  automation: 'bg-accent',
  performance: 'bg-info',
  testing: 'bg-subtle',
}

function Status({ kind, label }: { kind: ProjectKind; label: string }) {
  return (
    <p className="mt-3 flex items-start gap-2 text-sm">
      <span aria-hidden className={cn('mt-[0.45rem] h-2 w-2 shrink-0 rounded-full', KIND_DOT[kind])} />
      <span>{label}</span>
    </p>
  )
}

function FeaturedRow({ project }: { project: Project }) {
  const [open, setOpen] = useState(Boolean(project.defaultOpen))
  const panelId = `${project.slug}-details`

  return (
    <article className="grid gap-6 border-t border-line py-8 md:grid-cols-12 md:gap-10">
      <header className="md:col-span-4">
        <h3 className="text-xl font-semibold">{project.title}</h3>
        <p className="mt-1 text-muted">{project.domain}</p>
        <p className="text-sm text-muted">{project.company}</p>
        <Status kind={project.kind} label={project.status} />
      </header>

      <div className="md:col-span-8">
        <p className="leading-relaxed text-muted">{project.summary}</p>
        <Chips items={project.technologies} className="mt-4" />

        {project.highlights.length > 0 && (
          <>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls={panelId}
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent-ink underline-offset-4 hover:underline"
            >
              {open ? 'Hide details' : 'Show details'}
              <ChevronDown className={cn('h-4 w-4 transition-transform', open && 'rotate-180')} aria-hidden />
            </button>
            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  id={panelId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden"
                >
                  <div className="pt-4">
                    <BulletList items={project.highlights} />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </>
        )}
      </div>
    </article>
  )
}

function CompactRow({ project }: { project: Project }) {
  return (
    <article className="grid gap-2 border-t border-line py-5 md:grid-cols-12 md:gap-10">
      <header className="md:col-span-4">
        <h4 className="font-semibold">{project.title}</h4>
        <p className="text-sm text-muted">{project.domain}</p>
        <Status kind={project.kind} label={project.status} />
      </header>
      <p className="leading-relaxed text-muted md:col-span-8">{project.summary}</p>
    </article>
  )
}

export function ProjectsSection({ projects }: { projects: Project[] }) {
  const featured = projects.filter((p) => p.featured)
  const more = projects.filter((p) => !p.featured)

  return (
    <Section
      id="projects"
      title="Projects"
      description="Work from my two professional roles. Each entry states what was actually automated or tested."
    >
      <div className="border-b border-line">
        {featured.map((project) => (
          <FeaturedRow key={project.slug} project={project} />
        ))}
      </div>

      {more.length > 0 && (
        <div className="mt-14">
          <h3 className="mb-4 text-lg font-semibold">More project work</h3>
          <div className="border-b border-line">
            {more.map((project) => (
              <CompactRow key={project.slug} project={project} />
            ))}
          </div>
        </div>
      )}
    </Section>
  )
}
