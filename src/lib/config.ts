import type { SiteConfig } from '@/types'

export const siteConfig: SiteConfig = {
  name:        'Gokul E',
  title:       'Gokul E — SDET & QA Automation Engineer',
  description: 'Software Development Engineer in Test with 2.8+ years building scalable automation frameworks. Expert in Playwright, TypeScript, Selenium, REST Assured, and AI-powered testing.',
  url:         'https://gokul.dev',
  author: {
    name:     'Gokul E',
    email:    'gokul.elumalai12@gmail.com',
    linkedin: 'https://www.linkedin.com/in/gokul-e-907192202',
    github:   'https://github.com/Gokul2172001',
    medium:   'https://medium.com/@gokul.elumalai12',
    leetcode: 'https://leetcode.com/gokul',
  },
  og: {
    image: '/images/og/og-default.png',
  },
}

export const navItems = [
  { label: 'Home',        href: '/' },
  { label: 'About',       href: '/about' },
  { label: 'Experience',  href: '/experience' },
  { label: 'Projects',    href: '/projects' },
  { label: 'Blog',        href: '/blog' },
  { label: 'Case Studies',href: '/case-studies' },
  { label: 'Skills',      href: '/skills' },
  { label: 'LeetCode',    href: '/leetcode' },
  { label: 'GitHub',      href: '/github' },
  { label: 'Resources',   href: '/resources' },
  { label: 'Resume',      href: '/resume' },
  { label: 'Contact',     href: '/contact' },
]
