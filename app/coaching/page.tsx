import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { DISCOVERY_CALL_URL } from '@/lib/cta'
import { SERVICE_AREA, SERVICE_GROUPS, STEPS } from '@/lib/services'
import { INDUSTRIES } from '@/lib/industries'
import './coaching.css'

const TITLE = 'Services: Web Design, AI Receptionist, Reviews & Automation | AIxDesign'
const DESCRIPTION =
  'Done-for-you websites, local SEO, review management, AI phone answering, custom apps and automations for Philadelphia and South Jersey small businesses. One monthly bill.'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: '/coaching' },
  openGraph: { type: 'website', url: 'https://aixdesign.dev/coaching', siteName: 'AIxDesign', title: TITLE, description: DESCRIPTION },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
}

export default function CoachingPage() {
  return (
    <main id="top" className="work-page">
      <Header />

      <section className="work-hero">
        <div className="work-wrap work-hero__grid">
          <div className="work-hero__copy">
            <p className="work-kicker">Services · Philadelphia &amp; South Jersey</p>
            <h1>Done-for-you AI, web and automation for small businesses.</h1>
            <p className="work-lede">
              We build and run the website, phone answering, reviews and automations that keep your business growing. You get one monthly bill and never touch the tech.
            </p>
            <div className="work-actions">
              <a className="work-button work-button--primary" href={DISCOVERY_CALL_URL} target="_blank" rel="noreferrer">Book a discovery call <span>↗</span></a>
              <Link className="work-button work-button--quiet" href="/voice-agent">Call the AI receptionist demo <span>→</span></Link>
            </div>
            <p className="work-note">Serving {SERVICE_AREA}. Priced to your business after a needs assessment.</p>
          </div>

          <div className="system-map" aria-label="What AIxDesign runs for a small business">
            <div className="system-map__rail" aria-hidden="true" />
            <div className="system-node system-node--input"><span>Get found</span><strong>Website + SEO + reviews</strong></div>
            <div className="system-node system-node--context"><span>Answer</span><strong>Calls + leads + booking</strong></div>
            <div className="system-node system-node--agent"><span>Run lighter</span><strong>Apps + billing + admin</strong></div>
            <div className="system-node system-node--action"><span>Your team</span><strong>AI training</strong></div>
            <div className="system-node system-node--result"><span>We run it</span><strong>One monthly bill</strong></div>
            <p className="system-map__caption">Built for you / kept running for you</p>
          </div>
        </div>
      </section>

      <section className="work-engagements" aria-labelledby="services-title">
        <div className="work-wrap">
          <div className="work-section-head work-section-head--split">
            <div><p className="work-kicker">What we do</p><h2 id="services-title">Pick one thing or the whole set.</h2></div>
            <p>Don&apos;t see it? If a task is repetitive, we can probably build a system for it.</p>
          </div>
          <div className="engagement-list">
            {SERVICE_GROUPS.map((group, i) => (
              <article key={group.id} id={group.id} className="engagement-row svc-row">
                <span className="engagement-row__index">{String.fromCharCode(65 + i)}</span>
                <div><span>{group.label}</span><h3>{group.title}</h3></div>
                <ul className="svc-items">
                  {group.services.map(service => (
                    <li key={service.name}>
                      <strong>{service.name}</strong>
                      <p>{service.body}</p>
                      {service.href ? <Link href={service.href}>{service.linkLabel} →</Link> : null}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="ind-others">See what this looks like for {INDUSTRIES.map((i, n, all) => (
            <span key={i.slug}><Link href={`/philadelphia/${i.slug}`}>{i.audience.toLowerCase()}</Link>{n < all.length - 1 ? ', ' : '.'}</span>
          ))}</p>
        </div>
      </section>

      <section className="work-process" aria-labelledby="process-title">
        <div className="work-wrap">
          <div className="work-section-head">
            <p className="work-kicker">How it works</p>
            <h2 id="process-title">Hands off, from day one.</h2>
            <p>The needs assessment happens once you sign on, so the plan fits your business, not a template.</p>
          </div>
          <ol className="process-line">
            {STEPS.map(([title, body], i) => (
              <li key={title}><span className="process-line__number">0{i + 1}</span><h3>{title}</h3><p>{body}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="work-fit" aria-labelledby="fit-title">
        <div className="work-wrap work-fit__grid">
          <div><p className="work-kicker">Fit check</p><h2 id="fit-title">Built for owners who want it handled, not another app to learn.</h2></div>
          <div className="fit-column fit-column--yes"><span>Strong fit</span><ul><li>Calls, leads or reviews are slipping through the cracks.</li><li>Your website is outdated or hard to find.</li><li>You spend evenings on admin, billing or follow-up.</li><li>You want one partner who builds it and keeps it running.</li></ul></div>
          <div className="fit-column"><span>Probably not a fit</span><ul><li>You only want a list of tools to set up yourself.</li><li>You want a one-time build with no upkeep.</li><li>Nobody can tell us how the work gets done today.</li><li>You are looking for a guaranteed result without changing anything.</li></ul></div>
        </div>
      </section>

      <section className="work-final">
        <div className="work-wrap work-final__inner">
          <p className="work-kicker">Start with 15 minutes</p>
          <h2>What should your business stop doing by hand?</h2>
          <p>Tell us where the time goes. We will tell you what we would build first, and whether we are the right fit.</p>
          <div className="work-actions"><a className="work-button work-button--light" href={DISCOVERY_CALL_URL} target="_blank" rel="noreferrer">Book a free 15-min call <span>↗</span></a><Link className="work-text-link" href="/chapter-1">Want to learn it yourself? Free Chapter 1 →</Link></div>
        </div>
      </section>
      <Footer />
    </main>
  )
}
