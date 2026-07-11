import type { Metadata } from 'next'
import { AboutHero }     from '@/components/sections/AboutHero'
import { ExperienceSection } from '@/components/sections/ExperienceSection'
import { getAllExperience }  from '@/lib/content'

export const metadata: Metadata = {
  title: 'About',
  description: 'SDET with 2.8+ years building scalable automation frameworks. Learn about my journey, skills, and engineering philosophy.',
}

export default async function AboutPage() {
  const experience = await getAllExperience()
  return (
    <div className="pt-20">
      <AboutHero />
      <ExperienceSection experience={experience} />
    </div>
  )
}
