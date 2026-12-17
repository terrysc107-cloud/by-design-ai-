import type { Metadata } from 'next'
import Link from 'next/link'
import { FOUNDATIONS_NAME, FOUNDATIONS_PRICE } from '@/lib/education'
import { DISCOVERY_CALL_URL } from '@/lib/cta'
import '../guide.css'

export const metadata: Metadata = {
  title: 'Chapter 1 and your guide | AIxDesign',
  description: 'Chapter 1 of AI Foundations and Your First AI Win.',
  // A post-signup page: it reads as nonsense from search.
  robots: { index: false, follow: false },
}

/**
 * Where the guide form lands. This page IS the delivery: the video and the
 * PDF are here, not only in the email, because email is the step most likely
 * to fail and this person already gave us their address.
 *
 * Ordered: do the win first (15 min), then watch Chapter 1, then the course.
 * The course is the only paid ask on the page.
 */
export default function GuideThanksPage() {
  return (
    <main className="guide-page fw min-h-screen">
      <header className="fw-hero">
        <div className="fw-wrap">
          <p className="fw-eyebrow">You&apos;re in</p>
          <h1>Here&apos;s Chapter 1 and your guide.</h1>
          <p className="fw-lede">
            A copy is on its way to your inbox, so you can come back to it. Start with the guide
            if you have 15 minutes right now; it gets you a real result today.
          </p>
          <div className="fw-actions">
            <Link href="/guide/read" className="fw-btn">Open Your First AI Win →</Link>
            <a href="/guide.pdf" className="fw-btn fw-btn--ghost">Download the PDF</a>
          </div>
        </div>
      </header>

      <div className="fw-wrap fw-body">
        <section>
          <p className="fw-eyebrow">{FOUNDATIONS_NAME} · Chapter 1 · 7 min</p>
          <h2>What AI actually is, and what it gets wrong</h2>
          <p>
            Why it sounds confident when it is wrong, what it knows versus what you give it, and
            the mindset that makes it useful: treat it like a capable new hire whose work you check.
          </p>
          <video
            className="fw-video"
            controls
            preload="metadata"
            playsInline
            poster="/foundations/ch01-poster.jpg"
          >
            <source src="/foundations/ch01-lecture.mp4" type="video/mp4" />
            <track kind="captions" src="/foundations/ch01-lecture.vtt" srcLang="en" label="English" default />
          </video>
        </section>

        <section className="fw-next">
          <p className="fw-eyebrow">The other 11 chapters</p>
          <h2>Turn one task into a routine you trust.</h2>
          <p>
            Chapter 1 ends with picking one real task from your week. The rest of the course turns
            it into a checked, repeatable routine: prompting, context and files, custom
            instructions, checking the work, research, documents, and your own assistant. Works in
            ChatGPT, Claude, or Gemini. No coding.
          </p>
          <Link href="/education/ai-foundations?utm_source=guide&utm_medium=thanks&utm_campaign=first-win" className="fw-btn">
            Get {FOUNDATIONS_NAME}, {FOUNDATIONS_PRICE} →
          </Link>
          <p className="fw-small">One-time payment. Self-paced.</p>
        </section>

        <p className="fw-small">
          Rather have it built for you?{' '}
          <a href={DISCOVERY_CALL_URL} target="_blank" rel="noopener noreferrer">Book a free 15-minute call</a>.
        </p>
      </div>

      <footer className="fw-foot">© 2026 AIxDesign · aixdesign.dev</footer>
    </main>
  )
}
