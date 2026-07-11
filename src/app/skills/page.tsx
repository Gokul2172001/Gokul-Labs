import type { Metadata } from 'next'
import { getAllSkills } from '@/lib/content'
import { SkillsPreview } from '@/components/sections/SkillsPreview'
import type { SkillCategory } from '@/types'

export const metadata: Metadata = {
  title: 'Skills',
  description: 'Complete tech stack — Playwright, TypeScript, Selenium, Java, REST Assured, JMeter, MCP Server, n8n and more.',
}

const CATEGORY_LABELS: Record<SkillCategory, string> = {
  'automation':    '🎭 Test Automation',
  'programming':   '💻 Languages',
  'api-testing':   '🔌 API Testing',
  'performance':   '⚡ Performance',
  'frameworks':    '🏗️ Frameworks',
  'tools':         '🔧 Tools',
  'cloud':         '☁️ Cloud',
  'devops':        '🚀 DevOps',
  'ai':            '🤖 AI & Automation',
  'methodologies': '📋 Methodologies',
}

export default async function SkillsPage() {
  const skills = await getAllSkills()

  const grouped = skills.reduce((acc, skill) => {
    const key = skill.category
    if (!acc[key]) acc[key] = []
    acc[key].push(skill)
    return acc
  }, {} as Record<SkillCategory, typeof skills>)

  return (
    <div className="pt-28 pb-24">
      <div className="section-container">
        <div className="mb-16 text-center">
          <h1 className="heading-display text-[var(--text-primary)] mb-4">
            Skills &amp; <span className="text-gradient">Expertise</span>
          </h1>
          <p className="text-[var(--text-secondary)] text-lg max-w-xl mx-auto">
            2.8+ years of hands-on expertise across automation, API testing, performance testing, and AI-powered QA workflows.
          </p>
        </div>

        {/* Interactive preview with filter */}
        <SkillsPreview skills={skills} />

        {/* Full grouped breakdown */}
        <div className="mt-20 space-y-16">
          {(Object.entries(grouped) as [SkillCategory, typeof skills][]).map(([cat, catSkills]) => (
            <div key={cat}>
              <h2 className="heading-md text-[var(--text-primary)] mb-6">
                {CATEGORY_LABELS[cat] ?? cat}
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                {catSkills.map((skill) => (
                  <div
                    key={skill.name}
                    className="glass border border-[var(--border-default)] rounded-xl p-4 hover:border-brand-500/30 transition-all group"
                  >
                    <div className="text-3xl mb-3">{skill.icon}</div>
                    <div className="text-sm font-semibold text-[var(--text-primary)] mb-2 group-hover:text-brand-400 transition-colors">
                      {skill.name}
                    </div>
                    <div className="h-1.5 rounded-full bg-white/5 mb-1.5">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-brand-600 to-brand-accent"
                        style={{ width: `${skill.proficiency}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-[10px] text-[var(--text-muted)]">
                      <span>{skill.years}yr</span>
                      <span>{skill.proficiency}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
