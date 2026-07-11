'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { TypeAnimation } from 'react-type-animation'
import {
  Github, Linkedin, FileText, Mail,
  ArrowRight, Code2, TestTube2, Zap,
} from 'lucide-react'
import { siteConfig } from '@/lib/config'

const ROLES = [
  'SDET',                        1800,
  'QA Automation Engineer',      1800,
  'Playwright Specialist',       1800,
  'Test Framework Architect',    1800,
  'AI-Powered Testing Advocate', 1800,
]

const STATS = [
  { value: '2.8+', label: 'Years Experience' },
  { value: '75+',  label: 'LeetCode Solved' },
  { value: '20+',  label: 'GitHub Repos' },
  { value: '20+',  label: 'Medium Articles' },
]

const TECH_BADGES = [
  { name: 'Playwright',    color: 'bg-green-500/10  border-green-500/30  text-green-400' },
  { name: 'TypeScript',    color: 'bg-blue-500/10   border-blue-500/30   text-blue-400' },
  { name: 'Selenium',      color: 'bg-orange-500/10 border-orange-500/30 text-orange-400' },
  { name: 'REST Assured',  color: 'bg-purple-500/10 border-purple-500/30 text-purple-400' },
  { name: 'Cucumber/BDD',  color: 'bg-teal-500/10   border-teal-500/30   text-teal-400' },
  { name: 'Java',          color: 'bg-red-500/10    border-red-500/30    text-red-400' },
  { name: 'JMeter',        color: 'bg-yellow-500/10 border-yellow-500/30 text-yellow-400' },
  { name: 'MCP Server',    color: 'bg-pink-500/10   border-pink-500/30   text-pink-400' },
  { name: 'n8n',           color: 'bg-indigo-500/10 border-indigo-500/30 text-indigo-400' },
]

const fadeUp = (delay = 0) => ({
  initial:   { opacity: 0, y: 28 },
  animate:   { opacity: 1, y: 0 },
  transition:{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
})

export function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
      aria-label="Hero"
    >
      {/* Background glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-[600px] w-[900px] rounded-full bg-gradient-to-b from-brand-600/12 via-purple-600/8 to-transparent blur-3xl" />
        <div className="absolute top-1/3 -right-40 h-[400px] w-[500px] rounded-full bg-brand-accent/6 blur-3xl" />
        <div className="absolute bottom-1/4 -left-40 h-[350px] w-[400px] rounded-full bg-purple-600/6 blur-3xl" />
        {/* Grid */}
        <div className="absolute inset-0 bg-grid opacity-40" />
      </div>

      <div className="section-container relative z-10 py-20 text-center">
        {/* Status badge */}
        <motion.div {...fadeUp(0.1)} className="mb-8 flex justify-center">
          <div className="flex items-center gap-2.5 px-4 py-2 rounded-full glass border border-[var(--border-default)] text-sm font-medium text-[var(--text-secondary)]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
            </span>
            Available for new opportunities
          </div>
        </motion.div>

        {/* Name */}
        <motion.div {...fadeUp(0.2)}>
          <h1 className="heading-display mb-4">
            <span className="text-[var(--text-primary)]">Hi, I&apos;m </span>
            <span className="text-gradient">Gokul E</span>
          </h1>
        </motion.div>

        {/* Role typewriter */}
        <motion.div {...fadeUp(0.35)} className="mb-6 flex items-center justify-center gap-3 heading-md text-[var(--text-secondary)]">
          <Code2 className="h-7 w-7 text-brand-400 shrink-0" aria-hidden />
          <TypeAnimation
            sequence={ROLES}
            wrapper="span"
            speed={50}
            deletionSpeed={70}
            repeat={Infinity}
            className="text-[var(--text-primary)] font-semibold"
          />
        </motion.div>

        {/* Description */}
        <motion.p
          {...fadeUp(0.45)}
          className="mx-auto mb-10 max-w-2xl text-lg text-[var(--text-secondary)] leading-relaxed"
        >
          Building scalable, elegant automation frameworks with{' '}
          <span className="text-brand-400 font-medium">Playwright + TypeScript</span> and{' '}
          <span className="text-brand-400 font-medium">Cucumber BDD</span>.
          Passionate about AI-powered testing, workflow automation with{' '}
          <span className="text-brand-400 font-medium">MCP Server</span> &amp;{' '}
          <span className="text-brand-400 font-medium">n8n</span>.
        </motion.p>

        {/* Tech badges */}
        <motion.div
          {...fadeUp(0.5)}
          className="mb-10 flex flex-wrap justify-center gap-2"
          role="list"
          aria-label="Tech skills"
        >
          {TECH_BADGES.map((tech) => (
            <span
              key={tech.name}
              role="listitem"
              className={`px-3 py-1.5 rounded-full text-xs font-mono font-medium border ${tech.color}`}
            >
              {tech.name}
            </span>
          ))}
        </motion.div>

        {/* CTA buttons */}
        <motion.div {...fadeUp(0.6)} className="mb-16 flex flex-wrap justify-center gap-4">
          <Link
            href="/projects"
            className="flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold bg-brand-600 hover:bg-brand-500 text-white shadow-glow-md transition-all duration-200 hover:scale-105 active:scale-100"
          >
            View My Work <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/resume"
            className="flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold glass border border-[var(--border-strong)] text-[var(--text-primary)] hover:bg-white/5 transition-all duration-200 hover:scale-105 active:scale-100"
          >
            <FileText className="h-4 w-4" />
            Download Resume
          </Link>
        </motion.div>

        {/* Social links */}
        <motion.div {...fadeUp(0.65)} className="mb-20 flex justify-center gap-4">
          {[
            { href: siteConfig.author.github,   icon: Github,   label: 'GitHub'   },
            { href: siteConfig.author.linkedin,  icon: Linkedin, label: 'LinkedIn' },
            { href: `mailto:${siteConfig.author.email}`, icon: Mail, label: 'Email' },
          ].map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="flex h-11 w-11 items-center justify-center rounded-xl glass border border-[var(--border-default)] text-[var(--text-secondary)] hover:text-brand-400 hover:border-brand-500/40 hover:bg-brand-600/10 transition-all duration-200 hover:scale-110"
            >
              <Icon className="h-5 w-5" />
            </a>
          ))}
        </motion.div>

        {/* Stats row */}
        <motion.div
          {...fadeUp(0.75)}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto"
          role="list"
          aria-label="Career statistics"
        >
          {STATS.map((s, i) => (
            <div
              key={s.label}
              role="listitem"
              className="glass border border-[var(--border-default)] rounded-2xl p-5 hover:border-brand-500/30 hover:bg-brand-600/5 transition-all duration-200 group"
            >
              <div className="heading-md text-gradient group-hover:text-glow mb-1">
                {s.value}
              </div>
              <div className="text-xs text-[var(--text-muted)] font-medium">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          className="mt-16 flex flex-col items-center gap-2 text-[var(--text-muted)]"
          aria-hidden
        >
          <span className="text-xs font-mono tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            className="h-6 w-[1px] bg-gradient-to-b from-brand-500/60 to-transparent rounded-full"
          />
        </motion.div>
      </div>
    </section>
  )
}
