'use client'
import { useEffect, useMemo, useState } from 'react'

interface Heading {
  id: string
  text: string
  level: number
}

function extractHeadings(content: string): Heading[] {
  const headings: Heading[] = []
  for (const match of Array.from(content.matchAll(/^(#{2,3})\s+(.+)$/gm))) {
    const text = match[2].replace(/[*_`]/g, '').trim()
    const id = text.toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-')
    headings.push({ id, text, level: match[1].length })
  }
  return headings
}

export function TableOfContents({ content }: { content: string }) {
  const headings = useMemo(() => extractHeadings(content), [content])
  const [active, setActive] = useState('')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-20% 0px -70% 0px' },
    )
    headings.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [headings])

  if (headings.length === 0) return null

  return (
    <nav aria-label="Table of contents" className="rounded-lg border border-line bg-surface p-5">
      <p className="mb-3 text-sm font-medium">On this page</p>
      <ul className="space-y-1.5">
        {headings.map((h) => (
          <li key={h.id} style={{ paddingLeft: `${(h.level - 2) * 12}px` }}>
            <a
              href={`#${h.id}`}
              className={active === h.id ? 'text-sm text-accent-ink' : 'text-sm text-muted hover:text-fg'}
            >
              {h.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
