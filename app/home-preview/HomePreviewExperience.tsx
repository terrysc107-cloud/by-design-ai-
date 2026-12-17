'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { bookDiscoveryCall } from '@/lib/cta'
import FoundationsPromo from '@/components/sections/FoundationsPromo'
import { FAQ, PROOF, SERVICE_AREA, SERVICE_GROUPS, STEPS } from '@/lib/services'
import { INDUSTRIES } from '@/lib/industries'

const Arrow = () => <span aria-hidden="true">↗</span>

function Signal({ compact = false }: { compact?: boolean }) {
  return (
    <svg className={compact ? 'hp-signal hp-signal--compact' : 'hp-signal'} viewBox="0 0 1200 130" preserveAspectRatio="none" aria-hidden="true">
      <path className="hp-signal-ghost" d="M0 66 C85 66 95 28 150 28S220 104 282 104 345 44 407 44 472 88 535 88 605 16 668 16 730 114 790 114 855 51 918 51 980 78 1040 78 1100 66 1200 66" />
      <path className="hp-signal-live" pathLength="1" d="M0 66 C85 66 95 28 150 28S220 104 282 104 345 44 407 44 472 88 535 88 605 16 668 16 730 114 790 114 855 51 918 51 980 78 1040 78 1100 66 1200 66" />
    </svg>
  )
}

export default function HomePreviewExperience() {
  const rootRef = useRef<HTMLElement>(null)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const update = () => {
      if (!rootRef.current) return
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      rootRef.current.style.setProperty('--hp-progress', String(Math.min(1, window.scrollY / max)))
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <main className="hp" ref={rootRef}>
      <header className="hp-nav">
        <a className="hp-brand" href="#top" aria-label="AIxDesign home">
          <img src="/voice-agent/aix-mark.svg" alt="" />
          <span>aixdesign</span>
        </a>
        <nav aria-label="Main navigation">
          <a className="hp-nav-anchor" href="#services">Services</a>
          <a className="hp-nav-anchor" href="#how">How it works</a>
          <Link href="/voice-agent">Demo</Link>
          <Link href="/education/ai-foundations">Course</Link>
          <Link href="/about">About</Link>
          <Link href="/chapter-1">Free Chapter 1</Link>
          <button onClick={bookDiscoveryCall}><span className="hp-nav-cta-label">Book a call</span> <Arrow /></button>
          <button type="button" className="hp-menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="hp-mobile-menu" onClick={() => setMenuOpen(v => !v)}>{menuOpen ? '×' : '≡'}</button>
        </nav>
        <nav id="hp-mobile-menu" className={`hp-mobile-menu${menuOpen ? ' is-open' : ''}`} aria-label="Mobile navigation">
          {[['Services', '#services'], ['How it works', '#how'], ['Call the AI receptionist demo', '/voice-agent'], ['Course: AI Foundations', '/education/ai-foundations'], ['Free Chapter 1', '/chapter-1'], ['About', '/about'], ['Blog', '/blog']].map(([label, href]) => (
            <Link key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</Link>
          ))}
        </nav>
      </header>

      <aside className="hp-progress" aria-hidden="true"><span /></aside>

      <section id="top" className="hp-hero">
        <div className="hp-hero-copy">
          <p className="hp-kicker">AI, web &amp; automation · Philadelphia small businesses</p>
          <h1>Get found.<br />Never miss<br />a call.<br /><em>Run lighter.</em></h1>
          <p className="hp-lede">We build and run the website, phone answering, reviews and automations that keep a small business growing. Done for you, on one monthly bill.</p>
          <div className="hp-hero-actions">
            <button className="hp-primary" onClick={bookDiscoveryCall}><span>Book a free 15-min call</span><Arrow /></button>
            <a className="hp-secondary" href="#services">See services <span>↓</span></a>
          </div>
        </div>

        <div className="hp-hero-proof" aria-label="AIxDesign systems at work">
          <div className="hp-hero-proof__voice"><video src="/voice-agent/scene-01-mobile.mp4" poster="/voice-agent/scene-01-mobile-poster.png" muted autoPlay loop playsInline preload="metadata" /><span>AI receptionist · Call answered</span></div>
          <div className="hp-hero-proof__app hp-feed">
            <small>While you were working</small>
            <ul>
              <li><b>Missed call</b><span>Text-back sent, job details captured</span></li>
              <li><b>Job finished</b><span>Review request sent</span></li>
              <li><b>Invoice overdue</b><span>Friendly reminder sent</span></li>
              <li><b>New web lead</b><span>Booked into your calendar</span></li>
            </ul>
          </div>
          <div className="hp-hero-proof__result"><small>ONE MONTHLY BILL</small><b>We build it. We run it. You run the business.</b></div>
        </div>
        <div className="hp-hero-signal"><Signal /></div>
      </section>

      <section className="hp-proofbar" aria-label="Common problems we fix">
        <span>Missed calls</span><i /><span>Too few reviews</span><i /><span>An outdated website</span><i /><span>Slow follow-up</span><i /><span>Admin at 10 PM</span>
      </section>

      <section id="services" className="hp-section hp-services">
        <p className="hp-index hp-index--light">01 / What we do</p>
        <div className="hp-services-head"><h2>Everything your business<br /><em>needs online, handled.</em></h2><p>Pick one thing or the whole set. We build it around your business, then keep it running so you never touch the tech.</p></div>
        <div className="hp-groups">
          {SERVICE_GROUPS.map(group => (
            <article key={group.id} className="hp-group">
              <small>{group.label}</small>
              <h3>{group.title}</h3>
              <ul>
                {group.services.map(service => (
                  <li key={service.name}>
                    <b>{service.name}</b>
                    <p>{service.body}</p>
                    {service.href ? <Link href={service.href}>{service.linkLabel} <Arrow /></Link> : null}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <p className="hp-groups-close">Don&apos;t see it? If a task is repetitive, we can probably build a system for it. <button onClick={bookDiscoveryCall}>Bring it to the call <Arrow /></button></p>
      </section>

      <section id="how" className="hp-section hp-process">
        <p className="hp-index">02 / How it works</p>
        <h2>Hands off,<br /><em>from day one.</em></h2>
        <div className="hp-process-line">
          {STEPS.map(([title, body], index) => <article key={title}><span>0{index + 1}</span><i /><h3>{title}</h3><p>{body}</p></article>)}
        </div>
        <Signal compact />
      </section>

      <section id="proof" className="hp-section hp-product">
        <p className="hp-index">03 / Built and running today</p>
        <div className="hp-product-grid">
          <div className="hp-product-copy">
            <span className="hp-pill">Real systems, real businesses</span>
            <h2>Not slides.<br /><em>Working systems.</em></h2>
            <ul className="hp-proof-list">{PROOF.map(item => <li key={item}>{item}</li>)}</ul>
            <Link className="hp-product-link" href="/voice-agent">Call the AI receptionist demo <Arrow /></Link>
          </div>
          <Link className="hp-product-visual" href="/voice-agent" aria-label="Try the AIxDesign AI receptionist demo">
            <video src="/voice-agent/scene-01-mobile.mp4" poster="/voice-agent/scene-01-mobile-poster.png" muted autoPlay loop playsInline preload="metadata" />
            <div className="hp-task"><small>Live demo</small><b>Call it and hear it answer</b><span>Lead summary sent to the owner</span></div>
          </Link>
        </div>
      </section>

      <section className="hp-section hp-operator">
        <p className="hp-index hp-index--light">04 / Why AIxDesign</p>
        <div className="hp-split"><h2>Philly-based.<br /><em>Built for you.</em></h2><div><p>Serving {SERVICE_AREA}.</p><ul><li>Philadelphia-based. You talk to the person who builds it.</li><li>Built around the tools you already use.</li><li>No tech to manage. One monthly bill covers the upkeep.</li><li>A monthly check-in on what is working and what is next.</li></ul><nav className="hp-industries" aria-label="Industries we work with"><small>Who we work with</small>{INDUSTRIES.map(i => <Link key={i.slug} href={`/philadelphia/${i.slug}`}>{i.audience} <Arrow /></Link>)}</nav></div></div>
      </section>

      <section className="bg-paper px-[22px] md:px-[6vw] py-14 md:py-20" aria-label="Learn AI yourself">
        <div className="max-w-5xl mx-auto">
          <FoundationsPromo placement="home" />
        </div>
      </section>

      <section id="faq" className="hp-section hp-faq">
        <p className="hp-index">05 / Questions</p>
        <h2>Straight answers.</h2>
        <div className="hp-faq-list">
          {FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
        </div>
      </section>

      <section className="hp-section hp-final">
        <div className="hp-final-signal"><Signal compact /></div>
        <p className="hp-index">Start with 15 minutes</p>
        <h2>What should your business<br /><em>stop doing by hand?</em></h2>
        <p>Tell us where the time goes. We will tell you what we would build first, and whether we are the right fit.</p>
        <button className="hp-final-cta" onClick={bookDiscoveryCall}><span>Book a free 15-min call</span><Arrow /></button>
      </section>

      <footer className="hp-footer">
        <a className="hp-brand" href="#top"><img src="/voice-agent/aix-mark.svg" alt="" /><span>aixdesign</span></a>
        <p>AI, web and automation for Philadelphia small businesses.</p>
        <nav><Link href="/coaching">Services</Link><Link href="/education">Education</Link><Link href="/blog">Blog</Link><Link href="/newsletter">Newsletter</Link><Link href="/privacy">Privacy</Link></nav>
      </footer>
    </main>
  )
}
