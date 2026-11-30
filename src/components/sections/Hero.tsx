'use client'
import { motion } from 'framer-motion'
import { Download, Github, Linkedin, Mail } from 'lucide-react'
import type { Profile } from '@/types'
import { siteConfig } from '@/lib/config'
import { cn } from '@/lib/utils'

const PROFILE_LINKS = [
  { label: 'GitHub profile', href: siteConfig.author.github, icon: Github, external: true },
  { label: 'LinkedIn profile', href: siteConfig.author.linkedin, icon: Linkedin, external: true },
  { label: 'Send an email', href: `mailto:${siteConfig.author.email}`, icon: Mail, external: false },
]

export function Hero({ profile }: { profile: Profile }) {
  return (
    <section aria-labelledby="hero-title" className="py-16 md:py-24">
      <div className="container-page grid gap-14 lg:grid-cols-12 lg:items-end">
        {/* The one page-load moment: the introduction, then the facts. */}
        <motion.div
          className="lg:col-span-7"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <h1 id="hero-title" className="text-display">
            Gokul E
          </h1>
          <p className="mt-5 text-xl font-medium md:text-2xl">{profile.role}</p>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{profile.summary}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href={siteConfig.resumePath} download={siteConfig.resumeFileName} className="btn btn-primary">
              <Download className="h-4 w-4" aria-hidden />
              Download resume
            </a>
            <a href="#projects" className="btn btn-secondary">
              View projects
            </a>
            <a href="#contact" className="link-quiet px-2 py-3">
              Contact me
            </a>
          </div>

          <ul className="mt-8 flex items-center gap-2" aria-label="Profiles">
            {PROFILE_LINKS.map(({ label, href, icon: Icon, external }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="flex h-10 w-10 items-center justify-center rounded-md border border-line bg-surface text-muted transition-colors hover:border-accent hover:text-fg"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.aside
          aria-label="At a glance"
          className="lg:col-span-5"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut', delay: 0.15 }}
        >
          <dl className="rounded-lg border border-line bg-surface shadow-soft">
            {profile.facts.map((fact, i) => (
              <div
                key={fact.label}
                className={cn('grid gap-1 px-5 py-4 sm:grid-cols-[6.5rem_1fr] sm:gap-4', i > 0 && 'border-t border-line')}
              >
                <dt className="text-sm text-muted">{fact.label}</dt>
                <dd className="text-sm font-medium">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </motion.aside>
      </div>
    </section>
  )
}
