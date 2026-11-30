import type { Metadata } from 'next'
import Link from 'next/link'
import { Download, FileText } from 'lucide-react'
import { siteConfig } from '@/lib/config'

export const metadata: Metadata = {
  title: 'Resume',
  description: 'Resume of Gokul E, SDET and QA automation engineer. Preview it here or download the PDF.',
}

export default function ResumePage() {
  return (
    <div className="container-page py-16 md:py-20">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
        <div>
          <h1 className="text-h2">Resume</h1>
          <p className="mt-2 text-muted">Gokul E, Software Development Engineer in Test</p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/" className="link-quiet px-2 py-3">
            Back to portfolio
          </Link>
          <a href={siteConfig.resumePath} download={siteConfig.resumeFileName} className="btn btn-primary">
            <Download className="h-4 w-4" aria-hidden />
            Download PDF
          </a>
        </div>
      </div>

      <div className="h-[80vh] overflow-hidden rounded-lg border border-line bg-surface">
        <object data={siteConfig.resumePath} type="application/pdf" className="h-full w-full" aria-label="Resume PDF">
          <div className="flex h-full flex-col items-center justify-center gap-4 p-10 text-center">
            <FileText className="h-10 w-10 text-muted" aria-hidden />
            <p className="max-w-sm text-muted">Your browser can&apos;t preview PDFs here. Download the resume to read it.</p>
            <a href={siteConfig.resumePath} download={siteConfig.resumeFileName} className="btn btn-primary">
              Download PDF
            </a>
          </div>
        </object>
      </div>
    </div>
  )
}
