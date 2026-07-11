'use client'
import { useEffect, useState } from 'react'
import { List } from 'lucide-react'

interface Heading { id: string; text: string; level: number }

function extractHeadings(content: string): Heading[] {
  const regex = /^(#{1,3})\s+(.+)$/gm
  const results: Heading[] = []
  let match
  while ((match = regex.exec(content)) !== null) {
    const level = match[1].length
    const text  = match[2].replace(/[*_`]/g, '')
    const id    = text.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '')
    results.push({ id, text, level })
  }
  return results
}

export function TableOfContents({ content }: { content: string }) {
  const headings = extractHeadings(content)
  const [active, setActive] = useState<string>('')

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) })
      },
      { rootMargin: '-20% 0% -70% 0%' },
    )
    headings.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [headings])

  if (!headings.length) return null

  return (
    <div className="glass border border-[var(--border-default)] rounded-2xl p-5">
      <div className="flex items-center gap-2 mb-4 text-sm font-semibold text-[var(--text-primary)]">
        <List className="h-4 w-4 text-brand-400" aria-hidden />
        Table of Contents
      </div>
      <nav aria-label="Article sections">
        <ul className="space-y-1">
          {headings.map(({ id, text, level }) => (
            <li key={id} style={{ paddingLeft: `${(level - 1) * 12}px` }}>
              <a
                href={`#${id}`}
                className={`block py-1 text-xs leading-relaxed transition-colors ${
                  active === id
                    ? 'text-brand-400 font-medium'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)]'
                }`}
              >
                {text}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
