import { Hero } from '@/components/sections/Hero'
import { About } from '@/components/sections/About'
import { Skills } from '@/components/sections/Skills'
import { ExperienceSection } from '@/components/sections/Experience'
import { ProjectsSection } from '@/components/sections/Projects'
import { PersonalProjects } from '@/components/sections/PersonalProjects'
import { WorkflowAI } from '@/components/sections/WorkflowAI'
import { Achievements } from '@/components/sections/Achievements'
import { Contact } from '@/components/sections/Contact'
import {
  getAchievements,
  getAllExperience,
  getAllProjects,
  getAllSkillGroups,
  getPersonalProjects,
  getProfile,
  getWorkflow,
} from '@/lib/content'
import { getGitHubRepos, resolveRepoUrl } from '@/services/github'
import { siteConfig } from '@/lib/config'

export default async function HomePage() {
  const profile = getProfile()
  const workflow = getWorkflow()
  const achievements = getAchievements()
  if (!profile || !workflow || !achievements) {
    throw new Error('Missing content: check content/profile, content/workflow and content/achievements.')
  }

  // Real repository URLs come from the GitHub API; nothing is guessed when it is reachable.
  const repos = await getGitHubRepos()
  const personal = getPersonalProjects().map((p) => ({ ...p, url: resolveRepoUrl(p.repoName, repos) }))

  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: siteConfig.name,
    jobTitle: profile.role,
    url: siteConfig.url,
    address: { '@type': 'PostalAddress', addressLocality: 'Chennai', addressCountry: 'IN' },
    sameAs: [siteConfig.author.linkedin, siteConfig.author.github, siteConfig.author.medium],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      <Hero profile={profile} />
      <About profile={profile} />
      <Skills groups={getAllSkillGroups()} />
      <ExperienceSection experience={getAllExperience()} />
      <ProjectsSection projects={getAllProjects()} />
      <PersonalProjects projects={personal} />
      <WorkflowAI workflow={workflow} />
      <Achievements data={achievements} />
      <Contact />
    </>
  )
}
