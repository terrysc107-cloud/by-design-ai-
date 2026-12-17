'use client'

import { FormEvent, useMemo, useState } from 'react'
import { QUESTIONS, gapsFor, type Answers } from '@/lib/assessment'
import { bookDiscoveryCall } from '@/lib/cta'
import { trackConversion } from '@/lib/analytics'

type Stage = 'quiz' | 'results' | 'done'

export default function AssessmentFlow() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Answers>({})
  const [stage, setStage] = useState<Stage>('quiz')
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const gaps = useMemo(() => gapsFor(answers), [answers])
  const q = QUESTIONS[step]

  function choose(optionId: string) {
    setAnswers(a => ({ ...a, [q.id]: optionId }))
    if (step < QUESTIONS.length - 1) setStep(step + 1)
    else {
      setStage('results')
      trackConversion('cta_click', { content_type: 'assessment_complete' })
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    const form = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>
    setSending(true)
    try {
      const res = await fetch('/api/assessment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, answers }),
      })
      if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || 'Something went wrong. Please try again.')
      trackConversion('lead', { source: 'assessment' })
      setStage('done')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
    } finally {
      setSending(false)
    }
  }

  if (stage === 'quiz') {
    return (
      <section className="as-wrap">
        <p className="as-kicker">Free needs check · 2 minutes</p>
        <div className="as-progress" aria-label={`Question ${step + 1} of ${QUESTIONS.length}`}>
          <span style={{ width: `${((step + 1) / QUESTIONS.length) * 100}%` }} />
        </div>
        <p className="as-count">Question {step + 1} of {QUESTIONS.length}</p>
        <h1>{q.prompt}</h1>
        <div className="as-options">
          {q.options.map(o => (
            <button key={o.id} type="button" className={answers[q.id] === o.id ? 'is-picked' : ''} onClick={() => choose(o.id)}>
              {o.label}
            </button>
          ))}
        </div>
        {step > 0 ? <button type="button" className="as-back" onClick={() => setStep(step - 1)}>← Back</button> : null}
      </section>
    )
  }

  if (stage === 'done') {
    return (
      <section className="as-wrap">
        <p className="as-kicker">You&apos;re all set</p>
        <h1>Thanks. Now pick a time for your free 15-minute call.</h1>
        <p className="as-lede">We have your answers, so the call starts with your business, not a sales pitch. We will walk through your top gaps and what we would build first.</p>
        <button type="button" className="as-primary" onClick={bookDiscoveryCall}>Pick a time for my call <span>↗</span></button>
      </section>
    )
  }

  return (
    <section className="as-wrap">
      <p className="as-kicker">Your results</p>
      <h1>{gaps.length ? `We found ${gaps.length} place${gaps.length === 1 ? '' : 's'} your business could be leaking time or customers.` : 'Your basics look covered.'}</h1>
      {gaps.length ? (
        <ol className="as-gaps">
          {gaps.map(g => (
            <li key={g.id}>
              <strong>{g.title}</strong>
              <p>{g.why}</p>
              <span>What fixes it: {g.fix}</span>
            </li>
          ))}
        </ol>
      ) : (
        <p className="as-lede">Nice work. There may still be custom apps, portals or automations worth building. Tell us what slows you down on a quick call.</p>
      )}

      <form className="as-form" onSubmit={submit}>
        <h2>Get your plan on a free 15-minute call</h2>
        <p>Leave your details so we can look at your business before the call. Then pick a time.</p>
        <div className="as-fields">
          <label>Your name<input name="name" required autoComplete="name" /></label>
          <label>Business name<input name="business" autoComplete="organization" /></label>
          <label>Email<input name="email" type="email" required autoComplete="email" /></label>
          <label>Phone (optional)<input name="phone" type="tel" autoComplete="tel" /></label>
          <label className="as-wide">Anything else we should know? (optional)<textarea name="notes" rows={3} /></label>
          <input className="as-hp" name="company_site" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        </div>
        {error ? <p className="as-error" role="alert">{error}</p> : null}
        <button type="submit" className="as-primary" disabled={sending}>{sending ? 'Sending…' : 'Continue to book my call'} <span>→</span></button>
        <p className="as-fine">We only use this to prepare for your call. No spam, and you can ask us to delete it any time.</p>
      </form>
      <button type="button" className="as-back" onClick={() => { setStage('quiz'); setStep(QUESTIONS.length - 1) }}>← Change my answers</button>
    </section>
  )
}
