import { useEffect, useRef } from 'react'

interface LoaderProps { fading: boolean }

const PATH = "M63,37c-6.7-4-4-27-13-27s-6.3,23-13,27-27,4-27,13,20.3,9,27,13,4,27,13,27,6.3-23,13-27,27-4,27-13-20.3-9-27-13Z"

// Keyframes mirroring the original flowe-one/two/three CSS animations
const KF = [
  // star 1: straight vertical drop
  [
    { p: 0,    scale: 0.5,  tx: 0,    ty: -200, rz: 0,   op: 0 },
    { p: 0.25, scale: 0.75, tx: 0,    ty: -100, rz: 0,   op: 1 },
    { p: 0.5,  scale: 1,    tx: 0,    ty: 0,    rz: 0,   op: 1 },
    { p: 0.75, scale: 0.5,  tx: 0,    ty: 50,   rz: 0,   op: 1 },
    { p: 1,    scale: 0,    tx: 0,    ty: 100,  rz: 0,   op: 0 },
  ],
  // star 2: top-left drift
  [
    { p: 0,    scale: 0.5,  tx: -100, ty: -200, rz: -10, op: 0 },
    { p: 0.25, scale: 1,    tx: -50,  ty: -100, rz: -5,  op: 1 },
    { p: 0.5,  scale: 1,    tx: -25,  ty: 0,    rz: 0,   op: 1 },
    { p: 0.75, scale: 0.5,  tx: 0,    ty: 50,   rz: 5,   op: 1 },
    { p: 1,    scale: 0,    tx: 25,   ty: 100,  rz: 10,  op: 0 },
  ],
  // star 3: top-right drift
  [
    { p: 0,    scale: 0.5,  tx: 100,  ty: -200, rz: 10,  op: 0 },
    { p: 0.25, scale: 1,    tx: 50,   ty: -100, rz: 5,   op: 1 },
    { p: 0.5,  scale: 1,    tx: 25,   ty: 0,    rz: 0,   op: 1 },
    { p: 0.75, scale: 0.5,  tx: 0,    ty: 50,   rz: -5,  op: 1 },
    { p: 1,    scale: 0,    tx: -25,  ty: 100,  rz: -10, op: 0 },
  ],
] as const

type KFEntry = { p: number; scale: number; tx: number; ty: number; rz: number; op: number }

function sample(kfs: readonly KFEntry[], progress: number) {
  let i = 0
  while (i < kfs.length - 2 && kfs[i + 1].p <= progress) i++
  const a = kfs[i], b = kfs[i + 1]
  const t = b.p === a.p ? 1 : (progress - a.p) / (b.p - a.p)
  const lerp = (x: number, y: number) => x + (y - x) * t
  return {
    scale: lerp(a.scale, b.scale),
    tx: lerp(a.tx, b.tx),
    ty: lerp(a.ty, b.ty),
    rz: lerp(a.rz, b.rz),
    op: lerp(a.op, b.op),
  }
}

function PegtopSVG({ prefix }: { prefix: string }) {
  const g1 = `${prefix}-g1`, g2 = `${prefix}-g2`, g3 = `${prefix}-g3`
  const g4 = `${prefix}-g4`, g5 = `${prefix}-g5`
  const shine = `${prefix}-shine`, mask = `${prefix}-mask`
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="60" height="60"
      style={{ display: 'block', filter: `drop-shadow(0 0 10px rgba(255,255,255,0.15))` }}>
      <defs>
        <filter id={shine}><feGaussianBlur stdDeviation="3" /></filter>
        <mask id={mask}>
          <path d={PATH} fill="white" />
        </mask>
        <radialGradient id={g1} cx="50" cy="66" fx="50" fy="66" r="30"
          gradientTransform="translate(0 35) scale(1 0.5)" gradientUnits="userSpaceOnUse">
          <stop offset="0%"   stopColor="black" stopOpacity="0.3" />
          <stop offset="50%"  stopColor="black" stopOpacity="0.1" />
          <stop offset="100%" stopColor="black" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={g2} cx="55" cy="20" fx="55" fy="20" r="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%"   stopColor="white" stopOpacity="0.3" />
          <stop offset="50%"  stopColor="white" stopOpacity="0.1" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={g3} cx="85" cy="50" fx="85" fy="50" r="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%"   stopColor="white" stopOpacity="0.3" />
          <stop offset="50%"  stopColor="white" stopOpacity="0.1" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={g4} cx="50" cy="58" fx="50" fy="58" r="60"
          gradientTransform="translate(0 47) scale(1 0.2)" gradientUnits="userSpaceOnUse">
          <stop offset="0%"   stopColor="white" stopOpacity="0.3" />
          <stop offset="50%"  stopColor="white" stopOpacity="0.1" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={g5} x1="50" y1="90" x2="50" y2="10" gradientUnits="userSpaceOnUse">
          <stop offset="0%"  stopColor="black" stopOpacity="0.2" />
          <stop offset="40%" stopColor="black" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g>
        <path d={PATH} fill="#ffffff" />
        <path d={PATH} fill={`url(#${g1})`} />
        <path d={PATH} fill="none" stroke="white" opacity="0.3" strokeWidth="3"
          filter={`url(#${shine})`} mask={`url(#${mask})`} />
        <path d={PATH} fill={`url(#${g2})`} />
        <path d={PATH} fill={`url(#${g3})`} />
        <path d={PATH} fill={`url(#${g4})`} />
        <path d={PATH} fill={`url(#${g5})`} />
      </g>
    </svg>
  )
}

// Star delays in seconds (matching original animation-delay: 0s, 0.3s, 0.6s)
const DELAYS = [0, 0.3, 0.6]
const DURATION = 1 // 1s per cycle, same as original

export default function Loader({ fading }: LoaderProps) {
  const refs = [
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
  ]
  const rafRef = useRef(0)
  const startRef = useRef<number | null>(null)

  useEffect(() => {
    const tick = (now: number) => {
      if (startRef.current === null) startRef.current = now
      const elapsed = (now - startRef.current) / 1000 // seconds

      DELAYS.forEach((delay, i) => {
        const el = refs[i].current
        if (!el) return
        // Positive modulo so negative (pre-delay) wraps correctly
        const progress = ((elapsed - delay) % DURATION + DURATION) % DURATION / DURATION
        const { scale, tx, ty, rz, op } = sample(KF[i], progress)
        el.style.transform = `translateX(${tx}px) translateY(${ty}px) rotateZ(${rz}deg) scale(${scale})`
        el.style.opacity = String(op)
      })

      rafRef.current = requestAnimationFrame(tick)
    }

    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [])

  return (
    <div style={{
      position: 'fixed', inset: 0, background: '#000',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 9999,
      opacity: fading ? 0 : 1,
      transition: 'opacity 0.5s ease-out',
      pointerEvents: fading ? 'none' : 'all',
    }}>
      <div style={{ position: 'relative', width: 60, height: 60 }}>
        {(['one', 'two', 'three'] as const).map((id, i) => (
          <div key={id} ref={refs[i]} style={{
            position: 'absolute', top: 0, left: 0,
            opacity: 0,
            willChange: 'transform, opacity',
          }}>
            <PegtopSVG prefix={`pt-${id}`} />
          </div>
        ))}
      </div>
    </div>
  )
}
