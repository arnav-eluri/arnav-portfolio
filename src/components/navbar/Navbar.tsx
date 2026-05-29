'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Download } from 'lucide-react'

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width={18} height={18}>
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
  </svg>
)

const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width={18} height={18}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
)
import { portfolioData } from '@/lib/data'

const iconMap: Record<string, React.ReactNode> = {
  github: <GithubIcon />,
  linkedin: <LinkedinIcon />,
  download: <Download size={18} />,
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        }
      },
      { rootMargin: '-40% 0px -55% 0px' }
    )

    const sections = document.querySelectorAll('section[id]')
    sections.forEach((s) => observer.observe(s))

    return () => {
      window.removeEventListener('scroll', onScroll)
      sections.forEach((s) => observer.unobserve(s))
    }
  }, [])

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-border-subtle bg-background/80 backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto grid grid-cols-2 md:grid-cols-3 max-w-7xl items-center px-6 py-4 md:px-10">
        {/* Left: Brand logo */}
        <div className="flex justify-start">
          <a
            href="#home"
            className="font-heading text-xl md:text-2xl font-bold tracking-tight text-on-background"
          >
            Arnav Eluri<span className="text-primary">.</span>
          </a>
        </div>

        {/* Center: Nav links */}
        <div className="hidden justify-center items-center gap-8 md:flex">
          {portfolioData.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm tracking-wide transition-colors ${
                activeSection === link.href.slice(1)
                  ? 'text-primary'
                  : 'text-on-surface-variant/60 hover:text-primary'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right: Social icons & Mobile button */}
        <div className="flex justify-end items-center gap-3">
          <div className="hidden items-center gap-3 md:flex">
            {portfolioData.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.label !== 'Resume' ? '_blank' : undefined}
                rel={social.label !== 'Resume' ? 'noopener noreferrer' : undefined}
                download={social.label === 'Resume'}
                aria-label={social.label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border-subtle text-on-surface-variant/60 transition-all hover:border-primary/40 hover:text-primary hover:shadow-[0_0_12px_rgba(245,245,220,0.15)]"
              >
                {iconMap[social.icon]}
              </a>
            ))}
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex items-center justify-center md:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X size={20} className="text-white/70" />
            ) : (
              <Menu size={20} className="text-white/70" />
            )}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="border-t border-border-subtle bg-background/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-2 px-6 py-6">
              {portfolioData.navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-2 text-sm text-on-surface-variant/60 transition-colors hover:text-primary"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-4 flex gap-3 border-t border-border-subtle pt-4">
                {portfolioData.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.label !== 'Resume' ? '_blank' : undefined}
                    rel={social.label !== 'Resume' ? 'noopener noreferrer' : undefined}
                    download={social.label === 'Resume'}
                    aria-label={social.label}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-border-subtle text-on-surface-variant/65 transition-all hover:border-primary/30 hover:text-primary"
                  >
                    {iconMap[social.icon]}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
