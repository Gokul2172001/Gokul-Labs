import type { Metadata } from 'next'
import Link from 'next/link'
import { Github, ExternalLink, Layers } from 'lucide-react'
import { getAllProjects } from '@/lib/content'
import { cn } from '@/lib/utils'
import type { Project } from '@/types'

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Automation frameworks, QA tooling, and engineering projects by Gokul E.',
}

const STATUS_STYLES: Record<Project['status'], string> = {
  'completed':   'bg-green-500/15 text-green-400 border-green-500/25',
  'in-progress': 'bg-yellow-500/15 text-yellow-400 border-yellow-500/25',
  'planned':     'bg-blue-500/15  text-blue-400  border-blue-500/25',
}

export default async function ProjectsPage() {
  const projects = await getAllProjects()

  return (
    <div className="pt-28 pb-24">
      <div className="section-container">
        <div className="mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-brand-500/30 text-brand-400 text-sm font-medium mb-6">
            <Layers className="h-4 w-4" aria-hidden />Portfolio
          </span>
          <h1 className="heading-display text-[var(--text-primary)] mb-4">Projects</h1>
          <p className="text-[var(--text-secondary)] text-lg max-w-xl">
            Automation frameworks, QA tooling, and engineering projects — built with production quality in mind.
          </p>
        </div>

        {projects.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-[var(--text-muted)] mb-4">Projects coming soon.</p>
            <p className="text-sm text-[var(--text-muted)]">Add your projects to <code className="text-brand-400">content/projects/projects.json</code></p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <article
                key={project.slug}
                className="group glass border border-[var(--border-default)] rounded-2xl overflow-hidden hover:border-brand-500/30 hover:shadow-glow-sm transition-all duration-300"
              >
                <div className="relative h-48 bg-gradient-to-br from-brand-600/20 via-purple-600/10 to-brand-accent/10 overflow-hidden">
                  <div className="absolute inset-0 bg-grid opacity-30" aria-hidden />
                  <div className="absolute inset-0 flex items-center justify-center text-6xl opacity-40 group-hover:opacity-60 transition-opacity">🚀</div>
                  <div className="absolute top-3 right-3">
                    <span className={cn('px-2.5 py-1 rounded-full text-xs font-medium border capitalize', STATUS_STYLES[project.status])}>
                      {project.status.replace('-', ' ')}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {project.categories.slice(0, 2).map((c) => (
                      <span key={c} className="px-2 py-0.5 rounded-md text-xs bg-brand-600/10 text-brand-400 border border-brand-500/20">{c}</span>
                    ))}
                  </div>
                  <h2 className="heading-sm text-[var(--text-primary)] mb-2 group-hover:text-brand-400 transition-colors">
                    <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                  </h2>
                  <p className="text-sm text-[var(--text-secondary)] line-clamp-2 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.techStack.slice(0, 4).map((t) => (
                      <span key={t.name} className="px-2 py-0.5 rounded text-xs font-mono text-[var(--text-muted)] bg-white/5 border border-[var(--border-subtle)]">{t.name}</span>
                    ))}
                  </div>
                  <div className="flex items-center gap-3 pt-4 border-t border-[var(--border-subtle)]">
                    <Link href={`/projects/${project.slug}`} className="flex-1 text-center py-2 rounded-lg text-sm font-medium bg-brand-600/15 text-brand-400 border border-brand-500/25 hover:bg-brand-600/25 transition-colors">
                      View Details
                    </Link>
                    {project.githubUrl && (
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub"
                        className="p-2 rounded-lg glass border border-[var(--border-default)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">
                        <Github className="h-4 w-4" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label="Live demo"
                        className="p-2 rounded-lg glass border border-[var(--border-default)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
