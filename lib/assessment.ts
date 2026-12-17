/**
 * The 2-minute needs check (/assessment). Shared by the page and the API so
 * the server recomputes gaps from answer ids and never trusts client text.
 *
 * Each answer can flag one gap. A gap names the service (from lib/services.ts)
 * that fixes it. No scores, percentages or dollar figures: copy rules forbid
 * results numbers, and a quiz cannot know them anyway.
 */

import { INDUSTRIES } from './industries'
import { SERVICE_GROUPS } from './services'

export type Gap = { id: string; title: string; why: string; fix: string; weight: number }

type Option = { id: string; label: string; gap?: Gap }
export type Question = { id: string; prompt: string; options: Option[] }

const g = (id: string, title: string, why: string, fix: string, weight: number): Gap => ({ id, title, why, fix, weight })

export const QUESTIONS: Question[] = [
  {
    id: 'industry',
    prompt: 'What kind of business do you run?',
    options: [...INDUSTRIES.map(i => ({ id: i.slug, label: i.label })), { id: 'other', label: 'Something else' }],
  },
  {
    id: 'calls',
    prompt: 'When the phone rings and nobody can pick up, what happens?',
    options: [
      { id: 'answered', label: 'Someone almost always answers' },
      { id: 'voicemail', label: 'It goes to voicemail and we call back later', gap: g('calls', 'Missed calls are walking away', 'Most callers will not leave a voicemail. They call the next business instead.', 'AI phone receptionist', 3) },
      { id: 'unsure', label: 'Honestly, I do not know how many we miss', gap: g('calls', 'You cannot see the calls you miss', 'If nobody tracks missed calls, nobody knows how much work they cost.', 'AI phone receptionist', 3) },
    ],
  },
  {
    id: 'followup',
    prompt: 'How fast do new web forms, texts and messages get a reply?',
    options: [
      { id: 'minutes', label: 'Within minutes' },
      { id: 'sameday', label: 'Same day, usually', gap: g('followup', 'Leads cool off before you reply', 'The first business to answer usually gets the job.', 'Missed-call text-back and lead follow-up', 2) },
      { id: 'days', label: 'It can take a day or more', gap: g('followup', 'Slow follow-up is losing leads', 'By the time you reply, many people have already booked someone else.', 'Missed-call text-back and lead follow-up', 3) },
    ],
  },
  {
    id: 'reviews',
    prompt: 'How do you get Google reviews?',
    options: [
      { id: 'system', label: 'We ask every customer, automatically' },
      { id: 'sometimes', label: 'We ask when we remember', gap: g('reviews', 'Reviews depend on memory', 'Happy customers rarely leave a review unless someone asks at the right moment.', 'Review management', 2) },
      { id: 'never', label: 'We do not really ask', gap: g('reviews', 'Your reviews are not working for you', 'People compare stars before they call. Few reviews sends them to a competitor.', 'Review management', 3) },
    ],
  },
  {
    id: 'website',
    prompt: 'How do you feel about your website?',
    options: [
      { id: 'good', label: 'It is current and works well on phones' },
      { id: 'dated', label: 'It is outdated or hard to use on a phone', gap: g('website', 'Your website is turning people away', 'Most people find you on a phone. A slow or dated site makes them hit back.', 'Website design and care', 2) },
      { id: 'none', label: 'We do not have one (or just social media)', gap: g('website', 'You are hard to find online', 'Without a site, you depend on whatever Google and social show about you.', 'Website design and care', 3) },
    ],
  },
  {
    id: 'google',
    prompt: 'When someone nearby searches for what you do, do you show up?',
    options: [
      { id: 'top', label: 'Yes, near the top' },
      { id: 'sometimes', label: 'Sometimes, below competitors', gap: g('google', 'Competitors show up first', 'Local search and your Google listing decide who gets seen.', 'Local SEO and Google Business Profile', 2) },
      { id: 'unsure', label: 'I have not checked', gap: g('google', 'Your local search presence is unknown', 'If you have not checked, it is usually worth a look.', 'Local SEO and Google Business Profile', 2) },
    ],
  },
  {
    id: 'admin',
    prompt: 'How much of your week goes to admin: scheduling, emails, paperwork?',
    options: [
      { id: 'little', label: 'Very little, it is handled' },
      { id: 'some', label: 'A few hours, it adds up', gap: g('admin', 'Admin is eating your week', 'Scheduling, inbox and paperwork are the easiest work to hand to a system.', 'Inbox and admin automation', 1) },
      { id: 'lots', label: 'Too much: nights and weekends', gap: g('admin', 'You are doing admin after hours', 'Owner time spent on admin is time not spent growing the business.', 'Inbox and admin automation', 3) },
    ],
  },
  {
    id: 'billing',
    prompt: 'How do you handle invoices and late payments?',
    options: [
      { id: 'auto', label: 'Invoices and reminders go out automatically' },
      { id: 'manual', label: 'We chase payments by hand', gap: g('billing', 'You are chasing money by hand', 'Automatic reminders get paid without the awkward phone calls.', 'Billing and payment reminders', 2) },
      { id: 'na', label: 'Customers pay up front' },
    ],
  },
  {
    id: 'booking',
    prompt: 'How do customers book with you?',
    options: [
      { id: 'online', label: 'They book online with reminders' },
      { id: 'phone', label: 'By phone, text or DM only', gap: g('booking', 'Booking depends on you being free', 'Every booking that needs a call or a text back waits until you can answer.', 'Online booking and reminders', 2) },
      { id: 'na', label: 'Booking does not apply to us' },
    ],
  },
  {
    id: 'social',
    prompt: 'How active are your social pages?',
    options: [
      { id: 'active', label: 'We post regularly' },
      { id: 'rare', label: 'Rarely, nobody has time', gap: g('social', 'Your pages look quiet', 'An inactive page makes people wonder if you are still open.', 'Social media and short video', 1) },
    ],
  },
]

export type Answers = Record<string, string>

/** Validated answers only; anything unknown is dropped. */
export function cleanAnswers(raw: unknown): Answers {
  const out: Answers = {}
  if (!raw || typeof raw !== 'object') return out
  for (const q of QUESTIONS) {
    const v = (raw as Record<string, unknown>)[q.id]
    if (typeof v === 'string' && q.options.some(o => o.id === v)) out[q.id] = v
  }
  return out
}

/** Gaps flagged by the answers, biggest first. */
export function gapsFor(answers: Answers): Gap[] {
  return QUESTIONS.flatMap(q => q.options.find(o => o.id === answers[q.id])?.gap ?? [])
    .sort((a, b) => b.weight - a.weight)
}

export function answerLabel(qid: string, aid: string): string {
  return QUESTIONS.find(q => q.id === qid)?.options.find(o => o.id === aid)?.label ?? aid
}

/** Self-check: run `node --import tsx lib/assessment.ts`. */
if (process.argv[1]?.endsWith('assessment.ts')) {
  const assert = (c: unknown, m: string) => { if (!c) throw new Error(m) }
  assert(gapsFor({}).length === 0, 'no answers, no gaps')
  const a = cleanAnswers({ calls: 'voicemail', reviews: 'never', admin: 'some', bogus: 'x', website: 'hacked' })
  assert(!('bogus' in a) && !('website' in a), 'unknown answers dropped')
  const gaps = gapsFor(a)
  assert(gaps.length === 3 && gaps[0].weight >= gaps[2].weight, 'gaps sorted by weight')
  const names = new Set(SERVICE_GROUPS.flatMap(x => x.services.map(s => s.name)))
  for (const q of QUESTIONS) for (const o of q.options) if (o.gap) assert(names.has(o.gap.fix), `unknown service ${o.gap.fix}`)
  console.log('assessment self-check OK')
}
