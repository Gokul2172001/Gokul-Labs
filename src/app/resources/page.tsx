import type { Metadata } from 'next'
import { Download, FileText, Code2, Database, TestTube2, Wrench, Lock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Resources',
  description: 'Free cheat sheets, automation utilities, Playwright helpers, SQL scripts and developer tools.',
}

const CATEGORIES = [
  {
    icon: TestTube2,
    title: 'Playwright Utilities',
    color: 'text-green-400 bg-green-500/10 border-green-500/20',
    items: [
      { name: 'Playwright POM Boilerplate',   desc: 'TypeScript Page Object Model starter',   coming: false },
      { name: 'Playwright API Test Template', desc: 'REST API testing with Playwright',         coming: false },
      { name: 'Custom Fixture Collection',    desc: 'Reusable Playwright fixtures library',     coming: true  },
    ],
  },
  {
    icon: Code2,
    title: 'Automation Utilities',
    color: 'text-brand-400 bg-brand-600/10 border-brand-500/20',
    items: [
      { name: 'n8n QA Workflow Templates', desc: 'Auto-trigger tests, report to Slack',    coming: false },
      { name: 'JMeter Test Plans',          desc: 'Performance test plan templates',         coming: false },
      { name: 'BDD Feature File Templates', desc: 'Cucumber Gherkin starter scenarios',     coming: true  },
    ],
  },
  {
    icon: FileText,
    title: 'Cheat Sheets',
    color: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
    items: [
      { name: 'Playwright Locators Cheat Sheet', desc: 'All selector strategies at a glance', coming: false },
      { name: 'REST Assured Quick Reference',    desc: 'Common REST Assured patterns',        coming: false },
      { name: 'TestNG Annotations Guide',        desc: 'Complete TestNG annotation reference', coming: true  },
    ],
  },
  {
    icon: Database,
    title: 'SQL & Data',
    color: 'text-orange-400 bg-orange-500/10 border-orange-500/20',
    items: [
      { name: 'Test Data SQL Scripts', desc: 'Seed and clean test databases',         coming: false },
      { name: 'SQL Formatter',          desc: 'Format and beautify SQL queries',       coming: true  },
      { name: 'Oracle Query Templates', desc: 'Common Oracle SQL patterns for QA',    coming: true  },
    ],
  },
  {
    icon: Wrench,
    title: 'Developer Tools',
    color: 'text-teal-400 bg-teal-500/10 border-teal-500/20',
    items: [
      { name: 'XPath Tester',        desc: 'Test XPath selectors live',          coming: true },
      { name: 'Regex Tester',        desc: 'Build and test regular expressions', coming: true },
      { name: 'JWT Decoder',         desc: 'Decode and inspect JWT tokens',      coming: true },
      { name: 'UUID Generator',      desc: 'Generate test UUIDs',                coming: true },
      { name: 'Timestamp Converter', desc: 'Unix ↔ human-readable dates',        coming: true },
    ],
  },
]

export default function ResourcesPage() {
  return (
    <div className="pt-28 pb-24">
      <div className="section-container">
        <div className="mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-brand-500/30 text-brand-400 text-sm font-medium mb-6">
            <Download className="h-4 w-4" aria-hidden />Free Resources
          </span>
          <h1 className="heading-display text-[var(--text-primary)] mb-4">Resources</h1>
          <p className="text-[var(--text-secondary)] text-lg max-w-xl">
            Cheat sheets, automation utilities, templates, and developer tools — free to use and download.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {CATEGORIES.map((cat) => (
            <div key={cat.title} className="glass border border-[var(--border-default)] rounded-2xl p-6">
              <div className={`flex h-11 w-11 items-center justify-center rounded-xl border mb-4 ${cat.color}`}>
                <cat.icon className="h-5 w-5" aria-hidden />
              </div>
              <h2 className="heading-sm text-[var(--text-primary)] mb-4">{cat.title}</h2>
              <ul className="space-y-3">
                {cat.items.map((item) => (
                  <li key={item.name}
                    className="flex items-start justify-between gap-3 p-3 rounded-xl bg-white/3 border border-[var(--border-subtle)] hover:border-[var(--border-default)] transition-colors group">
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-[var(--text-primary)] truncate">{item.name}</div>
                      <div className="text-xs text-[var(--text-muted)] mt-0.5">{item.desc}</div>
                    </div>
                    {item.coming ? (
                      <span className="shrink-0 px-2 py-0.5 rounded text-[10px] font-medium bg-white/5 text-[var(--text-muted)] border border-[var(--border-subtle)]">
                        Soon
                      </span>
                    ) : (
                      <button
                        className="shrink-0 p-1.5 rounded-lg bg-brand-600/15 border border-brand-500/25 text-brand-400 hover:bg-brand-600/25 transition-colors"
                        aria-label={`Download ${item.name}`}
                      >
                        <Download className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 glass border border-brand-500/20 rounded-2xl p-8 text-center max-w-2xl mx-auto">
          <Lock className="h-10 w-10 mx-auto mb-4 text-brand-400/40" aria-hidden />
          <h3 className="heading-sm text-[var(--text-primary)] mb-2">More Coming Soon</h3>
          <p className="text-[var(--text-secondary)] text-sm">
            OCR Demo, Playwright Report Viewer, API Playground, and more tools are planned. Watch this space!
          </p>
        </div>
      </div>
    </div>
  )
}
