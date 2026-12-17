'use client'

import Link from 'next/link'
import { trackConversion } from '@/lib/analytics'
import { FOUNDATIONS_PRICE } from '@/lib/education'

/**
 * AI Foundations promo card. Links to the sales page, not straight to the GHL
 * checkout: cold traffic needs the page, and the page owns affiliate tracking.
 */
export default function FoundationsPromo({ placement, className = '' }: { placement: string; className?: string }) {
  return (
    <aside className={`rounded-2xl border border-silver bg-white p-6 sm:p-8 grid gap-6 sm:grid-cols-[1fr_200px] items-center ${className}`}>
      <div>
        <p className="text-blue text-[11px] tracking-[0.2em] uppercase font-semibold">New to AI? Start here</p>
        <h3 className="text-ink text-2xl font-semibold tracking-tight leading-tight mt-2">AI Foundations</h3>
        <p className="text-slate text-[15px] leading-relaxed mt-2">
          A self-paced beginner course. 12 short chapters, real projects, and your first AI win in 15 minutes. No coding.
        </p>
        <Link
          href="/education/ai-foundations"
          onClick={() => trackConversion('cta_click', { cta: 'foundations_promo', location: placement })}
          className="cta-btn !text-white mt-5 px-5 py-3 text-sm"
        >
          See the course{FOUNDATIONS_PRICE ? `, ${FOUNDATIONS_PRICE}` : ''} →
        </Link>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/foundations/poster.webp" alt="AI Foundations, Chapter 1 title card" loading="lazy" className="w-full rounded-xl border border-silver" />
    </aside>
  )
}
