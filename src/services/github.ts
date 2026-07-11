import type { GitHubStats, GitHubRepo } from '@/types'

const GITHUB_USERNAME = 'Gokul2172001'
const GITHUB_API = 'https://api.github.com'
const HEADERS = {
  Accept: 'application/vnd.github.v3+json',
  ...(process.env.GITHUB_TOKEN
    ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
    : {}),
}

export async function getGitHubStats(): Promise<GitHubStats> {
  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`${GITHUB_API}/users/${GITHUB_USERNAME}`, {
        headers: HEADERS, next: { revalidate: 3600 },
      }),
      fetch(`${GITHUB_API}/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`, {
        headers: HEADERS, next: { revalidate: 3600 },
      }),
    ])

    const user  = await userRes.json()
    const repos = (await reposRes.json()) as GitHubRepo[]

    const totalStars = repos.reduce((acc, r: any) => acc + (r.stargazers_count ?? 0), 0)

    const langMap: Record<string, number> = {}
    repos.forEach((r: any) => {
      if (r.language) langMap[r.language] = (langMap[r.language] ?? 0) + 1
    })
    const total = Object.values(langMap).reduce((a, b) => a + b, 0)
    const topLanguages = Object.entries(langMap)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([name, count]) => ({
        name,
        percentage: Math.round((count / total) * 100),
        color: LANG_COLORS[name] ?? '#8b5cf6',
      }))

    const pinnedRepos = repos
      .filter((r: any) => r.stargazers_count > 0 || r.description)
      .slice(0, 6)
      .map((r: any) => ({
        name:        r.name,
        description: r.description ?? '',
        url:         r.html_url,
        stars:       r.stargazers_count,
        forks:       r.forks_count,
        language:    r.language ?? 'Unknown',
        updatedAt:   r.updated_at,
        topics:      r.topics ?? [],
      }))

    return {
      username:     user.login,
      name:         user.name ?? GITHUB_USERNAME,
      bio:          user.bio  ?? '',
      avatar:       user.avatar_url,
      followers:    user.followers,
      following:    user.following,
      publicRepos:  user.public_repos,
      totalStars,
      totalCommits: 0, // requires GraphQL — fill via GitHub Actions
      topLanguages,
      contributions: [],
      pinnedRepos,
    }
  } catch {
    return FALLBACK_GITHUB
  }
}

const LANG_COLORS: Record<string, string> = {
  TypeScript: '#3178c6', JavaScript: '#f7df1e', Java:     '#b07219',
  Python:     '#3572A5', HTML:       '#e34c26', CSS:      '#563d7c',
  Shell:      '#89e051', Markdown:   '#083fa1',
}

const FALLBACK_GITHUB: GitHubStats = {
  username: GITHUB_USERNAME, name: 'Gokul E',
  bio: 'SDET | Playwright | TypeScript | Automation',
  avatar: `https://avatars.githubusercontent.com/${GITHUB_USERNAME}`,
  followers: 0, following: 0, publicRepos: 20,
  totalStars: 0, totalCommits: 0,
  topLanguages: [
    { name: 'TypeScript', percentage: 45, color: '#3178c6' },
    { name: 'Java',       percentage: 30, color: '#b07219' },
    { name: 'JavaScript', percentage: 15, color: '#f7df1e' },
    { name: 'Python',     percentage: 10, color: '#3572A5' },
  ],
  contributions: [],
  pinnedRepos: [],
}
