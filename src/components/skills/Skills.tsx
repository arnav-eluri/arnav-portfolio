'use client'

import { motion } from 'framer-motion'
import SectionHeading from '@/components/ui/SectionHeading'
import GlassCard from '@/components/ui/GlassCard'
import { portfolioData } from '@/lib/data'

const categoryColors = [
  'from-surface-container-high/60 to-surface-container/30',
  'from-surface-container-highest/50 to-surface-container-low/20',
  'from-primary/10 to-surface-container/20',
  'from-surface-container-highest/60 to-surface-container-low/30',
]

export default function Skills() {
  return (
    <section id="skills" className="px-6 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          title="Skills & Tools"
          subtitle="Technologies and disciplines I work with regularly."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {portfolioData.skillCategories.map((cat, i) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <GlassCard
                hover={false}
                className={`h-full bg-gradient-to-b ${categoryColors[i]} p-6`}
              >
                <h3 className="font-heading text-sm font-semibold text-on-surface">
                  {cat.category}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-border-subtle bg-glass px-3 py-1.5 text-xs text-on-surface-variant/85 transition-colors hover:border-primary/30 hover:text-primary"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
