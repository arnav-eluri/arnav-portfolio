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
          className="relative z-50 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl w-full px-4 lg:px-8"
        >
          {/* Left Column: Text Content */}
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left order-2 lg:order-1">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-outline bg-surface-container px-4 py-1.5 text-xs text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
              {portfolioData.tagline}
            </div>

            <h1 className="font-heading text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl xl:text-7xl">
              <span className="gradient-text">{portfolioData.hero.headline}</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-on-background/70 md:text-lg">
              {portfolioData.hero.subheadline}
            </p>

            <div className="mt-4 max-w-2xl text-sm leading-relaxed text-on-background/50">
              {portfolioData.bio}
            </div>

            <div className="mt-8 flex flex-col items-center lg:items-start justify-center gap-4 sm:flex-row">
              <GradientButton href="#projects">
                {portfolioData.hero.primaryCTA}
                <ArrowRight size={16} />
              </GradientButton>
              <GradientButton href="#contact" variant="secondary">
                {portfolioData.hero.secondaryCTA}
              </GradientButton>
            </div>
          </div>

          {/* Right Column: Visuals & Code Snippet */}
          <div className="flex flex-col items-center justify-center order-1 lg:order-2 w-full">
            {/* Elegant Glassmorphic Squircle Frame */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8, ease: 'easeOut' }}
              className="relative mb-12 mt-4 group"
            >
              {/* Soft ambient glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-primary/30 to-blue-500/30 rounded-[2.5rem] blur-xl opacity-70 group-hover:opacity-100 transition duration-1000 group-hover:duration-500" />
              
              {/* Premium Glass Container */}
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-[2.5rem] p-2 bg-surface-container/30 backdrop-blur-md border border-outline/30 shadow-2xl transition-transform duration-700 group-hover:-translate-y-2">
                <div className="w-full h-full rounded-[2.2rem] overflow-hidden bg-background">
                  <img
                    src="/profile.jpeg"
                    alt={portfolioData.name || 'Profile'}
                    className="w-full h-full object-cover object-top scale-100 group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </div>
              </div>
            </motion.div>

            {/* Python Code Snippet Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="w-full max-w-sm p-4 bg-[#2d241d] backdrop-blur-md rounded-xl border border-[#4a3f32] shadow-2xl font-mono text-xs md:text-sm text-left overflow-hidden"
            >
              <div className="flex gap-2 mb-3">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <div className="text-[#d5c4ad] leading-relaxed">
                <p><span className="text-[#a88a6d]">class</span> <span className="text-[#e3d1b8]">Developer</span>:</p>
                <p className="ml-4"><span className="text-[#a88a6d]">def</span> <span className="text-[#e3d1b8]">__init__</span>(<span className="text-[#c09a84]">self</span>):</p>
                <p className="ml-8"><span className="text-[#c09a84]">self</span>.name <span className="text-[#a88a6d]">=</span> <span className="text-[#8c9c82]">"Arnav Eluri"</span></p>
                <p className="ml-8"><span className="text-[#c09a84]">self</span>.age <span className="text-[#a88a6d]">=</span> <span className="text-[#b58c82]">19</span></p>
              </div>
            </motion.div>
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
