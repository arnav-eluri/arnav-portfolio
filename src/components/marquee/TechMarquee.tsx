import { useEffect, useRef } from 'react'

const BASE = 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons'

const ROW1 = [
  { name: 'Python',       icon: `${BASE}/python/python-original.svg` },
  { name: 'Java',         icon: `${BASE}/java/java-original.svg` },
  { name: 'PyTorch',      icon: `${BASE}/pytorch/pytorch-original.svg` },
  { name: 'TensorFlow',   icon: `${BASE}/tensorflow/tensorflow-original.svg` },
  { name: 'scikit-learn', icon: `${BASE}/scikitlearn/scikitlearn-original.svg` },
  { name: 'OpenCV',       icon: `${BASE}/opencv/opencv-original.svg` },
  { name: 'Pandas',       icon: `${BASE}/pandas/pandas-original.svg` },
  { name: 'LangGraph',    icon: null },
  { name: 'CrewAI',       icon: null },
  { name: 'Ollama',       icon: null },
]

const ROW2 = [
  { name: 'FastAPI',    icon: `${BASE}/fastapi/fastapi-original.svg` },
  { name: 'Flask',      icon: `${BASE}/flask/flask-original.svg` },
  { name: 'Docker',     icon: `${BASE}/docker/docker-original.svg` },
  { name: 'Git',        icon: `${BASE}/git/git-original.svg` },
  { name: 'Azure',      icon: `${BASE}/azure/azure-original.svg` },
  { name: 'PostgreSQL', icon: `${BASE}/postgresql/postgresql-original.svg` },
  { name: 'Linux',      icon: `${BASE}/linux/linux-original.svg` },
  { name: 'C',          icon: `${BASE}/c/c-original.svg` },
  { name: 'GitHub',     icon: `${BASE}/github/github-original.svg` },
]

function Item({ name, icon }: { name: string; icon: string | null }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '0 32px', flexShrink: 0 }}>
      {icon ? (
        <img
          src={icon}
          alt={name}
          width={20}
          height={20}
          style={{ filter: 'grayscale(1) brightness(10)', opacity: 0.55, flexShrink: 0 }}
        />
      ) : (
        <span style={{
          width: 20, height: 20, display: 'flex', alignItems: 'center',
          justifyContent: 'center', fontFamily: 'var(--font-heading)',
          fontSize: 10, color: '#444', flexShrink: 0,
        }}>
          {name[0]}
        </span>
      )}
      <span style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: '#555', letterSpacing: '0.03em', whiteSpace: 'nowrap' }}>
        {name}
      </span>
    </div>
  )
}

function Track({ items, speed = 0.7, reverse }: { items: typeof ROW1; speed?: number; reverse?: boolean }) {
  const trackRef = useRef<HTMLDivElement>(null)
  const posRef   = useRef(0)
  const rafRef   = useRef(0)

  // 4 copies — loop resets every 1/4 of total width, giving plenty of seamless buffer
  const copies = [...items, ...items, ...items, ...items]

  useEffect(() => {
    const el = trackRef.current
    if (!el) return

    let unit = 0

    const measure = () => {
      // unit = width of ONE copy of the item list
      unit = el.scrollWidth / 4
      if (reverse) posRef.current = unit
    }

    // Measure after a short delay so images have reserved their size
    const measureId = setTimeout(measure, 50)

    const tick = () => {
      if (unit === 0) { rafRef.current = requestAnimationFrame(tick); return }

      posRef.current += reverse ? -speed : speed

      if (!reverse && posRef.current >= unit) posRef.current -= unit
      if (reverse  && posRef.current <= 0)    posRef.current += unit

      el.style.transform = `translateX(-${posRef.current}px)`
      rafRef.current = requestAnimationFrame(tick)
    }

    rafRef.current = requestAnimationFrame(tick)

    return () => {
      clearTimeout(measureId)
      cancelAnimationFrame(rafRef.current)
    }
  }, [speed, reverse])

  return (
    <div style={{ overflow: 'hidden', width: '100%' }}>
      <div
        ref={trackRef}
        style={{ display: 'flex', width: 'max-content', willChange: 'transform' }}
      >
        {copies.map((item, i) => <Item key={i} {...item} />)}
      </div>
    </div>
  )
}

export default function TechMarquee() {
  return (
    <section style={{ padding: '40px 0', overflow: 'hidden' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <Track items={ROW1} />
        <Track items={ROW2} reverse />
      </div>
    </section>
  )
}
