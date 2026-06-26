'use client'

import { motion } from 'framer-motion'
import { Calendar, Clock, ArrowUpRight } from 'lucide-react'
import SectionHeading from '@/components/ui/SectionHeading'
import GlassCard from '@/components/ui/GlassCard'
import { portfolioData } from '@/lib/data'

export default function Blog() {
  const posts = portfolioData.posts || []

  if (posts.length === 0) return null

  return (
    <section id="blog" className="px-6 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          title="Technical Writing"
          subtitle="Thoughts, tutorials, and research notes on building intelligent software."
        />

        <div className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-8 -mx-6 px-6 md:-mx-10 md:px-10 scroll-smooth scroll-p-6 md:scroll-p-10 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {posts.map((post, i) => (
            <motion.div
              key={post.title}
              className="shrink-0 w-[85vw] sm:w-[350px] md:w-[400px] snap-start flex"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
            >
              <GlassCard className="group flex h-full flex-col p-6 md:p-8 justify-between hover:border-primary/30 transition-all">
                <div>
                  {/* Category & Stats Header */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="rounded-lg border border-outline/30 bg-surface px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary">
                      {post.category}
                    </span>
                    <div className="flex items-center gap-3 text-[10px] text-on-surface-variant/50">
                      <span className="flex items-center gap-1">
                        <Calendar size={10} />
                        {post.date}
                      </span>
                    </div>
                  </div>

                  {/* Title & Description */}
                  <h3 className="font-heading text-lg font-semibold text-on-surface group-hover:text-primary transition-colors duration-300 leading-snug">
                    {post.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-on-surface-variant/75">
                    {post.description}
                  </p>

                  {post.highlights && (
                    <div className="mt-4 space-y-2">
                      {post.highlights.map((h) => (
                        <div key={h} className="flex items-start gap-1.5 text-xs text-on-surface-variant/65">
                          <span className="h-1 w-1 rounded-full bg-primary/60 mt-1.5 shrink-0" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {post.stack && (
                    <div className="mt-4 border-t border-border-subtle/30 pt-3">
                      <span className="text-[10px] uppercase tracking-wider text-on-surface-variant/40">{post.stack}</span>
                    </div>
                  )}
                </div>

                {/* Footer details */}
                <div className="mt-6 border-t border-border-subtle pt-4 flex items-center justify-between">
                  <span className="flex items-center gap-1 text-xs text-on-surface-variant/40">
                    <Clock size={11} />
                    {post.readTime}
                  </span>
                  <a
                    href={post.href}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-primary/80 transition-colors group-hover:text-primary group-hover:underline"
                  >
                    Read Note
                    <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </GlassCard>
            </motion.div>
          ))}
          {/* Spacer for proper trailing padding on mobile */}
          <div className="shrink-0 w-1 md:w-4" aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}
