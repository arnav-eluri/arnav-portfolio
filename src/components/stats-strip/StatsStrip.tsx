'use client'

import { motion } from 'framer-motion'
import { portfolioData } from '@/lib/data'

export default function StatsStrip() {
  return (
    <section className="px-6 py-16 md:px-10 md:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {portfolioData.stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="rounded-3xl border border-border-subtle bg-glass p-6 text-center backdrop-blur-sm transition-colors hover:border-border-hover md:p-8"
            >
              <div className="font-heading text-2xl font-bold tracking-tight text-on-surface md:text-3xl lg:text-4xl">
                <span className="gradient-text">{stat.value}</span>
              </div>
              <div className="mt-1 text-xs text-on-surface-variant/60 md:text-sm">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
