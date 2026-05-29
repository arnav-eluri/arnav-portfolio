'use client'

import { motion } from 'framer-motion'

interface GradientButtonProps {
  children: React.ReactNode
  href: string
  variant?: 'primary' | 'secondary'
  className?: string
}

export default function GradientButton({
  children,
  href,
  variant = 'primary',
  className = '',
}: GradientButtonProps) {
  const isPrimary = variant === 'primary'

  return (
    <motion.a
      href={href}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-300 ${
        isPrimary
          ? 'bg-primary text-on-primary hover:bg-secondary hover:shadow-[0_4px_20px_rgba(245,245,220,0.15)]'
          : 'border border-outline text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
      } ${className}`}
    >
      {children}
    </motion.a>
  )
}
