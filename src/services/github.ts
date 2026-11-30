import type { GitHubRepo } from '@/types'
import { siteConfig } from '@/lib/config'

interface ApiRepo {
  name: string
  description: string | null
  html_url: string
  language: string | null
  updated_at: string
  stargazers_count: number
  fork: boolean
}

/**
 * Fetches the owner's public, non-fork repositories. Returns an empty list on
 * any failure so the site never shows invented data. Set GITHUB_TOKEN to lift
 * the unauthenticated rate limit.
 */
export async function getGitHubRepos(): Promise<GitHubRepo[]> {
  try {
    const res = await fetch(
      `https://api.github.com/users/${siteConfig.author.githubUser}/repos?per_page=100&sort=updated`,
      {
        headers: {
          Accept: 'application/vnd.github+json',
          ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
        },
        next: { revalidate: 3600 },
      },
    )
    if (!res.ok) return []
    const data = (await res.json()) as ApiRepo[]
    return data
      .filter((r) => !r.fork)
      .map((r) => ({
        name: r.name,
        description: r.description ?? '',
        url: r.html_url,
        language: r.language ?? '',
        updatedAt: r.updated_at,
        stars: r.stargazers_count,
      }))
  } catch {
    return []
  }
}

/**
 * Resolves a repository name to a working URL.
 * - Repo found in the live list: its real URL.
 * - List loaded but repo missing: the profile's repositories tab (avoids a 404).
 * - List unavailable (offline or rate limited): the conventional repo URL.
 */
export function resolveRepoUrl(repoName: string | undefined, repos: GitHubRepo[]): string | undefined {
  if (!repoName) return undefined
  const profile = siteConfig.author.github
  const match = repos.find((r) => r.name.toLowerCase() === repoName.toLowerCase())
  if (match) return match.url
  if (repos.length > 0) return `${profile}?tab=repositories`
  return `${profile}/${repoName}`
}
