'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import { Download, Menu, Moon, Search, Sun, X } from 'lucide-react'
import { useTheme } from 'next-themes'
import { navItems, siteConfig } from '@/lib/config'
import { cn } from '@/lib/utils'

const SECTION_IDS = navItems.map((n) => n.id)

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const [mounted, setMounted] = useState(false)
  const pathname = usePathname()
  const { resolvedTheme, setTheme } = useTheme()

  useEffect(() => setMounted(true), [])
  useEffect(() => setOpen(false), [pathname])

  // Highlight the nav link for the section currently in view (home page only).
  useEffect(() => {
    if (pathname !== '/') {
      setActive('')
      return
    }
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    )
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-35% 0px -60% 0px' },
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [pathname])

  const isDark = resolvedTheme !== 'light'

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/90 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3" aria-label="Gokul E, home">
          <span
            aria-hidden
            className="flex h-8 w-8 items-center justify-center rounded-md border border-line bg-surface text-sm font-semibold tracking-tight"
          >
            GE
          </span>
          <span className="font-semibold tracking-tight">Gokul E</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              aria-current={active === item.id ? 'true' : undefined}
              className={cn(
                'rounded-md px-3 py-2 text-sm transition-colors',
                active === item.id ? 'text-fg' : 'text-muted hover:text-fg',
              )}
            >
              <span
                className={cn(
                  'border-b-2 pb-0.5',
                  active === item.id ? 'border-accent' : 'border-transparent',
                )}
              >
                {item.label}
              </span>
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <Link
            href="/search"
            aria-label="Search the site"
            className="rounded-md p-2 text-muted transition-colors hover:text-fg"
          >
            <Search className="h-[18px] w-[18px]" />
          </Link>
          {mounted && (
            <button
              type="button"
              onClick={() => setTheme(isDark ? 'light' : 'dark')}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              className="rounded-md p-2 text-muted transition-colors hover:text-fg"
            >
              {isDark ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
            </button>
          )}
          <a
            href={siteConfig.resumePath}
            download={siteConfig.resumeFileName}
            className="btn btn-primary ml-1 hidden !px-4 !py-2 text-sm sm:inline-flex"
          >
            <Download className="h-4 w-4" aria-hidden />
            Resume
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="rounded-md p-2 text-muted transition-colors hover:text-fg lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-line bg-bg lg:hidden"
          >
            <nav aria-label="Mobile" className="container-page flex flex-col py-3">
              {navItems.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-line py-3 text-muted transition-colors last:border-b-0 hover:text-fg"
                >
                  {item.label}
                </Link>
              ))}
              <a
                href={siteConfig.resumePath}
                download={siteConfig.resumeFileName}
                className="btn btn-primary mt-4"
              >
                <Download className="h-4 w-4" aria-hidden />
                Download resume
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
