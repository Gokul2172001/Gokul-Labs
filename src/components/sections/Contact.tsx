import { BookOpen, Code2, Download, Github, Linkedin } from 'lucide-react'
import { Section } from '@/components/ui/Section'
import { siteConfig } from '@/lib/config'

const LINKS = [
  { label: 'LinkedIn', value: 'gokul-e-207192202', href: siteConfig.author.linkedin, icon: Linkedin },
  { label: 'GitHub', value: 'Gokul2172001', href: siteConfig.author.github, icon: Github },
  { label: 'Medium', value: '@gokul.elumalai12', href: siteConfig.author.medium, icon: BookOpen },
  { label: 'LeetCode', value: 'Gokul-QA', href: siteConfig.author.leetcode, icon: Code2 },
]

export function Contact() {
  return (
    <Section
      id="contact"
      title="Contact"
      description={`Based in ${siteConfig.location} and open to relocation. Email is the quickest way to reach me.`}
    >
      <a
        href={`mailto:${siteConfig.author.email}`}
        className="break-all text-2xl font-semibold underline decoration-accent decoration-2 underline-offset-8 transition-colors hover:text-accent-ink md:text-4xl"
      >
        {siteConfig.author.email}
      </a>

      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {LINKS.map(({ label, value, href, icon: Icon }) => (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-lg border border-line bg-surface p-4 transition-colors hover:border-accent"
            >
              <Icon className="h-5 w-5 shrink-0 text-muted" aria-hidden />
              <span className="min-w-0">
                <span className="block text-sm font-medium">{label}</span>
                <span className="block truncate text-sm text-muted">{value}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>

      <div className="mt-10">
        <a href={siteConfig.resumePath} download={siteConfig.resumeFileName} className="btn btn-primary">
          <Download className="h-4 w-4" aria-hidden />
          Download resume
        </a>
      </div>
    </Section>
  )
}
