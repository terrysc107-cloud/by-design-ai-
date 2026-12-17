import type { Metadata } from 'next'
import Link from 'next/link'

import Header from '@/components/layout/Header'
import GuideForm from '@/components/sections/GuideForm'
import { DISCOVERY_CALL_URL } from '@/lib/cta'
import { AFFILIATION_DISCLAIMER, FOUNDATIONS_NAME, FOUNDATIONS_PRICE } from '@/lib/education'
import './guide.css'

const TITLE = 'Your First AI Win: free Chapter 1 + 3 tested prompts'
const DESCRIPTION =
  'Chapter 1 of AI Foundations, free, plus a 15-minute guide with three tested prompts: organize your week, write the email you keep putting off, or decode a confusing document. No coding.'

export const metadata: Metadata = {
  title: `${TITLE} | AIxDesign`,
  description: DESCRIPTION,
  alternates: { canonical: '/guide' },
  openGraph: {
    type: 'website',
    url: 'https://aixdesign.dev/guide',
    siteName: 'AIxDesign',
    title: TITLE,
    description: DESCRIPTION,
    images: ['https://aixdesign.dev/guide-og.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['https://aixdesign.dev/guide-og.png'],
  },
}

/**
 * THE LEAD MAGNET. This is the link LinkedIn posts point at.
 *
 * Replaced The Board Method on 2026-12-16. The Board Method was an advanced
 * guide (a schedule-driven board of AI seats) in front of a beginner course,
 * so it attracted the wrong reader and then pitched them the wrong product.
 * Now the free thing is the first slice of the paid thing: Chapter 1 of AI
 * Foundations plus the course's own "First AI Win" lesson. Whoever wants it is
 * exactly who the course is for.
 *
 * Name and email, both required: `bda_leads.name` is NOT NULL and every drip
 * email opens with a first name.
 */
export default function GuideLandingPage() {
  return (
    <main className="guide-page guide-landing min-h-screen">
      <Header />
      <div className="max-w-5xl mx-auto px-6 pt-24 md:pt-28">
        <section className="guide-hero grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-start">
          <div className="guide-proof order-2 md:order-1" aria-label="What you get: the Chapter 1 video and the First AI Win guide">
            <div className="guide-proof__signal" aria-hidden="true"><span /><span /><span /><span /><span /></div>
            <img src="/foundations/ch01-poster.jpg" alt="Chapter 1 title slide: What AI Actually Is" className="guide-proof__cover" />
            <img src="/first-win/first-win-plan.png" alt="A real ChatGPT answer to the Organize your week prompt" className="guide-proof__page guide-proof__page--one" />
            <img src="/first-win/first-win-followup.png" alt="The improved checklist after one follow-up" className="guide-proof__page guide-proof__page--two" />
            <p><strong>Free</strong><span>7-min Chapter 1 · 15-min guide</span></p>
          </div>

          <div className="order-1 md:order-2 flex flex-col gap-4">
            <p className="text-blue text-[10px] tracking-[0.35em] uppercase font-medium">
              Free: Chapter 1 + starter guide
            </p>
            <h1 className="text-3xl md:text-[2.75rem] font-semibold tracking-tight leading-[1.08]">
              Get your first real AI win in 15 minutes.
            </h1>
            <p className="text-white/60 text-base leading-relaxed">
              Pick one thing you have been putting off, paste a tested prompt, and check the
              answer like the boss. Then watch Chapter 1 of {FOUNDATIONS_NAME} to see what the
              tool is actually doing. Works in free ChatGPT, Claude, or Gemini. No coding.
            </p>

            <ul className="flex flex-col gap-2 border-t border-white/10 pt-4">
              {[
                'Three tested prompts: organize your week, the email you keep putting off, a confusing document',
                'How to read an AI answer like the boss, and the one follow-up that makes it better',
                'Chapter 1 video (7 min): what AI actually is, and what it gets wrong',
                'The rule for what never goes into a chat',
              ].map(item => (
                <li key={item} className="flex gap-3 text-white/60 text-sm leading-relaxed">
                  <span className="text-blue/60 shrink-0" aria-hidden="true">→</span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="guide-capture">
              <p className="guide-capture__title">Send me Chapter 1 and the guide</p>
              <p className="guide-capture__note">Opens right after you sign up. A copy goes to your inbox too.</p>
              <GuideForm location="guide-landing" showLabels />
            </div>
          </div>
        </section>

        <section className="border-t border-white/10 py-12">
          <p className="text-white/40 text-[10px] tracking-[0.3em] uppercase font-medium mb-7">
            After Chapter 1
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-white/5">
            <div className="bg-paper pr-6 sm:pr-8 py-1 flex flex-col gap-2">
              <h2 className="text-white text-base font-semibold">
                The full course{' '}
                <span className="text-blue font-normal text-sm">{FOUNDATIONS_PRICE}</span>
              </h2>
              <p className="text-white/50 text-sm leading-relaxed">
                12 chapters that turn one real task from your week into a checked, repeatable AI
                routine.{' '}
                <Link href="/education/ai-foundations" className="text-blue/80 underline underline-offset-4 hover:text-blue">
                  See it
                </Link>
              </p>
            </div>
            <div className="bg-paper sm:pl-8 py-1 flex flex-col gap-2">
              <h2 className="text-white text-base font-semibold">Have it built with you</h2>
              <p className="text-white/50 text-sm leading-relaxed">
                We find the bottleneck, design the system, build it with you.{' '}
                <a href={DISCOVERY_CALL_URL} target="_blank" rel="noopener noreferrer" className="text-blue/80 underline underline-offset-4 hover:text-blue">
                  Book a call
                </a>
              </p>
            </div>
          </div>
        </section>

        <footer className="border-t border-white/10 py-8 flex flex-col gap-2">
          <p className="text-white/30 text-xs">AIxDesign · aixdesign.dev</p>
          <p className="text-white/25 text-xs leading-relaxed max-w-xl">{AFFILIATION_DISCLAIMER}</p>
        </footer>
      </div>
    </main>
  )
}
