import type { Metadata } from 'next'
import { getAllExperience } from '@/lib/content'
import { ExperienceSection } from '@/components/sections/ExperienceSection'

export const metadata: Metadata = {
  title: 'Experience',
  description: '2.8+ years as SDET — Cameo Corporate Services and Alldirectionsource Technologies. Full interactive timeline.',
}

export default async function ExperiencePage() {
  const experience = await getAllExperience()
  return (
    <div className="pt-28 pb-24">
      <div className="section-container">
        <div className="mb-16 text-center">
          <h1 className="heading-display text-[var(--text-primary)] mb-4">
            Work <span className="text-gradient">Experience</span>
          </h1>
          <p className="text-[var(--text-secondary)] text-lg max-w-xl mx-auto">
            2.8+ years building scalable automation frameworks, leading QA teams, and integrating AI-powered testing pipelines.
          </p>
        </div>
        <ExperienceSection experience={experience} />
      </div>
    </div>
  )
}
