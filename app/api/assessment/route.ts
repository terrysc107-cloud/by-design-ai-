import { NextRequest, NextResponse } from 'next/server'
import { getResend, FROM_EMAIL, LEAD_NOTIFY_EMAIL } from '@/lib/resend'
import { assessmentNotifyEmail } from '@/lib/emails'
import { getSupabase, hasSupabase } from '@/lib/supabase'
import { cleanAnswers, gapsFor } from '@/lib/assessment'

/**
 * Needs check submissions. The visitor already saw their results on the page;
 * this only records the lead and tells Terry. Nothing is emailed to the
 * visitor (Terry clears every outbound email first), and the lead is NOT put
 * in the AI Foundations drip.
 */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const clip = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>
  try {
    const raw = await req.text()
    if (raw.length > 8_000) return NextResponse.json({ error: 'Too large' }, { status: 413 })
    body = JSON.parse(raw)
  } catch {
    return NextResponse.json({ error: 'Invalid input' }, { status: 400 })
  }

  if (clip(body.company_site, 200)) return NextResponse.json({ success: true }) // honeypot

  const name = clip(body.name, 120)
  const email = clip(body.email, 200).toLowerCase()
  const business = clip(body.business, 160)
  const phone = clip(body.phone, 40)
  const notes = clip(body.notes, 1000)
  if (!name || !EMAIL.test(email)) {
    return NextResponse.json({ error: 'Please add your name and a valid email.' }, { status: 400 })
  }

  const answers = cleanAnswers(body.answers)
  const gaps = gapsFor(answers)

  if (hasSupabase()) {
    try {
      // ignoreDuplicates: never rewrite an existing lead or restart their drip.
      await getSupabase().from('bda_leads').upsert(
        { name, email, source: 'assessment', drip_stage: 0, drip_next_at: null, unsubscribed: false, updated_at: new Date().toISOString() },
        { onConflict: 'email', ignoreDuplicates: true },
      )
    } catch (err) {
      console.error('Assessment lead upsert failed (non-fatal):', err)
    }
  }

  if (!process.env.RESEND_API_KEY) {
    console.error('RESEND_API_KEY not set: assessment not delivered to owner')
    return NextResponse.json({ success: true })
  }
  try {
    const mail = assessmentNotifyEmail({ name, email, business, phone, notes, answers, gaps })
    await getResend().emails.send({ from: FROM_EMAIL, to: LEAD_NOTIFY_EMAIL, replyTo: email, ...mail })
  } catch (err) {
    console.error('Assessment notify failed:', err)
  }
  return NextResponse.json({ success: true })
}
