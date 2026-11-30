import type { NavItem } from '@/types'

// Single source of truth for identity and links. Edit contact details here only.
export const siteConfig = {
  name: 'Gokul E',
  title: 'Gokul E | SDET and QA Automation Engineer',
  description:
    'Software Development Engineer in Test with 3.3 years of experience in Playwright, TypeScript and Cucumber (BDD). Based in Chennai, India.',
  url: 'https://gokul-e.vercel.app',
  location: 'Chennai, India',
  resumePath: '/Gokul_E_SDET_Resume.pdf',
  resumeFileName: 'Gokul_E_SDET_Resume.pdf',
  author: {
    email: 'gokul.elumalai31@gmail.com',
    linkedin: 'https://www.linkedin.com/in/gokul-e-207192202/',
    github: 'https://github.com/Gokul2172001',
    githubUser: 'Gokul2172001',
    medium: 'https://medium.com/@gokul.elumalai12',
    leetcode: 'https://leetcode.com/u/Gokul-QA/',
  },
} as const

export const navItems: NavItem[] = [
  { label: 'About', href: '/#about', id: 'about' },
  { label: 'Skills', href: '/#skills', id: 'skills' },
  { label: 'Experience', href: '/#experience', id: 'experience' },
  { label: 'Projects', href: '/#projects', id: 'projects' },
  { label: 'Workflow and AI', href: '/#workflow', id: 'workflow' },
  { label: 'Achievements', href: '/#achievements', id: 'achievements' },
  { label: 'Contact', href: '/#contact', id: 'contact' },
]
