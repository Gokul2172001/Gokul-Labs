'use client'
import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import Fuse from 'fuse.js'
import { Briefcase, FileText, Layers, Search, Wrench } from 'lucide-react'
import type { SearchResult } from '@/types'

const TYPE_META: Record<SearchResult['type'], { label: string; icon: typeof Search }> = {
  blog: { label: 'Article', icon: FileText },
  project: { label: 'Project', icon: Layers },
  skill: { label: 'Skills', icon: Wrench },
  experience: { label: 'Experience', icon: Briefcase },
}

export default function SearchPage() {
  const [query, setQuery] = useState('')
  const [data, setData] = useState<SearchResult[]>([])
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')

  useEffect(() => {
    fetch('/api/search-index')
      .then((r) => r.json())
      .then((d: SearchResult[]) => {
        setData(d)
        setStatus('ready')
      })
      .catch(() => setStatus('error'))
  }, [])

  const fuse = useMemo(
    () => new Fuse(data, { keys: ['title', 'excerpt', 'tags'], threshold: 0.35 }),
    [data],
  )
  const results = query.trim() ? fuse.search(query).map((r) => r.item) : []

  return (
    <div className="container-page max-w-3xl py-16 md:py-20">
      <h1 className="text-h2">Search</h1>
      <p className="mt-2 text-muted">Find projects, skills, experience and articles on this site.</p>

      <label htmlFor="site-search" className="sr-only">
        Search this site
      </label>
      <input
        id="site-search"
        type="search"
        autoFocus
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Try Playwright, Jenkins or n8n"
        className="mt-8 w-full rounded-md border border-line bg-surface px-4 py-3 text-fg placeholder:text-muted focus:border-accent focus:outline-none"
      />

      {status === 'error' && (
        <p className="mt-8 text-muted">Search is unavailable right now. Use the section links in the navigation instead.</p>
      )}
      {status === 'ready' && query.trim() && results.length === 0 && (
        <p className="mt-8 text-muted">No results for &ldquo;{query}&rdquo;. Try a tool name such as Playwright or Docker.</p>
      )}

      {results.length > 0 && (
        <ul className="mt-8 divide-y divide-line border-y border-line" aria-label="Search results">
          {results.map((r) => {
            const Icon = TYPE_META[r.type].icon
            return (
              <li key={`${r.type}-${r.title}`}>
                <Link href={r.href} className="flex gap-4 py-4 transition-colors hover:bg-raised/50">
                  <Icon className="mt-1 h-4 w-4 shrink-0 text-muted" aria-hidden />
                  <span className="min-w-0">
                    <span className="block font-medium">
                      {r.title} <span className="text-sm font-normal text-muted">({TYPE_META[r.type].label})</span>
                    </span>
                    <span className="mt-0.5 line-clamp-2 block text-sm text-muted">{r.excerpt}</span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
