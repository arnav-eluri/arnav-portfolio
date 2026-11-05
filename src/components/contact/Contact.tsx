import { useReveal } from '@/hooks/useReveal'

export default function Contact() {
  const ref = useReveal()

  return (
    <section
      id="contact"
      className="section-pad"
      style={{
        padding: '100px 24px 60px',
        maxWidth: 1100,
        margin: '0 auto',
        textAlign: 'center',
      }}
    >
      <div ref={ref} className="reveal">
        {/* Heading */}
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: 13,
          color: 'var(--gold)',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          marginBottom: 20,
        }}>
          What's Next?
        </p>

        <h2 style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 'clamp(40px, 7vw, 72px)',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          color: '#f5f5f5',
          textShadow: 'none',
          marginBottom: 20,
          lineHeight: 1,
        }}>
          Get In Touch
        </h2>

        <div style={{ width: 48, height: 2, background: 'var(--purple)', margin: '0 auto 28px' }}/>

        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: 15,
          color: '#888',
          lineHeight: 1.7,
          maxWidth: 500,
          margin: '0 auto 44px',
        }}>
          Currently open to internship and full-time opportunities in AI engineering
          and backend development. If you have a role or just want to chat, my
          inbox is open.
        </p>

        {/* CTA button */}
        <a
          href="mailto:arnav.eluri@gmail.com"
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 14,
            color: '#000',
            background: 'var(--purple)',
            padding: '14px 36px',
            textDecoration: 'none',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            display: 'inline-block',
            marginBottom: 60,
            transition: 'background 0.2s ease-out, transform 0.2s ease-out',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = '#ddd'; e.currentTarget.style.transform = 'translateY(-2px)' }}
          onMouseLeave={e => { e.currentTarget.style.background = 'var(--purple)'; e.currentTarget.style.transform = 'translateY(0)' }}
        >
          Say Hello ↗
        </a>

        {/* Social links */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 32, marginBottom: 60 }}>
          <SocialLink href="https://github.com/arnav-eluri" label="GitHub" color="var(--violet)" />
          <SocialLink href="https://linkedin.com/in/arnav-eluri" label="LinkedIn" color="var(--gold)" />
          <SocialLink href="mailto:arnav.eluri@gmail.com" label="Email" color="var(--green)" />
        </div>
      </div>

      {/* Footer */}
      <footer className="contact-footer" style={{
        borderTop: '1px solid var(--border)',
        paddingTop: 24,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 8,
      }}>
        <span style={{ fontFamily: 'var(--font-body)', fontSize: 12, color: 'var(--dim)' }}>
          arnav.eluri@gmail.com
        </span>
        <span style={{ fontFamily: 'var(--font-body)', fontSize: 12, color: 'var(--dim)' }}>
          © 2026 Arnav Eluri
        </span>
      </footer>
    </section>
  )
}

function SocialLink({ href, label, color }: { href: string; label: string; color: string }) {
  return (
    <a
      href={href}
      target={href.startsWith('mailto') ? undefined : '_blank'}
      rel="noopener noreferrer"
      style={{
        fontFamily: 'var(--font-body)',
        fontSize: 12,
        color,
        textDecoration: 'none',
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
        borderBottom: `1px solid ${color}50`,
        paddingBottom: 2,
        transition: 'opacity 0.2s ease-out',
      }}
      onMouseEnter={e => (e.currentTarget.style.opacity = '0.7')}
      onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
    >
      {label}
    </a>
  )
}
