import type { Metadata } from 'next'
import { getGitHubStats } from '@/services/github'
import { GitHubPreview }  from '@/components/sections/GitHubPreview'

export const metadata: Metadata = {
  title: 'GitHub',
  description: 'Active contributor with 20+ repositories — automation tooling, frameworks, and open source QA utilities.',
}

export default async function GitHubPage() {
  const stats = await getGitHubStats()
  return (
    <div className="pt-28 pb-24">
      <div className="section-container">
        <div className="mb-16 text-center">
          <h1 className="heading-display text-[var(--text-primary)] mb-4">
            GitHub <span className="text-gradient">Activity</span>
          </h1>
          <p className="text-[var(--text-secondary)] text-lg max-w-xl mx-auto">
            20+ repositories of automation frameworks, QA utilities, and open source tooling — code that ships quality.
          </p>
        </div>
        <GitHubPreview stats={stats} />
      </div>
    </div>
  )
}
