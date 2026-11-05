import {
  motion,
  useTransform,
  useReducedMotion,
  useMotionValue,
  useSpring,
  type MotionValue,
} from "framer-motion"
import { useEffect, useRef, useState } from "react"

const CARDS = [
  { label: "Cool",      sub: "Vibes",      img: "/crimson-cool.png" },
  { label: "Excited",   sub: "About Code", img: "/crimson-excited.png" },
  { label: "Happy",     sub: "To Build",   img: "/crimson-happy.png" },
  { label: "Lol",       sub: "Debugging",  img: "/crimson-lol.png" },
  { label: "Love",      sub: "AI",         img: "/crimson-love.png" },
  { label: "Shy",       sub: "But Here",   img: "/crimson-shy.png" },
  { label: "Sleepy",    sub: "Still Ships",img: "/crimson-sleepy.png" },
  { label: "Surprised", sub: "It Worked",  img: "/crimson-surprised.png" },
  { label: "Wink",      sub: "Let's Go",   img: "/crimson-wink.png" },
]

interface CardData {
  label: string
  sub: string
  img: string
  angleCos: number
  angleSin: number
  radiusFactorX: number
  radiusFactorY: number
  rotationZ: number
  index: number
}

const TUNNEL_CARDS: CardData[] = CARDS.map((c, i) => {
  const a = i * 137.5 * (Math.PI / 180)
  return {
    ...c,
    angleCos: Math.cos(a),
    angleSin: Math.sin(a),
    radiusFactorX: 0.28 + (i % 3) * 0.08,
    radiusFactorY: 0.26 + (i % 2) * 0.09,
    rotationZ: (i % 2 === 0 ? 1 : -1) * (3 + (i % 5) * 2),
    index: i,
  }
})

const SPRING = { stiffness: 60, damping: 25, mass: 0.5 }

interface Stage { width: number; height: number; isMobile: boolean }

function useCameraParallax(enabled: boolean) {
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const x = useSpring(rawX, SPRING)
  const y = useSpring(rawY, SPRING)
  useEffect(() => {
    if (!enabled) return
    const onMove = (e: PointerEvent) => {
      rawX.set((e.clientX / window.innerWidth - 0.5) * 2)
      rawY.set((e.clientY / window.innerHeight - 0.5) * 2)
    }
    window.addEventListener("pointermove", onMove, { passive: true })
    return () => window.removeEventListener("pointermove", onMove)
  }, [enabled, rawX, rawY])
  return { x, y }
}

function TunnelCard({
  card, progress, pointer, total, stage,
}: {
  card: CardData
  progress: MotionValue<number>
  pointer: { x: MotionValue<number>; y: MotionValue<number> }
  total: number
  stage: Stage
}) {
  const span = 0.55
  const start = (card.index / total) * (1 - span)
  const end = start + span
  const local = useTransform(progress, [start, end], [0, 1])
  const farZ = stage.isMobile ? -1200 : -1700
  const nearZ = stage.isMobile ? 350 : 500
  const z = useTransform(local, [0, 1], [farZ, nearZ])
  const opacity = useTransform(local, [0, 0.18, 0.82, 0.98], [0, 1, 1, 0])
  const w = stage.isMobile
    ? Math.max(130, Math.min(180, stage.width * 0.38))
    : Math.max(160, Math.min(240, stage.width * 0.16))
  const baseX = card.angleCos * (stage.width * card.radiusFactorX)
  const baseY = card.angleSin * (stage.height * card.radiusFactorY)
  const pan = stage.isMobile ? 20 : 45
  const transform = useTransform(
    [z, pointer.x, pointer.y],
    ([cz, px, py]: number[]) =>
      `translate3d(calc(-50% + ${baseX - px * pan}px), calc(-50% + ${baseY - py * pan}px), ${cz}px) rotateZ(${card.rotationZ}deg)`
  )
  return (
    <motion.div
      style={{ width: w, transform, opacity, zIndex: card.index + 1 }}
      className="pointer-events-auto absolute left-1/2 top-1/2 will-change-transform select-none"
    >
      <div
        style={{ background: 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        className="relative overflow-hidden rounded-2xl"
      >
        <img
          src={card.img}
          alt={card.label}
          style={{ width: '100%', height: 'auto', display: 'block', objectFit: 'contain', opacity: 0.35 }}
          draggable={false}
        />
      </div>
    </motion.div>
  )
}

export default function PerspectiveTunnelHero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const [stage, setStage] = useState<Stage>({ width: 1440, height: 900, isMobile: false })

  useEffect(() => {
    const update = () => setStage({
      width: window.innerWidth,
      height: window.innerHeight,
      isMobile: window.innerWidth < 768,
    })
    update()
    window.addEventListener("resize", update)
    return () => window.removeEventListener("resize", update)
  }, [])

  const rawProgress = useMotionValue(0)
  const smoothProgress = useSpring(rawProgress, { stiffness: 80, damping: 30, restDelta: 0.0001 })

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const onWheel = (e: WheelEvent) => {
      const current = rawProgress.get()
      const goingDown = e.deltaY > 0
      const goingUp   = e.deltaY < 0
      // Only consume while tunnel is in progress; let scroll through once done
      if ((goingDown && current < 1) || (goingUp && current > 0)) {
        e.preventDefault()
        e.stopPropagation() // prevent Lenis from also handling it
        rawProgress.set(Math.min(1, Math.max(0, current + e.deltaY * 0.0008)))
      }
    }
    el.addEventListener("wheel", onWheel, { passive: false })

    // Touch support for mobile swipe-through tunnel
    let touchStartY = 0
    const onTouchStart = (e: TouchEvent) => { touchStartY = e.touches[0].clientY }
    const onTouchMove = (e: TouchEvent) => {
      const dy = touchStartY - e.touches[0].clientY
      const current = rawProgress.get()
      if ((dy > 0 && current < 1) || (dy < 0 && current > 0)) {
        e.preventDefault()
        e.stopPropagation()
        rawProgress.set(Math.min(1, Math.max(0, current + dy * 0.004)))
        touchStartY = e.touches[0].clientY
      }
    }
    el.addEventListener("touchstart", onTouchStart, { passive: false })
    el.addEventListener("touchmove",  onTouchMove,  { passive: false })

    return () => {
      el.removeEventListener("wheel", onWheel)
      el.removeEventListener("touchstart", onTouchStart)
      el.removeEventListener("touchmove",  onTouchMove)
    }
  }, [rawProgress])

  const pointer = useCameraParallax(!reduce)

  const nameScale   = useTransform(smoothProgress, [0, 0.5, 1], [0.65, 1, 1.4])
  const nameOpacity = useTransform(smoothProgress, [0, 0.1, 0.85, 1], [0.2, 1, 1, 0])
  const promptOpacity = useTransform(smoothProgress, [0, 0.12], [1, 0])

  return (
    <div
      ref={containerRef}
      id="hero"
      className="relative overflow-hidden select-none flex items-center justify-center"
      style={{
        minHeight: '100vh',
        width: '100%',
        perspective: stage.isMobile ? "900px" : "1200px",
        transformStyle: "preserve-3d",
      }}
    >
      {/* Radial glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(ellipse 60% 60% at 50% 50%, rgba(255,255,255,0.04) 0%, transparent 70%)' }}
      />

      {/* Name hero */}
      <motion.div
        style={{ scale: nameScale, opacity: nameOpacity }}
        className="pointer-events-none z-10 flex flex-col items-center text-center px-6"
      >
        <p style={{ fontFamily: 'var(--font-body)', fontSize: 11, letterSpacing: '0.25em', textTransform: 'uppercase', color: '#555', marginBottom: 16 }}>
          AI Engineer · Backend Developer
        </p>
        <h1 style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 'clamp(44px, 12vw, 120px)',
          lineHeight: 0.95,
          letterSpacing: '0.03em',
          textTransform: 'uppercase',
          color: '#f5f5f5',
          textShadow: '0 0 60px rgba(255,255,255,0.12)',
        }}>
          Arnav<br />Eluri
        </h1>
        <div style={{ width: 36, height: 1, background: '#2a2a2a', margin: '20px auto 16px' }} />
        <p style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: '#555', letterSpacing: '0.02em', maxWidth: 300, lineHeight: 1.65, padding: '0 8px' }}>
          Undergraduate at REVA University · building LLM-powered workflows &amp; autonomous agents
        </p>
        <div style={{ display: 'flex', gap: 10, marginTop: 28, flexWrap: 'wrap', justifyContent: 'center', padding: '0 16px' }}>
          <a href="#projects" style={{
            fontFamily: 'var(--font-body)', fontSize: 12, color: '#000',
            background: '#fff', padding: '10px 22px', textDecoration: 'none',
            letterSpacing: '0.08em', textTransform: 'uppercase',
          }}>
            View Work ↓
          </a>
          <a href="https://github.com/arnav-eluri" target="_blank" rel="noopener noreferrer" style={{
            fontFamily: 'var(--font-body)', fontSize: 12, color: '#888',
            border: '1px solid #2a2a2a', padding: '10px 22px', textDecoration: 'none',
            letterSpacing: '0.08em', textTransform: 'uppercase',
          }}>
            GitHub ↗
          </a>
        </div>
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        style={{ opacity: promptOpacity }}
        className="pointer-events-none absolute bottom-8 z-20 flex flex-col items-center gap-2"
      >
        <span style={{ fontFamily: 'var(--font-body)', fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--dim)' }}>
          Scroll to explore
        </span>
        <div style={{ width: 1, height: 24, background: 'linear-gradient(to bottom, #fff, transparent)' }} />
      </motion.div>

      {/* 3-D tunnel cards */}
      <div className="absolute inset-0 pointer-events-none" style={{ transformStyle: "preserve-3d" }}>
        {TUNNEL_CARDS.map((card, i) => (
          <TunnelCard key={i} card={card} progress={smoothProgress} pointer={pointer} total={TUNNEL_CARDS.length} stage={stage} />
        ))}
      </div>
    </div>
  )
}
