import { useReveal } from '@/hooks/useReveal'

const experiences = [
  {
    role: 'Software Engineer Intern',
    company: 'Seconize Technologies',
    period: 'June 2025 – Present',
    location: 'Bengaluru, India',
    bullets: [
      'Built a regulatory pipeline across 10+ regulators to auto-flag cyber circulars, cutting manual monitoring by ~60%; resolved 15+ bugs within 3-week sprints.',
      'Deployed an on-premise AI assistant on vLLM for chat and code support, giving teams safe LLM access without data leaving company infrastructure.',
    ],
    tags: ['Python', 'vLLM', 'FastAPI', 'AI Agents'],
  },
  {
    role: 'Software Engineer Intern',
    company: 'Uclid IT',
    period: 'Nov 2024 – Jun 2025',
    location: 'Hyderabad, Telangana',
    bullets: [
      'Developed and improved backend infrastructure supporting 25+ concurrent users, enhancing authentication and query performance.',
      'Designed ML and computer vision workflows across 5+ datasets, achieving 94% precision and recall for URL security classification over 15+ attributes.',
    ],
    tags: ['Python', 'scikit-learn', 'OpenCV', 'FastAPI', 'PostgreSQL'],
  },
]

export default function Experience() {
  const headingRef = useReveal()

  return (
    <section
      id="experience"
      className="section-pad"
      style={{ padding: '100px 24px', maxWidth: 1100, margin: '0 auto' }}
    >
      {/* Heading */}
      <div ref={headingRef} className="reveal" style={{ marginBottom: 64 }}>
        <h2 style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 'clamp(32px, 5vw, 52px)',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          color: 'var(--purple)',
          marginBottom: 8,
        }}>
          Experience
        </h2>
        <div style={{ width: 48, height: 2, background: 'var(--border)' }}/>
      </div>

      {/* Timeline */}
      <div style={{ position: 'relative', paddingLeft: 'clamp(20px, 5vw, 32px)' }}>
        {/* Vertical line */}
        <div style={{
          position: 'absolute',
          left: 0,
          top: 8,
          bottom: 8,
          width: 2,
          background: 'linear-gradient(to bottom, var(--purple), transparent)',
        }}/>

        {experiences.map((exp, i) => (
          <TimelineEntry key={i} {...exp} index={i} />
        ))}
      </div>
    </section>
  )
}

function TimelineEntry({
  role, company, period, location, bullets, tags, index
}: typeof experiences[0] & { index: number }) {
  const ref = useReveal<HTMLDivElement>()

  return (
    <div
      ref={ref}
      className="reveal"
      style={{
        position: 'relative',
        marginBottom: index === 0 ? 56 : 0,
        transitionDelay: `${index * 100}ms`,
      }}
    >
      {/* Diamond node */}
      <div className="timeline-diamond" style={{
        position: 'absolute',
        left: -38,
        top: 6,
        width: 12,
        height: 12,
        background: 'var(--purple)',
        transform: 'rotate(45deg)',
      }}/>

      {/* Role */}
      <p style={{
        fontFamily: 'var(--font-body)',
        fontSize: 'clamp(16px, 2vw, 19px)',
        color: 'var(--violet)',
        marginBottom: 4,
        letterSpacing: '0.02em',
      }}>
        {role}
      </p>

      {/* Company + meta */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 16px', marginBottom: 16 }}>
        <span style={{ fontFamily: 'var(--font-body)', fontSize: 14, color: 'var(--gold)' }}>
          {company}
        </span>
        <span style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: 'var(--dim)' }}>
          {period}
        </span>
        <span style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: 'var(--dim)' }}>
          {location}
        </span>
      </div>

      {/* Bullets */}
      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 16, maxWidth: '100%' }}>
        {bullets.map((b, j) => (
          <li key={j} style={{ display: 'flex', gap: 10 }}>
            <span style={{ color: 'var(--purple)', flexShrink: 0, marginTop: 2 }}>▸</span>
            <span style={{ fontFamily: 'var(--font-body)', fontSize: 14, color: '#aaa', lineHeight: 1.65 }}>
              {b}
            </span>
          </li>
        ))}
      </ul>

      {/* Tags */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        {tags.map(t => (
          <span key={t} style={{
            fontFamily: 'var(--font-body)',
            fontSize: 10,
            color: 'var(--dim)',
            border: '1px solid var(--border)',
            padding: '3px 8px',
            letterSpacing: '0.05em',
            textTransform: 'uppercase',
          }}>
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}
