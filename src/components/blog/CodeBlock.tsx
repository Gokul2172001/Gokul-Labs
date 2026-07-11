'use client'
import { useState, useRef } from 'react'
import { Copy, Check }      from 'lucide-react'

export function CodeBlock({ children, ...props }: React.HTMLAttributes<HTMLPreElement>) {
  const [copied, setCopied] = useState(false)
  const ref = useRef<HTMLPreElement>(null)

  const copy = async () => {
    const text = ref.current?.textContent ?? ''
    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="relative group my-6">
      <pre
        {...props}
        ref={ref}
        className="overflow-auto rounded-xl border border-[var(--border-subtle)] bg-[hsl(240_10%_5%)] p-5 text-sm"
      >
        {children}
      </pre>
      <button
        onClick={copy}
        aria-label={copied ? 'Copied!' : 'Copy code'}
        className="absolute top-3 right-3 p-1.5 rounded-lg glass border border-[var(--border-default)] text-[var(--text-muted)] hover:text-[var(--text-primary)] opacity-0 group-hover:opacity-100 transition-all duration-200"
      >
        {copied ? <Check className="h-3.5 w-3.5 text-green-400" /> : <Copy className="h-3.5 w-3.5" />}
      </button>
    </div>
  )
}
