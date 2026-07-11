import { Hero }            from '@/components/sections/Hero'
import { FeaturedProjects } from '@/components/sections/FeaturedProjects'
import { SkillsPreview }    from '@/components/sections/SkillsPreview'
import { ExperienceSection }from '@/components/sections/ExperienceSection'
import { LatestBlogs }      from '@/components/sections/LatestBlogs'
import { GitHubPreview }    from '@/components/sections/GitHubPreview'
import { LeetCodePreview }  from '@/components/sections/LeetCodePreview'
import { ContactCTA }       from '@/components/sections/ContactCTA'
import { getFeaturedProjects, getFeaturedPosts, getAllSkills, getAllExperience } from '@/lib/content'
import { getGitHubStats }   from '@/services/github'
import { getLeetCodeStats } from '@/services/leetcode'

export default async function HomePage() {
  const [projects, posts, skills, experience, github, leetcode] = await Promise.all([
    getFeaturedProjects(3),
    getFeaturedPosts(3),
    getAllSkills(),
    getAllExperience(),
    getGitHubStats(),
    getLeetCodeStats(),
  ])

  return (
    <>
      <Hero />
      <FeaturedProjects projects={projects} />
      <SkillsPreview    skills={skills} />
      <ExperienceSection experience={experience} preview />
      <LatestBlogs      posts={posts} />
      <GitHubPreview    stats={github} />
      <LeetCodePreview  stats={leetcode} />
      <ContactCTA />
    </>
  )
}
