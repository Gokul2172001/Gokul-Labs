import type { LeetCodeStats } from '@/types'

const LEETCODE_USERNAME = 'YOUR_LEETCODE_USERNAME'

export async function getLeetCodeStats(): Promise<LeetCodeStats> {
  try {
    const res = await fetch('https://leetcode-stats-api.herokuapp.com/' + LEETCODE_USERNAME, {
      next: { revalidate: 3600 },
    })
    if (!res.ok) throw new Error('LeetCode API failed')
    const data = await res.json()

    return {
      username:       LEETCODE_USERNAME,
      totalSolved:    data.totalSolved    ?? 75,
      easySolved:     data.easySolved     ?? 35,
      mediumSolved:   data.mediumSolved   ?? 32,
      hardSolved:     data.hardSolved     ?? 8,
      easyTotal:      data.totalEasy      ?? 820,
      mediumTotal:    data.totalMedium    ?? 1723,
      hardTotal:      data.totalHard      ?? 756,
      acceptanceRate: data.acceptanceRate ?? 68,
      ranking:        data.ranking        ?? 0,
      streak:         0,
      recentSubmissions: [],
    }
  } catch {
    return FALLBACK_LEETCODE
  }
}

const FALLBACK_LEETCODE: LeetCodeStats = {
  username:       LEETCODE_USERNAME,
  totalSolved:    75,
  easySolved:     35,
  mediumSolved:   32,
  hardSolved:     8,
  easyTotal:      820,
  mediumTotal:    1723,
  hardTotal:      756,
  acceptanceRate: 68,
  ranking:        0,
  streak:         0,
  recentSubmissions: [],
}
