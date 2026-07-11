'use client'
import Link from 'next/link'
import { Github, Linkedin, Mail, BookOpen, Terminal, Heart } from 'lucide-react'
import { siteConfig, navItems } from '@/lib/config'

const SOCIAL = [
  { href: siteConfig.author.github,               icon: Github,   label: 'GitHub'  },
  { href: siteConfig.author.linkedin,              icon: Linkedin, label: 'LinkedIn'},
  { href: `mailto:${siteConfig.author.email}`,     icon: Mail,     label: 'Email'   },
  { href: siteConfig.author.medium,                icon: BookOpen, label: 'Medium'  },
]

const COLS = [
  { heading: 'Platform', links: navItems.slice(0, 6)  },
  { heading: 'More',     links: navItems.slice(6, 12) },
]

export function Footer() {
  return (
    <footer className="relative border-t border-[var(--border-subtle)] mt-24" role="contentinfo">
      <div className="section-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-4 group w-fit">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600/20 border border-brand-500/30">
                <Terminal className="h-5 w-5 text-brand-400" />
              </div>
              <span className="font-mono font-bold text-lg text-gradient">gokul.dev</span>
            </Link>
            <p className="text-[var(--text-secondary)] text-sm leading-relaxed max-w-xs mb-6">
              SDET crafting reliable, scalable test automation frameworks. Passionate about quality engineering, AI testing, and developer experience.
            </p>
            <div className="flex items-center gap-3">
              {SOCIAL.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg glass border border-[var(--border-default)] text-[var(--text-secondary)] hover:text-brand-400 hover:border-brand-500/40 transition-all duration-200 hover:scale-110"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Nav cols */}
          {COLS.map((col) => (
            <div key={col.heading}>
              <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-4 uppercase tracking-wider">
                {col.heading}
              </h3>
              <ul className="space-y-2.5">
                {col.links.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-[var(--text-secondary)] hover:text-brand-400 transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-[var(--border-subtle)] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-[var(--text-muted)]">
            © {new Date().getFullYear()} Gokul E. All rights reserved.
          </p>
          <p className="text-sm text-[var(--text-muted)] flex items-center gap-1.5">
            Built with <Heart className="h-3.5 w-3.5 text-red-400 fill-red-400" aria-hidden /> using Next.js, TypeScript & Framer Motion
          </p>
        </div>
      </div>
    </footer>
  )
}
