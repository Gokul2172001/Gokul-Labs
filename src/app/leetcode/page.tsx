import type { Metadata } from 'next'
import { getLeetCodeStats } from '@/services/leetcode'
import { LeetCodePreview }  from '@/components/sections/LeetCodePreview'

export const metadata: Metadata = {
  title: 'LeetCode',
  description: '75+ problems solved — demonstrating algorithmic thinking and data structures mastery.',
}

export default async function LeetCodePage() {
  const stats = await getLeetCodeStats()
  return (
    <div className="pt-28 pb-24">
      <div className="section-container">
        <div className="mb-16 text-center">
          <h1 className="heading-display text-[var(--text-primary)] mb-4">
            LeetCode <span className="text-gradient">Journey</span>
          </h1>
          <p className="text-[var(--text-secondary)] text-lg max-w-xl mx-auto">
            Consistent DSA practice — because great SDETs understand how code works, not just how it breaks.
          </p>
        </div>
        <LeetCodePreview stats={stats} />
      </div>
    </div>
  )
}
