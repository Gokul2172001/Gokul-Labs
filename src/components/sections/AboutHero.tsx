'use client'
import { motion } from 'framer-motion'
import { Code2, TestTube2, Brain, Rocket, BookOpen, Github } from 'lucide-react'
import { siteConfig } from '@/lib/config'

const STRENGTHS = [
  { icon: Code2,      title: 'Framework Architect',   desc: 'Built Playwright + TypeScript frameworks from zero to production at Cameo.' },
  { icon: TestTube2,  title: 'Full-Stack QA',          desc: 'UI, API, performance, and manual testing across SDLC and STLC.' },
  { icon: Brain,      title: 'AI-Powered Testing',     desc: 'MCP Server integration and n8n workflow automation for intelligent pipelines.' },
  { icon: Rocket,     title: 'Delivery Focused',       desc: 'Reduced manual regression effort by 80% — quality at speed.' },
  { icon: BookOpen,   title: 'Knowledge Sharer',       desc: '20+ Medium articles, QA team mentoring and knowledge transfer.' },
  { icon: Github,     title: 'Open Source Contributor', desc: '20+ GitHub repos — automation tooling, utilities, and frameworks.' },
]

export function AboutHero() {
  return (
    <section className="py-24" aria-labelledby="about-heading">
      <div className="section-container">
        <div className="max-w-3xl mx-auto text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h1 id="about-heading" className="heading-display mb-6">
              About <span className="text-gradient">Gokul E</span>
            </h1>
            <p className="text-lg text-[var(--text-secondary)] leading-relaxed mb-4">
              I&apos;m a <strong className="text-[var(--text-primary)]">Software Development Engineer in Test</strong> with 2.8+ years of experience building scalable, elegant automation frameworks. Currently at <strong className="text-brand-400">Cameo Corporate Services</strong>, where I architected the Playwright + TypeScript + Cucumber BDD suite from scratch.
            </p>
            <p className="text-[var(--text-secondary)] leading-relaxed mb-4">
              My philosophy: <em className="text-[var(--text-primary)]">quality is a feature, not an afterthought.</em> I care deeply about test reliability, execution speed, and making QA a first-class part of the engineering culture.
            </p>
            <p className="text-[var(--text-secondary)] leading-relaxed">
              When I&apos;m not automating things, I write about testing on Medium (20+ articles), solve LeetCode problems (75+ solved), and contribute to open source tooling on GitHub (20+ repositories).
            </p>
          </motion.div>
        </div>

        {/* Core strengths */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {STRENGTHS.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass border border-[var(--border-default)] rounded-2xl p-6 hover:border-brand-500/30 transition-all duration-200 group"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-600/15 border border-brand-500/25 mb-4 group-hover:bg-brand-600/25 transition-colors">
                <s.icon className="h-6 w-6 text-brand-400" aria-hidden />
              </div>
              <h3 className="heading-sm text-[var(--text-primary)] mb-2">{s.title}</h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Personal mission */}
        <motion.blockquote
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 max-w-2xl mx-auto text-center"
        >
          <div className="text-5xl text-brand-500/30 font-serif mb-4" aria-hidden>"</div>
          <p className="text-xl text-[var(--text-primary)] font-medium leading-relaxed italic font-serif mb-4">
            If it works in production, I haven&apos;t tested it yet.
          </p>
          <cite className="text-sm text-[var(--text-muted)] not-italic">— Gokul E, SDET</cite>
        </motion.blockquote>
      </div>
    </section>
  )
}
