import type { Metadata } from 'next'
import { ContactForm } from '@/components/contact/ContactForm'
import { Github, Linkedin, Mail, BookOpen, MapPin } from 'lucide-react'
import { siteConfig } from '@/lib/config'

export const metadata: Metadata = {
  title: 'Contact',
  description: "Let's connect! Reach out to Gokul E for SDET roles, automation consulting, or collaboration.",
}

const LINKS = [
  { icon: Mail,     label: 'Email',    value: siteConfig.author.email,    href: `mailto:${siteConfig.author.email}` },
  { icon: Linkedin, label: 'LinkedIn', value: 'gokul-e-907192202',         href: siteConfig.author.linkedin },
  { icon: Github,   label: 'GitHub',   value: 'Gokul2172001',              href: siteConfig.author.github },
  { icon: BookOpen, label: 'Medium',   value: '@gokul.elumalai12',         href: siteConfig.author.medium },
  { icon: MapPin,   label: 'Location', value: 'Chennai, India',            href: '#' },
]

export default function ContactPage() {
  return (
    <div className="pt-28 pb-24">
      <div className="section-container">
        <div className="max-w-5xl mx-auto">
          <div className="mb-16 text-center">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-brand-500/30 text-brand-400 text-sm font-medium mb-6">
              Get In Touch
            </span>
            <h1 className="heading-display text-[var(--text-primary)] mb-4">
              Let&apos;s Connect
            </h1>
            <p className="text-[var(--text-secondary)] text-lg max-w-xl mx-auto">
              Open to SDET roles, automation consulting, speaking, and collaborations. Drop a message — I respond within 24 hours.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Links */}
            <div className="lg:col-span-2 space-y-4">
              {LINKS.map(({ icon: Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 glass border border-[var(--border-default)] rounded-xl hover:border-brand-500/30 hover:bg-brand-600/5 transition-all duration-200 group"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-600/15 border border-brand-500/25 shrink-0 group-hover:bg-brand-600/25 transition-colors">
                    <Icon className="h-5 w-5 text-brand-400" aria-hidden />
                  </div>
                  <div>
                    <div className="text-xs text-[var(--text-muted)] mb-0.5">{label}</div>
                    <div className="text-sm font-medium text-[var(--text-primary)] group-hover:text-brand-400 transition-colors truncate">{value}</div>
                  </div>
                </a>
              ))}
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
