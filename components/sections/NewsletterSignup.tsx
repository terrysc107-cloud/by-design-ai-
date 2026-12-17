'use client'

import { useState } from 'react'
import { trackConversion } from '@/lib/analytics'

type Props = {
  /** Where this instance lives — stored on the subscriber row. */
  source?: 'newsletter' | 'footer' | 'blog' | 'education' | 'ai-foundations'
  /** 'card' = bordered block with heading (blog). 'inline' = compact (footer). */
  variant?: 'card' | 'inline'
  heading?: string
  blurb?: string
  className?: string
  theme?: 'dark' | 'light'
  /** Small label above the heading. */
  eyebrow?: string
  /** Submit button text. */
  cta?: string
}

export default function NewsletterSignup({
  source = 'newsletter',
  variant = 'card',
  heading = 'One useful AI move a week.',
  blurb = 'Short, practical notes on putting AI and automation to work in a business like yours. No hype, no filler. Unsubscribe any time.',
  className = '',
  theme = 'dark',
  eyebrow = 'Newsletter',
  cta = 'Subscribe →',
}: Props) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    setStatus('loading')
    setErrorMsg('')
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), source }),
      })
      if (res.ok) {
        setStatus('done')
        trackConversion('subscribe', { location: source })
      } else {
        const data = await res.json().catch(() => null)
        throw new Error(data?.error || 'Request failed')
      }
    } catch (err) {
      setStatus('error')
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
    }
  }

  const form =
    status === 'done' ? (
      <p className={`${theme === 'light' ? 'text-[#2878FF]' : 'text-[#73D7F3]'} text-sm font-medium tracking-wide`}>
        You&apos;re on the list — check your inbox. ✓
      </p>
    ) : (
      <form
        onSubmit={handleSubmit}
        className={variant === 'inline' ? 'flex flex-col sm:flex-row gap-3' : 'flex flex-col gap-3'}
      >
        <input
          type="email"
          placeholder="Your email address"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
          aria-label="Email address"
          className={`flex-1 outline-none px-4 py-3 text-sm transition-colors duration-200 ${theme === 'light' ? 'bg-white border border-[#D7E0EB] focus:border-[#2878FF] text-[#09111F] placeholder:text-[#7B8796]' : 'bg-transparent border border-white/15 focus:border-[#2878FF] text-white placeholder:text-white/30'}`}
        />
        <button
          type="submit"
          disabled={status === 'loading'}
          className={`${theme === 'light' ? 'bg-[#09111F] text-white hover:bg-[#2878FF]' : 'bg-[#2878FF] text-white hover:bg-white hover:text-[#09111F]'} px-6 py-3 text-xs tracking-widest disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap transition-colors`}
        >
          {status === 'loading' ? 'Subscribing…' : cta}
        </button>
      </form>
    )

  if (variant === 'inline') {
    return (
      <div className={className}>
        {form}
        {errorMsg && <p className="text-red-400 text-xs mt-2">{errorMsg}</p>}
      </div>
    )
  }

  return (
    <div className={`${theme === 'light' ? 'border border-[#D7E0EB] bg-white' : 'border border-white/15 bg-white/5'} p-8 ${className}`}>
      <p className={`${theme === 'light' ? 'text-[#2878FF]' : 'text-[#73D7F3]'} text-[10px] tracking-[0.35em] uppercase font-medium mb-3`}>{eyebrow}</p>
      <h3 className={`${theme === 'light' ? 'text-[#09111F]' : 'text-white'} text-xl md:text-2xl font-semibold tracking-tight leading-tight mb-3`}>
        {heading}
      </h3>
      <p className={`${theme === 'light' ? 'text-[#526071]' : 'text-white/55'} text-sm leading-relaxed mb-5`}>{blurb}</p>
      {form}
      {errorMsg && <p className="text-red-400 text-xs mt-2">{errorMsg}</p>}
    </div>
  )
}
