import { useEffect, useState } from 'react'
import Lenis from 'lenis'
import Loader from '@/components/loader/Loader'
import Navbar from '@/components/navbar/Navbar'
import Hero from '@/components/hero/Hero'
import FeaturedProjects from '@/components/projects/FeaturedProjects'
import Experience from '@/components/experience/Experience'
import Contact from '@/components/contact/Contact'
import TechMarquee from '@/components/marquee/TechMarquee'

export default function App() {
  const [loaderFading, setLoaderFading] = useState(false)
  const [loaderGone, setLoaderGone] = useState(false)

  useEffect(() => {
    // Start fading loader after 2.5s, remove it at 3s
    const fadeTimer = setTimeout(() => setLoaderFading(true), 2500)
    const goneTimer = setTimeout(() => setLoaderGone(true), 3000)
    return () => { clearTimeout(fadeTimer); clearTimeout(goneTimer) }
  }, [])

  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.12, orientation: 'vertical', smoothWheel: true })
    const raf = (t: number) => { lenis.raf(t); requestAnimationFrame(raf) }
    requestAnimationFrame(raf)
    return () => lenis.destroy()
  }, [])

  return (
    <>
      {!loaderGone && <Loader fading={loaderFading} />}
      <Navbar />
      <main>
        <Hero />
        <TechMarquee />
        <FeaturedProjects />
        <Experience />
        <Contact />
      </main>
    </>
  )
}
