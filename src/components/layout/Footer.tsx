import Link from 'next/link'
import { navItems, siteConfig } from '@/lib/config'

const ELSEWHERE = [
  { label: 'GitHub', href: siteConfig.author.github },
  { label: 'LinkedIn', href: siteConfig.author.linkedin },
  { label: 'Medium', href: siteConfig.author.medium },
  { label: 'LeetCode', href: siteConfig.author.leetcode },
]

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-page grid gap-10 py-14 md:grid-cols-12">
        <div className="md:col-span-6">
          <p className="font-semibold tracking-tight">Gokul E</p>
          <p className="mt-2 max-w-sm text-muted">
            Software Development Engineer in Test in {siteConfig.location}, working with Playwright,
            TypeScript and Cucumber (BDD).
          </p>
        </div>
        <nav aria-label="Footer sections" className="md:col-span-3">
          <p className="mb-3 text-sm font-medium">On this page</p>
          <ul className="space-y-2">
            {navItems.map((item) => (
              <li key={item.id}>
                <Link href={item.href} className="link-quiet text-sm">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Elsewhere" className="md:col-span-3">
          <p className="mb-3 text-sm font-medium">Elsewhere</p>
          <ul className="space-y-2">
            {ELSEWHERE.map((item) => (
              <li key={item.label}>
                <a href={item.href} target="_blank" rel="noopener noreferrer" className="link-quiet text-sm">
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${siteConfig.author.email}`} className="link-quiet text-sm">
                Email
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-line">
        <div className="container-page flex flex-col justify-between gap-2 py-6 text-sm text-muted sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Gokul E</p>
          <p>Built with Next.js, TypeScript and Tailwind CSS</p>
        </div>
      </div>
    </footer>
  )
}
