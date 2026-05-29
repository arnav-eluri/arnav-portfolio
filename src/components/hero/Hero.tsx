'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { portfolioData } from '@/lib/data'
import { LampContainer } from '@/components/ui/lamp'
import GradientButton from '@/components/ui/GradientButton'

export default function Hero() {
  return (
    <section id="home" className="relative bg-background overflow-hidden">
      {/* Warm-gold Lamp spotlight at the top for premium typographic focus */}
      <LampContainer className="min-h-screen pt-20">
        <motion.div
          initial={{ opacity: 0.5, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            delay: 0.2,
            duration: 0.8,
            ease: 'easeInOut',
          }}
          className="relative z-50 flex flex-col items-center text-center max-w-4xl px-4"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-outline bg-surface-container px-4 py-1.5 text-xs text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
            {portfolioData.tagline}
          </div>

          <h1 className="font-heading text-4xl font-bold leading-tight tracking-tight md:text-6xl lg:text-7xl">
            <span className="gradient-text">{portfolioData.hero.headline}</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-on-background/70 md:text-lg">
            {portfolioData.hero.subheadline}
          </p>

          <div className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-on-background/50">
            {portfolioData.bio}
          </div>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <GradientButton href="#projects">
              {portfolioData.hero.primaryCTA}
              <ArrowRight size={16} />
            </GradientButton>
            <GradientButton href="#contact" variant="secondary">
              {portfolioData.hero.secondaryCTA}
            </GradientButton>
          </div>
        </motion.div>

        {/* Bouncing Chevron down indicator positioned beautifully under the button group */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="relative z-50 mt-12"
        >
          <a href="#projects" className="inline-block transition-colors hover:text-primary">
            <ChevronDown size={24} className="animate-bounce text-primary/40 hover:text-primary" />
          </a>
        </motion.div>
      </LampContainer>
    </section>
  )
}
