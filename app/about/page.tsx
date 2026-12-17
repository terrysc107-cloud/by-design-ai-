import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { DISCOVERY_CALL_URL } from '@/lib/cta'
import './about.css'

const TITLE = 'About Terry Scott — Healthcare Operator and Systems Builder | AIxDesign'
const DESCRIPTION =
  'Meet Terry Scott, founder of AIxDesign: a healthcare operations leader who builds practical AI systems around real work, clear controls, evidence, escalation, and human judgment.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/about' },
  openGraph: {
    type: 'profile',
    url: 'https://aixdesign.dev/about',
    siteName: 'AIxDesign',
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
}

const systems = [
  {
    status: 'Live product',
    role: 'Founder / product operator',
    access: 'Public platform',
    name: 'A certification-prep learning app',
    thesis: 'Specialized knowledge, turned into a working learning system.',
    body: 'A career-focused web app for healthcare professionals, with subscriptions, readiness assessment, adaptive practice, AI tutoring, learning games, and progress tracking.',
    href: '/coaching#run',
    label: 'See custom apps and portals',
    className: 'about-system about-system--spd',
  },
  {
    status: 'Built and running',
    role: 'Founder / system designer',
    access: 'Built for local businesses',
    name: 'AI phone receptionist',
    thesis: 'Every call answered, every lead captured.',
    body: 'Answers the phone for a local business, captures the job details, and sends the owner a summary.',
    href: '/assessment',
    label: 'Take the needs check',
    className: 'about-system about-system--voice',
  },
  {
    status: 'Course available',
    role: 'Creator / instructor',
    access: 'Public course',
    name: 'AI Foundations',
    thesis: 'A beginner course people can take at their own pace.',
    body: 'Twelve narrated chapters on using AI for real work, with no coding. Also the backbone of our staff training sessions.',
    href: '/education/ai-foundations',
    label: 'See the course',
    className: 'about-system about-system--board',
  },
]

const principles = [
  ['01', 'Start with the work', 'A system begins with a real responsibility, constraint, and owner—not a model looking for a use case.'],
  ['02', 'Make control visible', 'Permissions, review points, and boundaries should be clear enough for an operator to inspect.'],
  ['03', 'Preserve evidence', 'Important output should show its inputs, state, and next action instead of asking for blind trust.'],
  ['04', 'Design the escalation', 'The system needs to know when to stop, surface uncertainty, and hand judgment back to a person.'],
]

export default function AboutPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    url: 'https://aixdesign.dev/about',
    name: 'About Terry Scott and AIxDesign',
    description: DESCRIPTION,
    mainEntity: {
      '@type': 'Person',
      name: 'Terry Scott',
      jobTitle: 'Founder and systems builder',
      url: 'https://aixdesign.dev/about',
      worksFor: { '@type': 'Organization', name: 'AIxDesign', url: 'https://aixdesign.dev' },
      knowsAbout: ['Healthcare operations', 'AI agent systems', 'Workflow design', 'Operational education systems'],
    },
  }

  return (
    <main className="about-page">
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />

      <section className="about-hero">
        <div className="about-hero__copy">
          <p className="about-kicker">Terry Scott · Founder / operator / systems builder</p>
          <h1>Built from the floor up.<br /><em>Not from the feed down.</em></h1>
          <p className="about-hero__lede">I lead healthcare operations and build AI systems. The work starts with the constraint: what must happen, what can go wrong, what evidence matters, and where human judgment belongs.</p>
          <dl className="about-operator-record" aria-label="Operator record">
            <div><dt>Operating lens</dt><dd>Healthcare leadership</dd></div>
            <div><dt>Builder role</dt><dd>Founder and product operator</dd></div>
            <div><dt>Public evidence</dt><dd>Live products, previews, and education</dd></div>
          </dl>
          <div className="about-hero__actions">
            <a href={DISCOVERY_CALL_URL} target="_blank" rel="noopener noreferrer" className="about-button about-button--primary">Book a discovery call <span>↗</span></a>
            <Link href="/coaching" className="about-button about-button--secondary">See services <span>→</span></Link>
          </div>
        </div>
        <div className="about-hero__mosaic" aria-label="Selected AIxDesign systems">
          <Link href="/coaching" className="about-mosaic__spd about-mosaic__feed">
            <small>Built and running</small>
            <ul><li>Learning app with an AI tutor</li><li>School enrollment + payments portal</li><li>Real estate website</li><li>AI phone receptionist</li></ul>
          </Link>
          <Link href="/assessment" className="about-mosaic__voice">
            <video src="/voice-agent/scene-01-mobile.mp4" poster="/voice-agent/scene-01-mobile-poster.png" muted autoPlay loop playsInline preload="metadata" />
            <span><b>AI phone receptionist</b> Every call answered</span>
          </Link>
          <div className="about-mosaic__method"><small>THE OPERATING METHOD</small><strong>Diagnose<br />→ Design<br />→ Build<br />→ Run</strong></div>
        </div>
      </section>

      <section className="about-origin about-section">
        <p className="about-index">01 / Why operations comes first</p>
        <div className="about-split">
          <h2>Healthcare shaped<br /><em>the standard.</em></h2>
          <div>
            <p>Healthcare operations makes vague thinking expensive. Work crosses people, tools, shifts, and handoffs. A useful system has to respect controls, preserve evidence, surface exceptions, and leave consequential judgment with a person.</p>
            <p>That operating discipline is the foundation of AIxDesign. The goal is not to make AI look impressive. It is to make responsibility clearer and execution more reliable.</p>
          </div>
        </div>
        <div className="about-rails" aria-label="Operational design sequence">
          {['Controls', 'Evidence', 'Escalation', 'Human judgment'].map((item, index) => <div key={item}><span>0{index + 1}</span><i /><strong>{item}</strong></div>)}
        </div>
      </section>

      <section className="about-section about-proof">
        <p className="about-index">02 / Selected systems</p>
        <div className="about-proof__intro"><h2>Systems you can<br /><em>inspect yourself.</em></h2><p>One live product, one phone receptionist, and one available course—each labeled by maturity, role, and access rather than presented as equivalent proof.</p></div>
        <div className="about-systems">
          {systems.map((system, index) => (
            <article className={system.className} key={system.name}>
              <div className="about-system__number">0{index + 1}</div>
              <div className="about-system__copy"><span>{system.status}</span><h3>{system.name}</h3><strong>{system.thesis}</strong><p>{system.body}</p><dl className="about-system__evidence"><div><dt>Role</dt><dd>{system.role}</dd></div><div><dt>Access</dt><dd>{system.access}</dd></div><div><dt>Verified</dt><dd>September 2026</dd></div></dl><a href={system.href} target={system.href.startsWith('http') ? '_blank' : undefined} rel={system.href.startsWith('http') ? 'noreferrer' : undefined}>{system.label} ↗</a></div>
              {index === 0 && <div className="about-board-visual" aria-label="Learning app: subscriptions, AI tutor, study games and progress tracking"><div className="about-board-visual__agents"><span>LEARN</span><span>PRACTICE</span><span>TRACK</span></div><i aria-hidden="true" /><strong>Learning app<br />with an AI tutor</strong><small>Built, launched and run for the business</small><div className="about-board-visual__flow"><b>SUBSCRIBE</b><b>STUDY</b><b>ASK THE TUTOR</b><b>PROGRESS</b></div></div>}
              {index === 1 && <video src="/voice-agent/scene-01-mobile.mp4" poster="/voice-agent/scene-01-mobile-poster.png" muted loop playsInline preload="metadata" />}
              {index === 2 && <img src="/foundations/ch01-poster.jpg" alt="AI Foundations, Chapter 1: What AI Actually Is" />}
            </article>
          ))}
        </div>
      </section>

      <section className="about-principles about-section">
        <p className="about-index about-index--light">03 / Principles for trustworthy systems</p>
        <div className="about-principles__head"><h2>Responsibility before<br /><em>autonomy.</em></h2><p>Trust is designed into the workflow. It does not arrive because a model sounds confident.</p></div>
        <div className="about-principles__list">{principles.map(([number, title, body]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{body}</p></article>)}</div>
      </section>

      <section className="about-method about-section">
        <p className="about-index">04 / Diagnose → Design → Build → Run</p>
        <h2>Start with the constraint.<br /><em>End with a system.</em></h2>
        <p>We diagnose the bottleneck, design the operating model, build the leanest useful version, then run and refine it against the work.</p>
        <div className="about-method__actions"><a href={DISCOVERY_CALL_URL} target="_blank" rel="noopener noreferrer" className="about-button about-button--primary">Book a discovery call <span>↗</span></a><Link href="/chapter-1">Or start with free Chapter 1 →</Link></div>
      </section>
      <Footer />
    </main>
  )
}
