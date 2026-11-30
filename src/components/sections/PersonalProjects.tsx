import { ExternalLink, Github } from 'lucide-react'
import type { PersonalProject } from '@/types'
import { Section } from '@/components/ui/Section'
import { Chips } from '@/components/ui/Chips'
import { siteConfig } from '@/lib/config'

export type PersonalProjectWithUrl = PersonalProject & { url?: string }

export function PersonalProjects({ projects }: { projects: PersonalProjectWithUrl[] }) {
  return (
    <Section
      id="personal"
      title="Personal projects"
      description="Built outside work to practise and learn. Java, Selenium WebDriver, TestNG and REST Assured appear here and in my Udemy coursework, not in my professional roles."
    >
      <ul className="grid gap-5 md:grid-cols-3">
        {projects.map((project) => (
          <li key={project.id} className="flex flex-col rounded-lg border border-line bg-surface p-6 shadow-soft">
            <Github className="h-5 w-5 text-muted" aria-hidden />
            <h3 className="mt-4 break-words font-semibold">{project.name}</h3>
            <p className="mt-2 leading-relaxed text-muted">{project.description}</p>
            <Chips items={project.technologies} className="mt-4" />
            <div className="mt-auto pt-6">
              {project.url ? (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-ink underline-offset-4 hover:underline"
                >
                  Open on GitHub
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                </a>
              ) : (
                <p className="text-sm text-muted">{project.note}</p>
              )}
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-muted">
        More practice repositories are on{' '}
        <a
          href={`${siteConfig.author.github}?tab=repositories`}
          target="_blank"
          rel="noopener noreferrer"
          className="link-quiet"
        >
          my GitHub profile
        </a>
        .
      </p>
    </Section>
  )
}
