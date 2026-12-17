import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { DISCOVERY_CALL_URL } from '@/lib/cta'
import { INDUSTRIES, getIndustry, industryServices } from '@/lib/industries'
import { SERVICE_AREA, STEPS } from '@/lib/services'
import '../../coaching/coaching.css'

const SITE_URL = 'https://aixdesign.dev'

export const dynamicParams = false

export function generateStaticParams() {
  return INDUSTRIES.map(i => ({ industry: i.slug }))
}

export async function generateMetadata(props: { params: Promise<{ industry: string }> }): Promise<Metadata> {
  const industry = getIndustry((await props.params).industry)
  if (!industry) return {}
  const title = `AI Receptionist, Reviews & Websites for Philadelphia ${industry.audience} | AIxDesign`
  const url = `${SITE_URL}/philadelphia/${industry.slug}`
  return {
    title: { absolute: title },
    description: industry.lede,
    alternates: { canonical: `/philadelphia/${industry.slug}` },
    openGraph: { type: 'website', url, siteName: 'AIxDesign', title, description: industry.lede },
    twitter: { card: 'summary_large_image', title, description: industry.lede },
  }
}

export default async function IndustryPage(props: { params: Promise<{ industry: string }> }) {
  const industry = getIndustry((await props.params).industry)
  if (!industry) notFound()
  const services = industryServices(industry)

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: `AI, web and automation for ${industry.audience.toLowerCase()}`,
      provider: { '@id': `${SITE_URL}/#organization` },
      areaServed: { '@type': 'City', name: 'Philadelphia' },
      audience: { '@type': 'BusinessAudience', name: industry.label },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Services',
        itemListElement: services.map(s => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, description: s.how } })),
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: industry.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
  ]

  return (
    <main id="top" className="work-page">
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />

      <section className="work-hero">
        <div className="work-wrap">
          <p className="work-kicker">Philadelphia · {industry.label}</p>
          <h1>{industry.h1}</h1>
          <p className="work-lede">{industry.lede}</p>
          <div className="work-actions">
            <a className="work-button work-button--primary" href={DISCOVERY_CALL_URL} target="_blank" rel="noreferrer">Book a free 15-min call <span>↗</span></a>
            <Link className="work-button work-button--quiet" href="/coaching">See all services <span>→</span></Link>
          </div>
          <p className="work-note">Serving {SERVICE_AREA}. Priced to your business after a needs assessment.</p>
        </div>
      </section>

      <section className="work-fit" aria-labelledby="pains-title">
        <div className="work-wrap work-fit__grid ind-pains">
          <div><p className="work-kicker">Sound familiar?</p><h2 id="pains-title">Where the time and the customers go.</h2></div>
          {industry.pains.map(([title, body]) => (
            <div key={title} className="fit-column"><span>{title}</span><p>{body}</p></div>
          ))}
        </div>
      </section>

      <section className="work-engagements" aria-labelledby="services-title">
        <div className="work-wrap">
          <div className="work-section-head work-section-head--split">
            <div><p className="work-kicker">What we build for you</p><h2 id="services-title">Built for how your business actually runs.</h2></div>
            <p>Start with one. We build it around the tools you already use, then keep it running.</p>
          </div>
          <div className="engagement-list">
            {services.map((s, i) => (
              <article key={s.name} className="engagement-row svc-row">
                <span className="engagement-row__index">0{i + 1}</span>
                <div><h3>{s.name}</h3></div>
                <ul className="svc-items ind-one"><li><p>{s.how}</p></li></ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="work-process" aria-labelledby="process-title">
        <div className="work-wrap">
          <div className="work-section-head">
            <p className="work-kicker">How it works</p>
            <h2 id="process-title">Hands off, from day one.</h2>
          </div>
          <ol className="process-line">
            {STEPS.map(([title, body], i) => (
              <li key={title}><span className="process-line__number">0{i + 1}</span><h3>{title}</h3><p>{body}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="work-engagements" aria-labelledby="faq-title">
        <div className="work-wrap">
          <div className="work-section-head"><p className="work-kicker">Questions</p><h2 id="faq-title">Straight answers.</h2></div>
          <div className="engagement-list">
            {industry.faqs.map(([q, a]) => (
              <article key={q} className="engagement-row svc-row"><span className="engagement-row__index">Q</span><div><h3>{q}</h3></div><ul className="svc-items ind-one"><li><p>{a}</p></li></ul></article>
            ))}
          </div>
          <p className="ind-others">Other businesses we work with: {INDUSTRIES.filter(i => i.slug !== industry.slug).map((i, n, all) => (
            <span key={i.slug}><Link href={`/philadelphia/${i.slug}`}>{i.audience.toLowerCase()}</Link>{n < all.length - 1 ? ', ' : '.'}</span>
          ))}</p>
        </div>
      </section>

      <section className="work-final">
        <div className="work-wrap work-final__inner">
          <p className="work-kicker">Start with 15 minutes</p>
          <h2>What should your business stop doing by hand?</h2>
          <p>Tell us where the time goes. We will tell you what we would build first, and whether we are the right fit.</p>
          <div className="work-actions"><a className="work-button work-button--light" href={DISCOVERY_CALL_URL} target="_blank" rel="noreferrer">Book a free 15-min call <span>↗</span></a></div>
        </div>
      </section>
      <Footer />
    </main>
  )
}
