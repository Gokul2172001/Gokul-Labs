'use client'
import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import { Search, FileText, Layers, Zap, Briefcase, ArrowRight, Loader2 } from 'lucide-react'
import Fuse from 'fuse.js'
import type { SearchResult } from '@/types'

const TYPE_META: Record<SearchResult['type'], { icon: typeof Search; color: string; label: string }> = {
  blog:       { icon: FileText,  color: 'text-purple-400 bg-purple-500/10 border-purple-500/20', label: 'Blog' },
  project:    { icon: Layers,    color: 'text-brand-400  bg-brand-500/10  border-brand-500/20',  label: 'Project' },
  skill:      { icon: Zap,       color: 'text-green-400  bg-green-500/10  border-green-500/20',  label: 'Skill' },
  experience: { icon: Briefcase, color: 'text-orange-400 bg-orange-500/10 border-orange-500/20', label: 'Experience' },
}

export default function SearchPage() {
  const [query,   setQuery]   = useState('')
  const [results, setResults] = useState<SearchResult[]>([])
  const [data,    setData]    = useState<SearchResult[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/search-index')
      .then((r) => r.json())
      .then((d: SearchResult[]) => { setData(d); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  const search = useCallback((q: string) => {
    if (!q.trim()) { setResults([]); return }
    const fuse = new Fuse(data, {
      keys: ['title', 'excerpt', 'tags'],
      threshold: 0.35,
      includeScore: true,
    })
    setResults(fuse.search(q).map((r) => r.item))
  }, [data])

  useEffect(() => { search(query) }, [query, search])

  return (
    <div className="pt-28 pb-24">
      <div className="section-container max-w-3xl mx-auto">
        <h1 className="heading-xl text-[var(--text-primary)] mb-8">Search</h1>

        <div className="relative mb-8">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[var(--text-muted)]" aria-hidden />
          {loading && <Loader2 className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-muted)] animate-spin" aria-hidden />}
          <input
            autoFocus
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search blogs, projects, skills, experience…"
            className="w-full pl-12 pr-12 py-4 rounded-2xl glass border border-[var(--border-default)] bg-transparent text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-brand-500/60 text-base transition-colors"
            aria-label="Search site content"
          />
        </div>

        {query && !results.length && !loading && (
          <p className="text-center text-[var(--text-muted)] py-12">
            No results for &ldquo;<span className="text-[var(--text-primary)]">{query}</span>&rdquo;
          </p>
        )}

        {results.length > 0 && (
          <div className="space-y-3" role="list" aria-label="Search results">
            <p className="text-sm text-[var(--text-muted)] mb-4">{results.length} result{results.length > 1 ? 's' : ''}</p>
            {results.map((r) => {
              const meta = TYPE_META[r.type]
              return (
                <Link
                  key={r.href}
                  href={r.href}
                  role="listitem"
                  className="flex items-center gap-4 p-4 glass border border-[var(--border-default)] rounded-xl hover:border-brand-500/30 hover:bg-brand-600/5 transition-all duration-200 group"
                >
                  <div className={`flex h-10 w-10 items-center justify-center rounded-lg border shrink-0 ${meta.color}`}>
                    <meta.icon className="h-5 w-5" aria-hidden />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-sm font-semibold text-[var(--text-primary)] group-hover:text-brand-400 transition-colors truncate">{r.title}</span>
                      <span className={`shrink-0 px-1.5 py-0.5 rounded text-[10px] font-medium border ${meta.color}`}>{meta.label}</span>
                    </div>
                    <p className="text-xs text-[var(--text-muted)] line-clamp-1">{r.excerpt}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[var(--text-muted)] group-hover:text-brand-400 shrink-0 transition-colors" aria-hidden />
                </Link>
              )
            })}
          </div>
        )}

        {!query && !loading && (
          <div className="text-center py-12 text-[var(--text-muted)]">
            <Search className="h-12 w-12 mx-auto mb-4 opacity-20" aria-hidden />
            <p>Start typing to search across all content</p>
          </div>
        )}
      </div>
    </div>
  )
}
