'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Github, ExternalLink, ArrowRight, Layers } from 'lucide-react'
import type { Project } from '@/types'
import { cn } from '@/lib/utils'

interface Props { projects: Project[] }

const STATUS_STYLES: Record<Project['status'], string> = {
  'completed':   'bg-green-500/15 text-green-400 border-green-500/25',
  'in-progress': 'bg-yellow-500/15 text-yellow-400 border-yellow-500/25',
  'planned':     'bg-blue-500/15  text-blue-400  border-blue-500/25',
}

export function FeaturedProjects({ projects }: Props) {
  if (!projects.length) return null

  return (
    <section className="py-24" aria-labelledby="projects-heading">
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
              <span className="flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-brand-500/30 text-brand-400 text-sm font-medium">
                <Layers className="h-4 w-4" aria-hidden />
                Featured Work
              </span>
            </div>
            <h2 id="projects-heading" className="heading-xl text-[var(--text-primary)]">
              Projects That Ship Quality
            </h2>
          </div>
          <Link
            href="/projects"
            className="flex items-center gap-2 text-sm font-medium text-brand-400 hover:text-brand-300 transition-colors"
          >
            View all projects <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.article
              key={project.slug}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group glass border border-[var(--border-default)] rounded-2xl overflow-hidden hover:border-brand-500/30 hover:shadow-glow-sm transition-all duration-300"
            >
              {/* Hero image */}
              <div className="relative h-48 bg-gradient-to-br from-brand-600/20 via-purple-600/10 to-brand-accent/10 overflow-hidden">
                <div className="absolute inset-0 bg-grid opacity-30" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-6xl opacity-40 group-hover:opacity-60 group-hover:scale-110 transition-all duration-500">
                    {project.heroImage.startsWith('http') ? '🚀' : project.heroImage}
                  </span>
                </div>
                {/* Status badge */}
                <div className="absolute top-3 right-3">
                  <span className={cn('px-2.5 py-1 rounded-full text-xs font-medium border capitalize', STATUS_STYLES[project.status])}>
                    {project.status.replace('-', ' ')}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {project.categories.slice(0, 2).map((cat) => (
                    <span key={cat} className="px-2 py-0.5 rounded-md text-xs font-medium bg-brand-600/10 text-brand-400 border border-brand-500/20">
                      {cat}
                    </span>
                  ))}
                </div>

                <h3 className="heading-sm text-[var(--text-primary)] mb-2 group-hover:text-brand-400 transition-colors">
                  <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.techStack.slice(0, 4).map((tech) => (
                    <span key={tech.name} className="px-2 py-0.5 rounded text-xs font-mono text-[var(--text-muted)] bg-white/5 border border-[var(--border-subtle)]">
                      {tech.name}
                    </span>
                  ))}
                  {project.techStack.length > 4 && (
                    <span className="px-2 py-0.5 rounded text-xs font-mono text-[var(--text-muted)] bg-white/5 border border-[var(--border-subtle)]">
                      +{project.techStack.length - 4}
                    </span>
                  )}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3 pt-4 border-t border-[var(--border-subtle)]">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="flex-1 text-center py-2 rounded-lg text-sm font-medium bg-brand-600/15 text-brand-400 border border-brand-500/25 hover:bg-brand-600/25 transition-colors"
                  >
                    Case Study
                  </Link>
                  {project.githubUrl && (
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub repository"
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
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
