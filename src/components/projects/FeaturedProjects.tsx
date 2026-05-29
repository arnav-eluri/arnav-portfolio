'use client'

import { motion } from 'framer-motion'
import {
  Activity,
  UtensilsCrossed,
  Shield,
  ArrowRight,
} from 'lucide-react'
import SectionHeading from '@/components/ui/SectionHeading'
import GlassCard from '@/components/ui/GlassCard'
import { portfolioData } from '@/lib/data'

const projectIcons: Record<string, React.ReactNode> = {
  activity: <Activity size={24} />,
  'utensils-crossed': <UtensilsCrossed size={24} />,
  shield: <Shield size={24} />,
}

export default function FeaturedProjects() {
  return (
    <section id="projects" className="px-6 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          title="Featured Projects"
          subtitle="Selected work that reflects my approach to building intelligent, production-ready systems."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {portfolioData.projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
            >
              <GlassCard className="group flex h-full flex-col p-6 md:p-8">
                <div
                  className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-outline/30 bg-gradient-to-br from-primary/15 via-secondary/5 to-transparent text-primary"
                >
                  <span>{projectIcons[project.icon]}</span>
                </div>

                <h3 className="font-heading text-lg font-semibold text-on-surface">
                  {project.title}
                </h3>
                <p className="mt-1 text-xs text-secondary">{project.subtitle}</p>
                <p className="mt-3 text-sm leading-relaxed text-on-surface-variant/75">
                  {project.description}
                </p>

                <div className="mt-5 flex-1">
                  <p className="mb-3 text-xs font-medium uppercase tracking-wider text-on-surface-variant/45">
                    Highlights
                  </p>
                  <ul className="space-y-2">
                    {project.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2 text-sm text-on-surface-variant/85"
                      >
                        <ArrowRight
                          size={12}
                          className="mt-1 shrink-0 text-primary/70"
                        />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-border-subtle pt-4">
                  <p className="text-xs text-on-surface-variant/50">{project.stack}</p>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
