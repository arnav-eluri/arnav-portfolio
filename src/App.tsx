import { useEffect } from 'react'
import Lenis from 'lenis'
import Navbar from '@/components/navbar/Navbar'
import Hero from '@/components/hero/Hero'
import StatsStrip from '@/components/stats-strip/StatsStrip'
import FloatingBanner from '@/components/banner/FloatingBanner'
import FeaturedProjects from '@/components/projects/FeaturedProjects'
import Experience from '@/components/experience/Experience'
import Skills from '@/components/skills/Skills'
import About from '@/components/about/About'
import Education from '@/components/education/Education'
import Blog from '@/components/blog/Blog'
import Contact from '@/components/contact/Contact'

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.07,
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.0,
    })

    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    return () => {
      lenis.destroy()
    }
  }, [])

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <FloatingBanner />
        <FeaturedProjects />
        <Experience />
        <Skills />
        <About />
        <Education />
        <Blog />
        <Contact />
      </main>
      <footer className="border-t border-border-subtle px-6 py-8 md:px-10 bg-surface-container-lowest/30">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-center text-xs text-on-surface-variant/35 md:flex-row md:text-left">
          <p>&copy; {new Date().getFullYear()} Arnav Eluri.</p>
          <p>
            <a
              href="https://github.com/arnav-eluri"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-primary"
            >
              GitHub
            </a>
            <span className="mx-2">·</span>
            <a
              href="https://linkedin.com/in/arnav-eluri"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-primary"
            >
              LinkedIn
            </a>
          </p>
        </div>
      </footer>
    </>
  )
}
