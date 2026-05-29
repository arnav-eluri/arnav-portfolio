'use client'

import { motion } from 'framer-motion'

interface GlassCardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
}

export default function GlassCard({ children, className = '', hover = true }: GlassCardProps) {
  return (
    <motion.div
      whileHover={hover ? { y: -4, borderColor: 'var(--color-outline)' } : undefined}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={`rounded-3xl border border-border-subtle bg-glass backdrop-blur-sm ${className}`}
    >
      {children}
    </motion.div>
  )
}
