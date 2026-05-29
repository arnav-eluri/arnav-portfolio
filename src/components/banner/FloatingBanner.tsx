'use client'

import { motion } from 'framer-motion'
import { portfolioData } from '@/lib/data'

export default function FloatingBanner() {
  return (
    <section className="px-6 py-12 md:px-10 md:py-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-6xl overflow-hidden rounded-3xl border border-outline/30 bg-gradient-to-r from-surface-container-low via-surface-container to-surface-container-high"
      >
        <motion.div
          animate={{ y: [-4, 4, -4] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="px-8 py-10 md:px-14 md:py-14"
        >
          <h2 className="font-heading text-2xl font-semibold tracking-tight text-on-surface md:text-3xl lg:text-4xl">
            <span className="gradient-text">{portfolioData.banner.title}</span>
          </h2>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-on-surface-variant/75 md:text-base">
            {portfolioData.banner.description}
          </p>
        </motion.div>
      </motion.div>
    </section>
  )
}
