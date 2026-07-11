import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Github, ExternalLink, CheckCircle2, Lightbulb, AlertCircle, Folder } from 'lucide-react'
import { getAllProjects, getProjectBySlug } from '@/lib/content'
import { formatDate } from '@/lib/utils'

interface Props { params: { slug: string } }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProjectBySlug(params.slug)
  if (!project) return { title: 'Project Not Found' }
  return { title: project.title, description: project.description }
}

export function generateStaticParams() {
  return getAllProjects().map((p) => ({ slug: p.slug }))
}

export default function ProjectDetailPage({ params }: Props) {
  const project = getProjectBySlug(params.slug)
  if (!project) notFound()

  const allProjects = getAllProjects()
  const related = allProjects
    .filter((p) => p.slug !== project.slug && project.relatedProjects.includes(p.slug))
    .slice(0, 3)

  return (
    <div className="pt-28 pb-24">
      <div className="section-container max-w-4xl mx-auto">
        {/* Back */}
        <Link href="/projects" className="inline-flex items-center gap-2 text-sm text-[var(--text-muted)] hover:text-brand-400 transition-colors mb-8">
          <ArrowLeft className="h-4 w-4" aria-hidden />Back to Projects
        </Link>

        {/* Hero */}
        <div className="relative h-64 md:h-80 rounded-2xl overflow-hidden bg-gradient-to-br from-brand-600/20 via-purple-600/10 to-brand-accent/10 mb-10 flex items-center justify-center">
          <div className="absolute inset-0 bg-grid opacity-30" aria-hidden />
          <span className="text-8xl opacity-50">🚀</span>
          <div className="absolute top-4 right-4 flex gap-3">
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-lg glass border border-[var(--border-default)] text-sm font-medium text-[var(--text-primary)] hover:border-brand-500/40 transition-all">
                <Github className="h-4 w-4" aria-hidden />GitHub
              </a>
            )}
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-brand-600 hover:bg-brand-500 text-white text-sm font-medium transition-all">
                <ExternalLink className="h-4 w-4" aria-hidden />Live Demo
              </a>
            )}
          </div>
        </div>

        {/* Meta */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.categories.map((c) => (
            <span key={c} className="px-3 py-1 rounded-full text-xs font-medium bg-brand-600/10 text-brand-400 border border-brand-500/20">{c}</span>
          ))}
          <span className={`px-3 py-1 rounded-full text-xs font-medium border capitalize ${
            project.status === 'completed'   ? 'bg-green-500/15 text-green-400 border-green-500/25' :
            project.status === 'in-progress' ? 'bg-yellow-500/15 text-yellow-400 border-yellow-500/25' :
                                               'bg-blue-500/15 text-blue-400 border-blue-500/25'
          }`}>{project.status.replace('-', ' ')}</span>
        </div>

        <h1 className="heading-xl text-[var(--text-primary)] mb-4">{project.title}</h1>
        <p className="text-lg text-[var(--text-secondary)] leading-relaxed mb-8">{project.longDescription || project.description}</p>

        {/* Tech Stack */}
        <div className="mb-10">
          <h2 className="heading-sm text-[var(--text-primary)] mb-4">Tech Stack</h2>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((t) => (
              <span key={t.name} className="px-3 py-1.5 rounded-lg text-sm font-mono bg-brand-600/10 text-brand-400 border border-brand-500/20">{t.name}</span>
            ))}
          </div>
        </div>

        {/* Features */}
        {project.features.length > 0 && (
          <div className="glass border border-[var(--border-default)] rounded-2xl p-6 mb-8">
            <h2 className="heading-sm text-[var(--text-primary)] mb-4 flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-green-400" aria-hidden />Features
            </h2>
            <ul className="space-y-2">
              {project.features.map((f, i) => (
                <li key={i} className="flex gap-2.5 text-sm text-[var(--text-secondary)]">
                  <span className="text-green-400 mt-0.5 shrink-0">✓</span>{f}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Challenges */}
          {project.challenges.length > 0 && (
            <div className="glass border border-[var(--border-default)] rounded-2xl p-6">
              <h2 className="heading-sm text-[var(--text-primary)] mb-4 flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-yellow-400" aria-hidden />Challenges
              </h2>
              <ul className="space-y-2">
                {project.challenges.map((c, i) => (
                  <li key={i} className="flex gap-2.5 text-sm text-[var(--text-secondary)]">
                    <span className="text-yellow-400 mt-0.5 shrink-0">▸</span>{c}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Learnings */}
          {project.learnings.length > 0 && (
            <div className="glass border border-[var(--border-default)] rounded-2xl p-6">
              <h2 className="heading-sm text-[var(--text-primary)] mb-4 flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-brand-400" aria-hidden />Learnings
              </h2>
              <ul className="space-y-2">
                {project.learnings.map((l, i) => (
                  <li key={i} className="flex gap-2.5 text-sm text-[var(--text-secondary)]">
                    <span className="text-brand-400 mt-0.5 shrink-0">→</span>{l}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Folder structure */}
        {project.folderStructure && (
          <div className="mb-8">
            <h2 className="heading-sm text-[var(--text-primary)] mb-4 flex items-center gap-2">
              <Folder className="h-5 w-5 text-brand-400" aria-hidden />Folder Structure
            </h2>
            <pre className="glass border border-[var(--border-subtle)] rounded-xl p-5 text-sm font-mono text-[var(--text-secondary)] overflow-auto">
              {project.folderStructure}
            </pre>
          </div>
        )}

        {/* Related Projects */}
        {related.length > 0 && (
          <div>
            <h2 className="heading-sm text-[var(--text-primary)] mb-4">Related Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {related.map((rp) => (
                <Link key={rp.slug} href={`/projects/${rp.slug}`}
                  className="glass border border-[var(--border-default)] rounded-xl p-4 hover:border-brand-500/30 transition-all group">
                  <h3 className="text-sm font-semibold text-[var(--text-primary)] group-hover:text-brand-400 transition-colors mb-1">{rp.title}</h3>
                  <p className="text-xs text-[var(--text-muted)] line-clamp-2">{rp.description}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
