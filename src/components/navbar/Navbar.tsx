import { useState, useEffect } from 'react'

const links = [
  { label: 'About', href: '#hero' },
  { label: 'Work', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

const GithubIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" shapeRendering="crispEdges">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
  </svg>
)

const LinkedinIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" shapeRendering="crispEdges">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
)

const MailIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" shapeRendering="crispEdges">
    <rect x="2" y="4" width="20" height="16" rx="0"/>
    <polyline points="2,4 12,13 22,4"/>
  </svg>
)

export default function Navbar() {
  const [visible, setVisible] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.85)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: visible ? 'rgba(0,0,0,0.85)' : 'transparent',
        backdropFilter: visible ? 'blur(12px)' : 'none',
        borderBottom: visible ? '1px solid #1a1a1a' : '1px solid transparent',
        opacity: visible ? 1 : 0,
        pointerEvents: visible ? 'auto' : 'none',
        transition: 'opacity 0.4s ease-out, background 0.3s ease-out, border-color 0.3s ease-out',
        padding: '0 24px',
      }}
    >
      <div style={{ maxWidth: 1100, margin: '0 auto', height: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Logo */}
        <a
          href="#hero"
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 20,
            color: '#f5f5f5',
            textDecoration: 'none',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
          }}
        >
          Arnav Eluri
        </a>

        {/* Desktop nav */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 32 }} className="desktop-nav">
          {links.map(l => (
            <a
              key={l.label}
              href={l.href}
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 14,
                color: 'var(--dim)',
                textDecoration: 'none',
                letterSpacing: '0.05em',
                transition: 'color 0.2s ease-out',
              }}
              onMouseEnter={e => (e.currentTarget.style.color = '#f5f5f5')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--dim)')}
            >
              {l.label}
            </a>
          ))}
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginLeft: 8 }}>
            {[
              { href: 'https://github.com/arnav-eluri', Icon: GithubIcon },
              { href: 'https://linkedin.com/in/arnav-eluri', Icon: LinkedinIcon },
              { href: 'mailto:arnav.eluri@gmail.com', Icon: MailIcon },
            ].map(({ href, Icon }) => (
              <a
                key={href}
                href={href}
                target={href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                style={{ color: 'var(--dim)', transition: 'color 0.2s ease-out', display: 'flex' }}
                onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--dim)')}
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        {/* Mobile hamburger */}
        <button
          className="mobile-menu-btn"
          onClick={() => setMenuOpen(o => !o)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#f5f5f5', display: 'none', flexDirection: 'column', gap: 5, padding: 4 }}
          aria-label="Toggle menu"
        >
          {[0,1,2].map(i => (
            <span key={i} style={{ display: 'block', width: 22, height: 2, background: 'currentColor' }}/>
          ))}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{ background: '#0d0d0d', borderTop: '1px solid #1f1f1f', padding: '16px 24px 20px' }} className="mobile-nav">
          {links.map(l => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              style={{ display: 'block', fontFamily: 'var(--font-body)', fontSize: 15, color: 'var(--dim)', textDecoration: 'none', padding: '10px 0', borderBottom: '1px solid #1f1f1f' }}
            >
              {l.label}
            </a>
          ))}
          <div style={{ display: 'flex', gap: 20, marginTop: 16 }}>
            {[
              { href: 'https://github.com/arnav-eluri', Icon: GithubIcon },
              { href: 'https://linkedin.com/in/arnav-eluri', Icon: LinkedinIcon },
              { href: 'mailto:arnav.eluri@gmail.com', Icon: MailIcon },
            ].map(({ href, Icon }) => (
              <a key={href} href={href} target={href.startsWith('mailto') ? undefined : '_blank'} rel="noopener noreferrer" style={{ color: '#888' }}>
                <Icon />
              </a>
            ))}
          </div>
        </div>
      )}

    </nav>
  )
}
