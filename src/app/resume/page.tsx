import type { Metadata } from 'next'
import Link from 'next/link'
import { Download, Eye, FileText } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Resume',
  description: 'Download or preview the resume of Gokul E — SDET & QA Automation Engineer.',
}

export default function ResumePage() {
  return (
    <div className="pt-28 pb-24">
      <div className="section-container">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-10">
            <div>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-brand-500/30 text-brand-400 text-sm font-medium mb-4">
                <FileText className="h-4 w-4" aria-hidden />
                Resume
              </span>
              <h1 className="heading-xl text-[var(--text-primary)]">Gokul E — SDET</h1>
              <p className="text-[var(--text-secondary)] mt-2">QA Automation Engineer · Playwright · TypeScript · MCP Server</p>
            </div>
            <div className="flex items-center gap-3">
              <a
                href="/Gokul_E_SDET_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl glass border border-[var(--border-strong)] text-[var(--text-primary)] hover:bg-white/5 font-medium text-sm transition-all"
              >
                <Eye className="h-4 w-4" aria-hidden />
                Preview
              </a>
              <a
                href="/Gokul_E_SDET_Resume.pdf"
                download
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold bg-brand-600 hover:bg-brand-500 text-white shadow-glow-sm transition-all text-sm"
              >
                <Download className="h-4 w-4" aria-hidden />
                Download PDF
              </a>
            </div>
          </div>

          {/* PDF embed */}
          <div className="glass border border-[var(--border-default)] rounded-2xl overflow-hidden" style={{ height: '80vh' }}>
            <object
              data="/Gokul_E_SDET_Resume.pdf"
              type="application/pdf"
              className="w-full h-full"
              aria-label="Gokul E Resume PDF"
            >
              <div className="flex flex-col items-center justify-center h-full text-center p-12">
                <FileText className="h-16 w-16 text-brand-400/40 mb-4" aria-hidden />
                <p className="text-[var(--text-secondary)] mb-6">
                  PDF preview not supported in your browser.
                </p>
                <a
                  href="/Gokul_E_SDET_Resume.pdf"
                  download
                  className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold bg-brand-600 hover:bg-brand-500 text-white transition-all"
                >
                  <Download className="h-5 w-5" aria-hidden />
                  Download Resume
                </a>
              </div>
            </object>
          </div>

          <p className="mt-4 text-xs text-center text-[var(--text-muted)]">
            Place your resume PDF at <code className="text-brand-400">public/Gokul_E_SDET_Resume.pdf</code> to enable preview and download.
          </p>
        </div>
      </div>
    </div>
  )
}
