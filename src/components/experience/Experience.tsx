'use client'

import { motion } from 'framer-motion'
import { Briefcase, ChevronRight } from 'lucide-react'
import SectionHeading from '@/components/ui/SectionHeading'
import GlassCard from '@/components/ui/GlassCard'
import { portfolioData } from '@/lib/data'

export default function Experience() {
  const experiences = portfolioData.experience

  return (
    <section id="experience" className="px-6 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          title="Experience"
          subtitle="Where I have applied AI and full-stack engineering in practice."
        />

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <GlassCard className="p-6 md:p-10">
                <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <Briefcase size={18} className="text-primary/90" />
                      <h3 className="font-heading text-lg font-semibold text-on-surface">
                        {exp.company}
                      </h3>
                    </div>
                    <p className="mt-1 text-sm text-on-surface-variant/75">{exp.role}</p>
                  </div>
                  <span className="shrink-0 text-xs text-on-surface-variant/50">{exp.period}</span>
                </div>

                <p className="mb-8 text-sm leading-relaxed text-on-surface-variant/80">
                  {exp.description}
                </p>

                {exp.projects && exp.projects.length > 0 && (
                  <div className="space-y-5">
                    {exp.projects.map((proj) => (
                      <div
                        key={proj.name}
                        className="group rounded-2xl border border-border-subtle bg-glass/50 p-4 transition-colors hover:border-border-hover md:p-5"
                      >
                        <div className="flex items-start gap-3">
                          <ChevronRight
                            size={14}
                            className="mt-1 shrink-0 text-secondary/70"
                          />
                          <div>
                            <h4 className="font-heading text-sm font-medium text-on-surface">
                              {proj.name}
                            </h4>
                            <p className="mt-1 text-sm leading-relaxed text-on-surface-variant/65">
                              {proj.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
