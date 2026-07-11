import Link from 'next/link'
import { Home, ArrowLeft, Search } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center pt-20">
      <div className="section-container text-center max-w-lg">
        {/* Animated 404 */}
        <div className="relative mb-8">
          <div className="text-[10rem] font-black text-gradient opacity-20 leading-none select-none" aria-hidden>
            404
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-6xl animate-float" role="img" aria-label="Lost robot">🤖</div>
          </div>
        </div>

        <h1 className="heading-xl text-[var(--text-primary)] mb-4">Page Not Found</h1>
        <p className="text-[var(--text-secondary)] mb-2 text-lg">
          Hmm, this page doesn&apos;t exist — but I <em>have</em> tested for it.
        </p>
        <p className="text-sm text-[var(--text-muted)] mb-10 font-mono">
          Error: expected page, received <span className="text-red-400">404</span>
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/"
            className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold bg-brand-600 hover:bg-brand-500 text-white shadow-glow-sm transition-all hover:scale-105"
          >
            <Home className="h-4 w-4" aria-hidden />Go Home
          </Link>
          <Link
            href="/search"
            className="flex items-center gap-2 px-6 py-3 rounded-xl glass border border-[var(--border-strong)] text-[var(--text-primary)] hover:bg-white/5 font-medium transition-all hover:scale-105"
          >
            <Search className="h-4 w-4" aria-hidden />Search
          </Link>
        </div>
      </div>
    </div>
  )
}
