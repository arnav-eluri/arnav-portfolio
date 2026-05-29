'use client'

import { motion } from 'framer-motion'
import { GraduationCap, BookOpen, Users } from 'lucide-react'
import SectionHeading from '@/components/ui/SectionHeading'
import GlassCard from '@/components/ui/GlassCard'
import { portfolioData } from '@/lib/data'

export default function Education() {
  const edu = portfolioData.education

  return (
    <section className="px-6 py-12 md:px-10 md:py-16">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
        >
          <GlassCard className="p-6 md:p-10">
            <div className="mb-6 flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-outline/35 bg-gradient-to-br from-primary/15 to-secondary/5">
                <GraduationCap size={22} className="text-primary" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-semibold text-on-surface">
                  {edu.institution}
                </h3>
                <p className="mt-1 text-sm text-on-surface-variant/75">{edu.degree}</p>
                <p className="mt-0.5 text-xs text-secondary">
                  SGPA: {edu.gpa}
                </p>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <div className="mb-3 flex items-center gap-2 text-sm text-on-surface-variant/70">
                  <BookOpen size={14} className="text-primary/75" />
                  <span className="text-xs font-medium uppercase tracking-wider text-on-surface-variant/45">
                    Coursework
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {edu.coursework.map((c) => (
                    <span
                      key={c}
                      className="rounded-lg border border-border-subtle bg-glass px-3 py-1.5 text-xs text-on-surface-variant/85"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-3 flex items-center gap-2 text-sm text-on-surface-variant/70">
                  <Users size={14} className="text-primary/75" />
                  <span className="text-xs font-medium uppercase tracking-wider text-on-surface-variant/45">
                    Involvement
                  </span>
                </div>
                <ul className="space-y-2">
                  {edu.involvements.map((inv) => (
                    <li
                      key={inv}
                      className="flex items-center gap-2 text-sm text-on-surface-variant/75"
                    >
                      <span className="h-1 w-1 rounded-full bg-primary/60" />
                      {inv}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  )
}
