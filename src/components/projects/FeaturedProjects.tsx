import { useReveal } from '@/hooks/useReveal'

const projects = [
  {
    name: 'CrimeDNA',
    index: '01',
    desc: 'AI-driven crime intelligence system analysing 50,000+ FIRs using ML for predictive risk scores, anomaly detection, crime forecasting, and hotspot identification across 30+ districts.',
    tags: ['Python', 'ML', 'scikit-learn', 'Pandas'],
    github: 'https://github.com/arnav-eluri/crime_dna',
  },
  {
    name: 'Threat Intel Platform',
    index: '02',
    desc: 'Web scraping pipeline extracting 250+ malware and threat records from Cyber Swachata Kendra. Generates STIX reports and powers a filtering/visualisation dashboard.',
    tags: ['Python', 'FastAPI', 'STIX', 'Web Scraping'],
    github: 'https://github.com/arnav-eluri/threat_intelligence_platform',
  },
  {
    name: 'SecuX',
    index: '03',
    desc: 'Multi-agent cybersecurity orchestration platform with specialized agents for log analysis, auth scanning, network forensics, and vulnerability assessment. Reconstructs full attack chains and generates SITREP intelligence reports with IOCs.',
    tags: ['Python', 'LLM Agents', 'Ollama', 'Click', 'Rich'],
    github: 'https://github.com/arnav-eluri/SecuX',
  },
  {
    name: 'Meal-4-All',
    index: '04',
    desc: 'AI meal planner that generates budget-friendly, region-aware daily meal plans from available ingredients. Includes a grocery bill scanner using AI vision that extracts items and builds meal suggestions with cost estimates, nutrition highlights, and step-by-step cooking instructions.',
    tags: ['Python', 'AI Vision', 'LLM', 'Web App'],
    github: 'https://github.com/arnav-eluri/meal-4-all',
  },
  {
    name: 'Image Classifier',
    index: '05',
    desc: 'Wildlife image classifier with MobileNetV2 transfer learning achieving 85% validation accuracy on 3 animal classes. Automated end-to-end training and prediction workflow.',
    tags: ['Python', 'TensorFlow', 'OpenCV', 'Transfer Learning'],
    github: 'https://github.com/arnav-eluri/ImageClassfication',
  },
  {
    name: 'AidGen',
    index: '06',
    desc: 'Offline emergency response AI powered by Mistral 7B for environments with no connectivity. Sub-200ms inference latency with safety validation and misuse prevention.',
    tags: ['Python', 'Mistral 7B', 'Ollama', 'LLM'],
    github: 'https://github.com/arnav-eluri',
  },
]

export default function FeaturedProjects() {
  const headingRef = useReveal()
  const gridRef    = useReveal<HTMLDivElement>()

  return (
    <section id="projects" className="section-pad" style={{ padding: '100px 24px' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>

        {/* Heading */}
        <div ref={headingRef} className="reveal" style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 64, flexWrap: 'wrap', gap: 12 }}>
          <div>
            <h2 style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(32px, 5vw, 52px)',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              color: '#fff',
              marginBottom: 10,
            }}>
              Projects
            </h2>
            <div style={{ width: 40, height: 1, background: '#333' }} />
          </div>
          <a
            href="https://github.com/arnav-eluri"
            target="_blank"
            rel="noopener noreferrer"
            style={{ fontFamily: 'var(--font-body)', fontSize: 12, color: '#555', textDecoration: 'none', letterSpacing: '0.1em', textTransform: 'uppercase', transition: 'color 0.2s ease-out' }}
            onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
            onMouseLeave={e => (e.currentTarget.style.color = '#555')}
          >
            All Repos ↗
          </a>
        </div>

        {/* Grid */}
        <div
          ref={gridRef}
          className="stagger"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(320px, 100%), 1fr))',
            gap: '1px',
            background: '#1a1a1a',
            border: '1px solid #1a1a1a',
          }}
        >
          {projects.map(p => <ProjectCard key={p.name} {...p} />)}
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ name, index, desc, tags, github }: typeof projects[0]) {
  return (
    <div
      style={{
        background: '#000',
        padding: 'clamp(24px, 5vw, 40px) clamp(20px, 4vw, 32px)',
        minHeight: 340,
        display: 'flex',
        flexDirection: 'column',
        gap: 20,
        transition: 'background 0.25s ease-out',
        cursor: 'default',
        position: 'relative',
      }}
      className="project-card"
      onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.background = '#0d0d0d' }}
      onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.background = '#000' }}
    >
      {/* Index */}
      <span style={{
        fontFamily: 'var(--font-heading)',
        fontSize: 11,
        color: '#2a2a2a',
        letterSpacing: '0.15em',
        position: 'absolute',
        top: 28,
        right: 28,
      }}>
        {index}
      </span>

      {/* Name */}
      <h3 style={{
        fontFamily: 'var(--font-heading)',
        fontSize: 'clamp(18px, 2.5vw, 22px)',
        color: '#fff',
        textTransform: 'uppercase',
        letterSpacing: '0.04em',
        lineHeight: 1.1,
        paddingRight: 32,
      }}>
        {name}
      </h3>

      {/* Divider */}
      <div style={{ height: '1px', background: '#1a1a1a' }} />

      {/* Description */}
      <p style={{
        fontFamily: 'var(--font-body)',
        fontSize: 13,
        color: '#555',
        lineHeight: 1.7,
        flex: 1,
      }}>
        {desc}
      </p>

      {/* Tags */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        {tags.map(t => (
          <span key={t} style={{
            fontFamily: 'var(--font-body)',
            fontSize: 10,
            color: '#444',
            border: '1px solid #222',
            padding: '3px 10px',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
          }}>
            {t}
          </span>
        ))}
      </div>

      {/* Link */}
      <a
        href={github}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: 11,
          color: '#444',
          textDecoration: 'none',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          width: 'fit-content',
          transition: 'color 0.2s ease-out',
        }}
        onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
        onMouseLeave={e => (e.currentTarget.style.color = '#444')}
      >
        View on GitHub
        <span style={{ fontSize: 14 }}>↗</span>
      </a>
    </div>
  )
}
