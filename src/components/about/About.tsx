'use client'

import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import SectionHeading from '@/components/ui/SectionHeading'
import GlassCard from '@/components/ui/GlassCard'
import { portfolioData } from '@/lib/data'

export default function About() {
  return (
    <section id="about" className="px-6 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          title="About Me"
          subtitle="The thinking behind my work."
        />

        <div className="grid gap-6 md:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
            className="md:col-span-3"
          >
            <GlassCard className="p-6 md:p-8">
              {portfolioData.about.paragraphs.map((p, i) => (
                <p
                  key={i}
                  className="text-sm leading-relaxed text-on-surface-variant/80 md:text-base"
                >
                  {p}
                </p>
              ))}
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ delay: 0.15, duration: 0.5 }}
            className="md:col-span-2"
          >
            <GlassCard className="h-full p-6 md:p-8">
              <h3 className="mb-4 flex items-center gap-2 font-heading text-sm font-semibold text-on-surface">
                <Sparkles size={16} className="text-primary" />
                Currently exploring
              </h3>
              <ul className="space-y-3">
                {portfolioData.about.explorations.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm text-on-surface-variant/75"
                  >
                    <span className="h-1 w-1 rounded-full bg-primary/60" />
                    {item}
                  </li>
                ))}
              </ul>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
