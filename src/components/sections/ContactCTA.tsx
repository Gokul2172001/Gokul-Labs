'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Mail, ArrowRight, Sparkles } from 'lucide-react'

export function ContactCTA() {
  return (
    <section className="py-24" aria-labelledby="contact-cta-heading">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative rounded-3xl overflow-hidden glass-strong border border-brand-500/20 p-12 text-center"
        >
          {/* Background glow */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-radial from-brand-600/15 via-transparent to-transparent" aria-hidden />
          <div className="pointer-events-none absolute inset-0 bg-grid opacity-20" aria-hidden />

          <div className="relative z-10">
            <div className="mb-6 flex justify-center">
              <span className="flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-brand-500/30 text-brand-400 text-sm font-medium">
                <Sparkles className="h-4 w-4" aria-hidden />
                Open to Opportunities
              </span>
            </div>

            <h2 id="contact-cta-heading" className="heading-xl text-[var(--text-primary)] mb-4">
              Let&apos;s Build Something{' '}
              <span className="text-gradient">Remarkable</span>
            </h2>

            <p className="text-[var(--text-secondary)] max-w-xl mx-auto mb-10 text-lg leading-relaxed">
              Looking for an SDET who can build automation frameworks from scratch, integrate AI-powered testing, and ship quality at speed? Let&apos;s talk.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold bg-brand-600 hover:bg-brand-500 text-white shadow-glow-md transition-all duration-200 hover:scale-105"
              >
                <Mail className="h-5 w-5" aria-hidden />
                Get In Touch
              </Link>
              <Link
                href="/resume"
                className="flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold glass border border-[var(--border-strong)] text-[var(--text-primary)] hover:bg-white/5 transition-all duration-200 hover:scale-105"
              >
                View Resume <ArrowRight className="h-5 w-5" aria-hidden />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
