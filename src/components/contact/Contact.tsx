'use client'

import { motion } from 'framer-motion'
import { Mail, Globe, ArrowRight, MessageSquare } from 'lucide-react'

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width={14} height={14}>
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
  </svg>
)

const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width={14} height={14}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
)
import SectionHeading from '@/components/ui/SectionHeading'
import GlassCard from '@/components/ui/GlassCard'
import GradientButton from '@/components/ui/GradientButton'
import { portfolioData } from '@/lib/data'

export default function Contact() {
  const c = portfolioData.contact

  return (
    <section id="contact" className="px-6 py-10 md:px-10 md:py-16">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-6xl text-center"
        >
          <GlassCard className="py-8 md:py-12 px-4 sm:px-8 md:px-12">
            <div className="mb-8 flex flex-col items-center justify-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-outline/35 bg-gradient-to-br from-primary/15 to-secondary/5">
                <MessageSquare size={28} className="text-primary" />
              </div>
              <div>
                <h2 className="font-heading text-2xl md:text-3xl font-semibold tracking-tight text-on-surface">
                  Get in Touch
                </h2>
                <p className="mt-2 text-sm md:text-base text-on-surface-variant/75">
                  Let&apos;s build something impactful.
                </p>
              </div>
            </div>

            <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
              <a
                href={`mailto:${c.email}`}
                className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border-subtle bg-glass/20 py-8 px-4 text-center transition-all duration-300 hover:border-primary/20 hover:bg-glass/30 hover:scale-[1.02] group"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/5 text-on-surface-variant/60 group-hover:bg-primary/10 group-hover:text-primary transition-all shadow-[0_0_15px_rgba(245,245,220,0.02)]">
                  <Mail size={20} />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant/40">Email</span>
                <span className="text-xs text-on-surface-variant/80 font-mono break-all">{c.email}</span>
              </a>
              
              <a
                href={`https://${c.github}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border-subtle bg-glass/20 py-8 px-4 text-center transition-all duration-300 hover:border-primary/20 hover:bg-glass/30 hover:scale-[1.02] group"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/5 text-on-surface-variant/60 group-hover:bg-primary/10 group-hover:text-primary transition-all shadow-[0_0_15px_rgba(245,245,220,0.02)]">
                  <GithubIcon />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant/40">GitHub</span>
                <span className="text-xs text-on-surface-variant/80 font-mono break-all">{c.github}</span>
              </a>
              
              <a
                href={`https://${c.linkedin}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border-subtle bg-glass/20 py-8 px-4 text-center transition-all duration-300 hover:border-primary/20 hover:bg-glass/30 hover:scale-[1.02] group"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/5 text-on-surface-variant/60 group-hover:bg-primary/10 group-hover:text-primary transition-all shadow-[0_0_15px_rgba(245,245,220,0.02)]">
                  <LinkedinIcon />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant/40">LinkedIn</span>
                <span className="text-xs text-on-surface-variant/80 font-mono break-all">{c.linkedin}</span>
              </a>
              
              <a
                href={`https://${c.portfolio}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border-subtle bg-glass/20 py-8 px-4 text-center transition-all duration-300 hover:border-primary/20 hover:bg-glass/30 hover:scale-[1.02] group"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/5 text-on-surface-variant/60 group-hover:bg-primary/10 group-hover:text-primary transition-all shadow-[0_0_15px_rgba(245,245,220,0.02)]">
                  <Globe size={20} />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant/40">Portfolio</span>
                <span className="text-xs text-on-surface-variant/80 font-mono break-all">{c.portfolio}</span>
              </a>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  )
}
