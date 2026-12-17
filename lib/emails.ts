import { QUESTIONS, answerLabel } from './assessment'
import { SITE_URL } from './resend'
import type { IntakeSubmission } from './ai-review'
import { DRIP_TOTAL } from './drip'
import { FOUNDATIONS_NAME, FOUNDATIONS_PRICE } from './education'

// Current AIxDesign visual system. The blue/silver/ink palette supersedes
// the legacy gold email direction; keep these values aligned with
// brand/AIxDesign-Brand-Kit/BRAND-GUIDE.md.
const BLUE = '#2878FF'
const INK = '#09111F'
const CYAN = '#73D7F3'
const PAPER = '#F7F9FC'
const SILVER = '#E3EAF3'
const SLATE = '#526071'
const CALL_URL = 'https://calendly.com/terrysc107/15-min-ai-discovery-call'

/**
 * The course: AI Foundations ($47, GHL). Primary destination for the guide
 * funnel since 2026-12-16, when My AI Board (runyouraiboard.com) was hidden.
 * Points at the sales page, not straight at checkout, so readers see the
 * preview first. UTM-tagged so PostHog can attribute visits to this list.
 */
const COURSE_URL =
  `${SITE_URL}/education/ai-foundations?utm_source=email&utm_medium=email&utm_campaign=first-win-drip`
const COURSE_CTA = `Get ${FOUNDATIONS_NAME}, ${FOUNDATIONS_PRICE} →`

/** The discovery call: the done-for-you path in stage 6. */
const DISCOVERY_CALL_URL =
  'https://calendly.com/terrysc107/15-min-ai-discovery-call'

// Downloadable PDF guide. Override with GUIDE_PDF_URL if hosted elsewhere.
export const GUIDE_PDF_URL = process.env.GUIDE_PDF_URL || `${SITE_URL}/guide.pdf`

type Email = { subject: string; html: string; text: string }

/**
 * ── The email design system ─────────────────────────────────────────────────
 *
 * TYPEFACE. The old stack was `-apple-system, Segoe UI, Roboto, Helvetica,
 * Arial, sans-serif`, which is the default-looking stack every automated email
 * on earth uses, and it reads as one.
 *
 * The fix is NOT a webfont. Gmail strips @font-face and Outlook on Windows
 * renders through Word, so a loaded font reaches a minority of opens and
 * everyone else lands on the fallback anyway. The fix is a distinctive stack
 * that is ALREADY INSTALLED.
 *
 * So: a warm transitional serif for everything that is read. Iowan Old Style
 * and Charter ship on Apple devices, Georgia is on essentially every Windows
 * machine, and all three are the same kind of face, so it degrades WITHIN a
 * look instead of falling off a cliff into Arial. Sans is kept for the eyebrow,
 * the buttons and the captions, where letterspaced uppercase reads as interface
 * rather than prose.
 *
 * SCALE. One size for everything is the other half of why the old emails looked
 * generated. Five deliberate steps below, and headlines carry negative tracking
 * the way the site's display type does.
 */
const SERIF = `'Iowan Old Style', Charter, Georgia, 'Times New Roman', serif`
const SANS = `Geist, 'Helvetica Neue', 'Segoe UI', system-ui, sans-serif`

const TYPE = {
  eyebrow: `font-family:${SANS};font-size:11px;letter-spacing:3px;text-transform:uppercase;font-weight:600;`,
  h1: `font-family:${SERIF};font-size:30px;line-height:1.22;letter-spacing:-0.4px;font-weight:600;`,
  lede: `font-family:${SERIF};font-size:19px;line-height:1.5;`,
  body: `font-family:${SERIF};font-size:16px;line-height:1.65;`,
  small: `font-family:${SANS};font-size:13px;line-height:1.5;`,
} as const

/**
 * Text masthead by design: remote images are blocked by default in many email
 * clients. The signal bars make the current brand recognizable even with every
 * image disabled.
 */
function masthead(): string {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-bottom:1px solid ${SILVER};">
    <tr>
      <td style="padding:0 0 20px;">
        <span style="display:inline-block;vertical-align:middle;width:9px;height:9px;border-radius:3px;background:${CYAN};margin-right:8px;"></span>
        <span style="font-family:${SANS};font-size:17px;font-weight:700;color:${INK};letter-spacing:-0.3px;">AIxDesign</span>
      </td>
      <td align="right" style="padding:0 0 20px;color:${BLUE};${TYPE.eyebrow}">The Operator Signal</td>
    </tr>
  </table>`
}

// Shared current-brand email shell. It stays table-based and fully inline for
// Gmail and Outlook compatibility; no important meaning depends on an image.
function wrap(inner: string, footer?: string, preheader?: string): string {
  const preheaderHtml = preheader
    ? `<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;height:0;width:0;">${preheader}</div>`
    : ''
  return `<!doctype html>
<html>
  <body style="margin:0;padding:0;background:${PAPER};font-family:${SERIF};">
    ${preheaderHtml}
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${PAPER};padding:32px 14px;">
      <tr><td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border:1px solid ${SILVER};border-radius:18px;">
          <tr><td style="padding:32px 34px 38px;">
            ${masthead()}
            <div style="height:28px;line-height:28px;">&nbsp;</div>
            ${inner}
          </td></tr>
        </table>
        <p style="margin:20px 0 0;color:#7A8796;${TYPE.small}">AIxDesign · aixdesign.dev${footer ? `<br/>${footer}` : ''}</p>
      </td></tr>
    </table>
  </body>
</html>`
}

function primaryButton(href: string, label: string): string {
  return `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 28px;"><tr><td style="background:${BLUE};border-radius:8px;"><a href="${href}" style="display:inline-block;padding:14px 24px;color:#ffffff;font-family:${SANS};font-size:13px;letter-spacing:1.3px;text-transform:uppercase;text-decoration:none;font-weight:700;">${label}</a></td></tr></table>`
}

function eyebrow(text: string): string {
  return `<p style="margin:0 0 12px;color:${BLUE};${TYPE.eyebrow}">${text}</p>`
}

function h1(text: string): string {
  return `<h1 style="margin:0 0 18px;color:${INK};${TYPE.h1}">${text}</h1>`
}

function lede(text: string): string {
  return `<p style="margin:0 0 22px;color:${INK};${TYPE.lede}">${text}</p>`
}

function p(text: string): string {
  return `<p style="margin:0 0 18px;color:${SLATE};${TYPE.body}">${text}</p>`
}

/**
 * An image with a caption.
 *
 * `alt` is load-bearing rather than an accessibility afterthought: with images
 * blocked, which is the default in a lot of clients, the alt text IS what the
 * reader gets, so it says what the picture shows instead of naming the file.
 * Nothing in any of these emails depends on an image rendering.
 */
function figure(src: string, alt: string, caption?: string): string {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 24px;">
    <tr><td>
      <img src="${src}" alt="${alt}" width="472" style="display:block;width:100%;max-width:472px;border:1px solid rgba(40,120,255,0.18);" />
    </td></tr>
    ${caption ? `<tr><td style="padding-top:8px;"><p style="margin:0;color:#7A8796;${TYPE.small}">${caption}</p></td></tr>` : ''}
  </table>`
}

function first(name: string): string {
  return name.trim().split(/\s+/)[0] || 'there'
}

function unsubFooter(unsubscribeUrl: string): string {
  return `Not useful? <a href="${unsubscribeUrl}" style="color:#7A8796;text-decoration:underline;">Unsubscribe</a> anytime.`
}

// ── Guide delivery (sent immediately on signup) ─────────────────────────────
/**
 * Delivers the free Chapter 1 + "Your First AI Win" (replaced The Board Method
 * 2026-12-16). The thanks page already showed both; this is the copy they can
 * come back to, so it links the thanks page (the video) first.
 */
export function guideEmail(name: string): Email {
  const thanksUrl = `${SITE_URL}/guide/thanks`
  const guideUrl = `${SITE_URL}/guide/read`
  const inner =
    eyebrow('Your free Chapter 1') +
    h1('Your First AI Win') +
    lede(`Hey ${first(name)}, here's everything in one place.`) +
    figure(`${SITE_URL}/foundations/ch01-poster.jpg`, 'AI Foundations, Chapter 1: What AI Actually Is') +
    p('<strong>Start with the guide</strong> if you have 15 minutes: pick one thing you have been putting off, paste one of three tested prompts, and check the answer like the boss.') +
    primaryButton(guideUrl, 'Open Your First AI Win →') +
    p(`Then watch <a href="${thanksUrl}" style="color:${BLUE};text-decoration:underline;">Chapter 1 (7 min)</a>: what AI actually is, and what it gets wrong. Prefer paper? <a href="${GUIDE_PDF_URL}" style="color:${BLUE};text-decoration:underline;">Download the PDF</a>.`) +
    p(`Over the next three weeks I'll send ${DRIP_TOTAL} short notes, one useful habit each. No fluff.`) +
    p('— The AIxDesign team')
  return {
    subject: 'Your free Chapter 1 + First AI Win guide',
    html: wrap(inner),
    text: `Hey ${first(name)},

Here's everything in one place.

Your First AI Win (15 minutes, 3 tested prompts): ${guideUrl}
Chapter 1, What AI Actually Is (7 min): ${thanksUrl}
The guide as a PDF: ${GUIDE_PDF_URL}

Over the next three weeks I'll send ${DRIP_TOTAL} short notes, one useful habit each.

— The AIxDesign team`,
  }
}

// ── Newsletter welcome (sent immediately on subscribe) ──────────────────────
export function newsletterWelcomeEmail(name: string | undefined, unsubscribeUrl: string): Email {
  const greeting = name && name.trim() ? `Hey ${first(name)},` : 'Hey there,'
  const inner =
    h1('You’re on the list.') +
    p(greeting) +
    p("Thanks for subscribing. Roughly once a week I'll send one short, practical note on putting AI and automation to work in a business like yours — real moves, no hype, no filler.") +
    p('Want a head start? Grab the free guide — the 10 things in your business you should never do manually:') +
    primaryButton(`${SITE_URL}/guide`, 'Read the Guide →') +
    p(`New to AI? <a href="${COURSE_URL}" style="color:${BLUE};text-decoration:underline;">${FOUNDATIONS_NAME}</a> is the place to start: 12 short chapters that turn one real task from your week into a checked, repeatable routine. ${FOUNDATIONS_PRICE}, one time.`) +
    p('And whenever you want a second set of eyes on your setup, book a free 15-minute call:') +
    `<p style="margin:0 0 18px;"><a href="${CALL_URL}" style="color:${BLUE};font-size:14px;text-decoration:underline;">Book a free discovery call →</a></p>` +
    p('— The AIxDesign team')
  const text = `${greeting}

Thanks for subscribing. About once a week I'll send one short, practical note on putting AI and automation to work in a business like yours — real moves, no hype.

Read the free guide: ${SITE_URL}/guide
New to AI? Start with ${FOUNDATIONS_NAME} (${FOUNDATIONS_PRICE}): ${COURSE_URL}
Book a free 15-minute call: ${CALL_URL}

— The AIxDesign team

Unsubscribe: ${unsubscribeUrl}`
  return {
    subject: 'You’re on the list — AIxDesign',
    html: wrap(inner, unsubFooter(unsubscribeUrl)),
    text,
  }
}

// ── Internal: new subscriber notification ───────────────────────────────────
/**
 * Build Lab waitlist confirmation.
 *
 * Sent instead of the generic newsletter welcome when someone joins from
 * runyouraiboard.com/build-lab. They asked about one specific thing; opening
 * with "thanks for subscribing" would read as a bait-and-switch even though
 * they are, in fact, now subscribed. So it confirms the Lab first and mentions
 * the weekly note second — which is the honest ordering of what just happened.
 *
 * NO DATE, NO SEAT COUNT, NO COUNTDOWN. There is no scheduled run yet, and an
 * email is exactly where invented urgency would be easiest to slip in and
 * hardest to take back.
 */
export function buildLabWaitlistEmail(name: string | undefined, unsubscribeUrl: string): Email {
  const greeting = name && name.trim() ? `Hey ${first(name)},` : 'Hey there,'
  const inner =
    h1('You’re on the Build Lab list.') +
    p(greeting) +
    p(
      'The Build Lab is a live, small-group session where we build one real feature end to end — and you watch every decision, including the ones that go wrong.'
    ) +
    p(
      'There’s no date yet. That’s the honest answer: when there is one, you’ll hear before it goes anywhere else. Nothing has been charged and nothing is reserved — it’s a list, not a ticket.'
    ) +
    p(
      'In the meantime, if you’re newer to AI, AI Foundations is the self-paced place to start: 12 short chapters that turn one real task from your week into a checked, repeatable routine.'
    ) +
    primaryButton(COURSE_URL, 'See AI Foundations →') +
    p(
      'You’ll also get the weekly AIxDesign note — one short, practical read on putting AI to work in a business. Unsubscribe any time; it won’t affect your spot on the list.'
    ) +
    p('— The AIxDesign team')
  const text = `${greeting}

You're on the Build Lab list.

The Build Lab is a live, small-group session where we build one real feature end to end — and you watch every decision, including the ones that go wrong.

There's no date yet. When there is one, you'll hear before it goes anywhere else. Nothing has been charged and nothing is reserved — it's a list, not a ticket.

In the meantime, if you're newer to AI, AI Foundations is the self-paced place to start: ${COURSE_URL}

You'll also get the weekly AIxDesign note. Unsubscribe any time; it won't affect your spot on the list.

— The AIxDesign team

Unsubscribe: ${unsubscribeUrl}`
  return {
    subject: 'You’re on the Build Lab list — AIxDesign',
    html: wrap(inner, unsubFooter(unsubscribeUrl), 'No date yet — you’ll hear first when there is one.'),
    text,
  }
}

export function aiFoundationsWaitlistEmail(name: string | undefined, unsubscribeUrl: string): Email {
  const greeting = name && name.trim() ? `Hey ${first(name)},` : 'Hey there,'
  const inner =
    h1('You’re on the AI Foundations list.') +
    p(greeting) +
    p(
      'AI Foundations is a self-paced course: 12 short narrated chapters that take one real task from your week and turn it into a checked, repeatable routine in ChatGPT, Claude, or Gemini.'
    ) +
    p(
      `Enrollment is open now: ${FOUNDATIONS_PRICE}, one time, and you keep access. Nothing has been charged by joining this list.`
    ) +
    primaryButton(COURSE_URL, 'See what’s inside →') +
    p(
      'You’ll also get the weekly AIxDesign note, one short, practical read on putting AI to work. Unsubscribe any time.'
    ) +
    p('The AIxDesign team')
  const text = `${greeting}

You're on the AI Foundations list.

AI Foundations is a self-paced course: 12 short narrated chapters that take one real task from your week and turn it into a checked, repeatable routine in ChatGPT, Claude, or Gemini.

Enrollment is open now: ${FOUNDATIONS_PRICE}, one time. Nothing has been charged by joining this list.

See what's inside: ${COURSE_URL}

You'll also get the weekly AIxDesign note. Unsubscribe any time.

The AIxDesign team

Unsubscribe: ${unsubscribeUrl}`
  return {
    subject: 'You’re on the AI Foundations list',
    html: wrap(inner, unsubFooter(unsubscribeUrl), 'Enrollment is open now.'),
    text,
  }
}

export function subscriberNotifyEmail(email: string, source: string): Email {
  const subject = `New newsletter subscriber: ${email}`
  const html = `<div style="font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;font-size:15px;line-height:1.6;color:${INK};">
    <p style="margin:0 0 8px;"><strong>New newsletter subscriber</strong></p>
    <p style="margin:0;">Email: <a href="mailto:${email}">${email}</a></p>
    <p style="margin:0;">Source: ${source}</p>
  </div>`
  const text = `New newsletter subscriber\nEmail: ${email}\nSource: ${source}`
  return { subject, html, text }
}

// ── Weekly newsletter issue (sent to all active subscribers) ────────────────
function emailImage(url: string): string {
  return `<img src="${url}" width="456" alt="" style="display:block;width:100%;max-width:456px;height:auto;margin:0 0 24px;border:0;outline:none;" />`
}

export function newsletterIssueEmail(
  issue: {
    subject: string
    preheader?: string | null
    intro: string
    body: { heading: string; body: string }[]
    cta_label?: string | null
    cta_url?: string | null
    featured_post_title?: string | null
    featured_post_url?: string | null
    hero_image_url?: string | null
    inline_image_url?: string | null
  },
  name: string | undefined,
  unsubscribeUrl: string
): Email {
  const greeting = name && name.trim() ? `Hey ${first(name)},` : 'Hey there,'
  const sections = issue.body
    .map(s => h1(s.heading) + s.body.split('\n').filter(Boolean).map(p).join(''))
    .join('')
  const featured =
    issue.featured_post_url && issue.featured_post_title
      ? p(`📄 New on the blog: <a href="${issue.featured_post_url}" style="color:${BLUE};text-decoration:underline;">${issue.featured_post_title}</a>`)
      : ''
  const cta = issue.cta_url ? primaryButton(issue.cta_url, issue.cta_label || 'Read more →') : ''

  const inner =
    (issue.hero_image_url ? emailImage(issue.hero_image_url) : '') +
    h1(issue.subject) +
    p(greeting) +
    issue.intro.split('\n').filter(Boolean).map(p).join('') +
    (issue.inline_image_url ? emailImage(issue.inline_image_url) : '') +
    sections +
    featured +
    cta +
    p('See you next week,<br/>— Terry, AIxDesign')

  const textSections = issue.body.map(s => `${s.heading}\n${s.body}`).join('\n\n')
  const text = `${greeting}

${issue.intro}

${textSections}
${issue.featured_post_url ? `\nNew on the blog: ${issue.featured_post_title} — ${issue.featured_post_url}` : ''}
${issue.cta_url ? `\n${issue.cta_label || 'Read more'}: ${issue.cta_url}` : ''}

See you next week,
— Terry, AIxDesign

Unsubscribe: ${unsubscribeUrl}`

  return {
    subject: issue.subject,
    html: wrap(inner, unsubFooter(unsubscribeUrl), issue.preheader || undefined),
    text,
  }
}

// ── Internal: newsletter issue ready to approve & send ──────────────────────
export function newsletterApprovalEmail(issue: { id: string; subject: string; approval_token: string }): Email {
  const approveUrl = `${SITE_URL}/api/newsletter/approve?token=${issue.approval_token}`
  const reviewCmd = `npx tsx --env-file=.env.local scripts/newsletter-review.ts --show ${issue.id.slice(0, 8)}`
  const subject = `📬 Newsletter ready to send: "${issue.subject}"`
  const inner =
    h1('This week’s newsletter is ready') +
    p(`The newsletter engine drafted this week’s issue:`) +
    p(`<strong>${issue.subject}</strong>`) +
    p('Preview the full issue and send a test to yourself before approving:') +
    `<pre style="margin:0 0 18px;padding:14px;background:${INK};color:${CYAN};font-size:13px;white-space:pre-wrap;border:1px solid rgba(115,215,243,0.28);">${reviewCmd}</pre>` +
    p('When it looks good, open the confirmation page. Opening this link does not approve or send anything:') +
    primaryButton(approveUrl, 'Review & confirm →') +
    p('Nothing goes out until you confirm approval on the next page.')
  const text = `This week's newsletter is ready: "${issue.subject}"

Preview + send yourself a test:
${reviewCmd}

Open the approval confirmation page (opening it does not approve or send):
${approveUrl}

Nothing goes out until you confirm approval on that page.

— AIxDesign newsletter engine`
  return { subject, html: wrap(inner), text }
}

// ── Drip sequence ───────────────────────────────────────────────────────────
type DripDef = { subject: string; heading: string; body: string[]; cta: string; ctaUrl?: string }

/**
 * THE DRIP: six emails at days 2, 4, 7, 10, 14, 21 after the free Chapter 1.
 *
 * REWRITTEN 2026-12-16 with the lead magnet. Each teaches one habit from AI
 * Foundations (Ch1, 3, 4, 6, 10) and ends on one thing to try, so a reader who
 * never buys still gets something. CTAs 1 to 5 go to the course sales page;
 * stage 6 is the done-for-you call. No stats, no invented stories.
 */
const DRIP_CONTENT: Record<number, DripDef> = {
  1: {
    subject: 'It sounds sure. That is not the same as right.',
    heading: 'AI predicts. It does not know.',
    body: [
      'Chapter 1 covered this, and it is the habit that matters most: an AI chat tool writes the most likely next words, based on what it learned and what you gave it. It sounds just as confident when it is wrong as when it is right.',
      'So treat it like a capable new hire on their first week. Quick, willing, and often good, but you check the work before it goes out, especially names, dates, and numbers.',
      '<strong>Try this today:</strong> after your next answer, reply "What in that answer are you least sure about?" You will usually get a useful list.',
    ],
    cta: COURSE_CTA,
  },
  2: {
    subject: 'The four parts of a prompt that works',
    heading: 'Goal, context, format, and what to do when unsure.',
    body: [
      'The three prompts in your guide all have the same shape. That is not an accident. Most weak answers come from a prompt missing one of four things.',
      '<strong>Goal:</strong> what you want done. <strong>Context:</strong> the facts it cannot know. <strong>Format:</strong> what you want back, and how long. <strong>When unsure:</strong> "If something is unclear, list your guesses so I can correct them."',
      'That last one is the one people skip, and it is what stops the AI quietly filling gaps with something plausible.',
      '<strong>Try this today:</strong> take a prompt you used this week and add the missing part. Change one thing at a time so you can see what helped.',
    ],
    cta: COURSE_CTA,
  },
  3: {
    subject: 'Stop re-explaining yourself to AI',
    heading: 'Write your context down once.',
    body: [
      'If you start every chat by explaining what you do, who you work with, and how you like things written, you are doing the same work over and over.',
      'Write a short brief instead: five or six lines on your work, your audience, your tone, and the facts that do not change. Paste it at the start of a chat, or save it in your tool\'s project or custom instructions so it is there every time.',
      'Keep facts and preferences separate, and keep out anything private: no passwords, account numbers, or patient or customer details. A brief should be something you would be fine putting on a sticky note.',
      '<strong>Try this today:</strong> write your five-line brief and use it in your next chat.',
    ],
    cta: COURSE_CTA,
  },
  4: {
    subject: 'The only errors that matter',
    heading: 'Critical or cosmetic: check in that order.',
    body: [
      'Reading AI output carefully is tiring if every comma feels like a problem. It gets easier with one split.',
      '<strong>Critical</strong> errors would cause harm or a wrong action if they went out: a wrong name, date, or number; an invented source or quote; private data; a promise or deadline nobody agreed to. <strong>Cosmetic</strong> is everything else: tone, length, layout.',
      'One critical error means it is not done, however good the rest reads. Cosmetic issues can wait, or be fixed with one follow-up.',
      '<strong>Try this today:</strong> before you send anything AI helped write, scan only for critical errors first. It takes about a minute.',
    ],
    cta: COURSE_CTA,
  },
  5: {
    subject: 'From one good answer to a routine',
    heading: 'The win you repeat is the one that pays.',
    body: [
      'One good answer saves you one afternoon. The real value is a task you do every week, set up so AI does the first draft and you do a quick, reliable check.',
      'A routine has six parts: what starts it, what goes in, the AI step, your review, what comes out, and when to stop and do it by hand. Write those down and the task stops depending on your memory or your mood.',
      `That is what AI Foundations builds, one chapter at a time: 12 short chapters that take one real task from your week and turn it into a checked, repeatable routine in ChatGPT, Claude, or Gemini. You work on your own task the whole way through. ${FOUNDATIONS_PRICE}, one time, no coding.`,
    ],
    cta: COURSE_CTA,
  },
  6: {
    subject: 'Learn it, or have it built',
    heading: 'Both are fine.',
    body: [
      'This is the last of these, so here is the honest summary.',
      `If you want the skill, learn it. ${FOUNDATIONS_NAME} is the self-paced way, and these notes are a fair sample of how it teaches.`,
      'If what you need is a working system in your business soon, that is the other half of what we do. We find the one bottleneck costing you the most time, design the system that removes it, and build it with you.',
      'Deciding the build is not the best use of your time is a reasonable read of what your weeks look like. The call is free either way and there is nothing to prepare.',
    ],
    cta: 'Book a discovery call →',
    ctaUrl: DISCOVERY_CALL_URL,
  },
}

export function dripEmail(stage: number, name: string, unsubscribeUrl: string): Email {
  const def = DRIP_CONTENT[stage]
  if (!def) throw new Error(`No drip content for stage ${stage}`)
  const inner =
    eyebrow(`AI Foundations, free series · ${stage} of ${DRIP_TOTAL}`) +
    h1(def.heading) +
    lede(`Hey ${first(name)},`) +
    def.body.map(p).join('') +
    primaryButton(def.ctaUrl ?? COURSE_URL, def.cta) +
    p('— The AIxDesign team')
  const text = `Hey ${first(name)},

${def.body.map(b => b.replace(/<[^>]+>/g, '')).join('\n\n')}

${def.cta} ${def.ctaUrl ?? COURSE_URL}

— The AIxDesign team

Unsubscribe: ${unsubscribeUrl}`
  return { subject: def.subject, html: wrap(inner, unsubFooter(unsubscribeUrl)), text }
}

// ── Internal: new lead notification ─────────────────────────────────────────
export function leadNotifyEmail(name: string, email: string): Email {
  const subject = `New lead: ${name} <${email}>`
  const html = `<div style="font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;font-size:15px;line-height:1.6;color:${INK};">
    <p style="margin:0 0 8px;"><strong>New guide download / lead</strong></p>
    <p style="margin:0;">Name: ${name}</p>
    <p style="margin:0;">Email: <a href="mailto:${email}">${email}</a></p>
    <p style="margin:16px 0 0;color:#666;">Captured from the AIxDesign lead magnet form. They’ve entered the nurture sequence.</p>
  </div>`
  const text = `New lead\nName: ${name}\nEmail: ${email}\n\nCaptured from the AIxDesign lead magnet form.`
  return { subject, html, text }
}

// ── Internal: needs check submitted ─────────────────────────────────────────
export function assessmentNotifyEmail(d: {
  name: string; email: string; business: string; phone: string; notes: string
  answers: Record<string, string>; gaps: { title: string; fix: string }[]
}): Email {
  const e = escapeHtml
  const rows = Object.entries(d.answers).map(([q, a]) => `${QUESTIONS.find(x => x.id === q)?.prompt ?? q}: ${answerLabel(q, a)}`)
  const subject = `Needs check: ${d.business || d.name} (${d.gaps.length} gap${d.gaps.length === 1 ? '' : 's'})`
  const html = `<div style="font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;font-size:15px;line-height:1.6;color:${INK};">
    <p style="margin:0 0 8px;"><strong>New needs check</strong> (they were shown the button to book a call)</p>
    <p style="margin:0;">Name: ${e(d.name)}<br>Business: ${e(d.business || '-')}<br>Email: <a href="mailto:${e(d.email)}">${e(d.email)}</a><br>Phone: ${e(d.phone || '-')}</p>
    <p style="margin:16px 0 4px;"><strong>Gaps, biggest first</strong></p>
    <ul style="margin:0;padding-left:18px;">${d.gaps.map(g => `<li>${e(g.title)} → ${e(g.fix)}</li>`).join('') || '<li>None flagged</li>'}</ul>
    <p style="margin:16px 0 4px;"><strong>Answers</strong></p>
    <ul style="margin:0;padding-left:18px;">${rows.map(r => `<li>${e(r)}</li>`).join('')}</ul>
    ${d.notes ? `<p style="margin:16px 0 0;"><strong>Notes:</strong> ${e(d.notes)}</p>` : ''}
  </div>`
  const text = `New needs check\nName: ${d.name}\nBusiness: ${d.business || '-'}\nEmail: ${d.email}\nPhone: ${d.phone || '-'}\n\nGaps:\n${d.gaps.map(g => `- ${g.title} -> ${g.fix}`).join('\n') || '- None'}\n\nAnswers:\n${rows.map(r => `- ${r}`).join('\n')}${d.notes ? `\n\nNotes: ${d.notes}` : ''}`
  return { subject, html, text }
}

// ── Internal: content drafts ready to review ────────────────────────────────
export function contentDraftsReadyEmail(count: number, lane: string): Email {
  const subject = `✍️ ${count} new ${lane} post draft${count === 1 ? '' : 's'} ready to review`
  const cmd = `npx tsx --env-file=.env.local scripts/content-review.ts --list`
  const inner =
    h1(`${count} new draft${count === 1 ? '' : 's'} in the queue`) +
    p(`The content engine topped up the <strong>${lane}</strong> lane with ${count} fresh LinkedIn draft${count === 1 ? '' : 's'}.`) +
    p('Review, edit, and approve them — nothing publishes until you approve:') +
    `<pre style="margin:0 0 18px;padding:14px;background:${INK};color:${CYAN};font-size:13px;white-space:pre-wrap;border:1px solid rgba(115,215,243,0.28);">${cmd}</pre>` +
    p('Approved posts get scheduled to LinkedIn automatically on the next publish run.')
  const text = `${count} new ${lane} post draft(s) are ready to review.

Review and approve (nothing publishes until you approve):
${cmd}

Approved posts schedule to LinkedIn automatically.

— AIxDesign content engine`
  return { subject, html: wrap(inner), text }
}

// ── Internal: new booking notification ──────────────────────────────────────
export function bookingNotifyEmail(opts: {
  name?: string
  email?: string
  eventType?: string
  scheduledAt?: string
}): Email {
  const { name, email, eventType, scheduledAt } = opts
  const when = scheduledAt ? new Date(scheduledAt).toLocaleString('en-US', { dateStyle: 'full', timeStyle: 'short' }) : 'See Calendly'
  const subject = `📅 New booking: ${name || 'Someone'}${eventType ? ` — ${eventType}` : ''}`
  const html = `<div style="font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;font-size:15px;line-height:1.6;color:${INK};">
    <p style="margin:0 0 8px;"><strong>You’ve got a booking request 🎉</strong></p>
    <p style="margin:0;">Name: ${name || '—'}</p>
    <p style="margin:0;">Email: ${email ? `<a href="mailto:${email}">${email}</a>` : '—'}</p>
    <p style="margin:0;">Event: ${eventType || '—'}</p>
    <p style="margin:0;">When: ${when}</p>
    <p style="margin:16px 0 0;color:#666;">Logged from your Calendly webhook.</p>
  </div>`
  const text = `New booking\nName: ${name || '—'}\nEmail: ${email || '—'}\nEvent: ${eventType || '—'}\nWhen: ${when}`
  return { subject, html, text }
}

// ── Intake invite (to prospect, after booking) ──────────────────────────────
export function intakeInviteEmail(name: string, intakeUrl: string): Email {
  const inner =
    h1('Before our call — 2 minutes that make it count') +
    p(`Hey ${first(name)},`) +
    p("You're booked — thank you. To make our time together count, I put together a short intake so I can review your setup beforehand and show up with a plan already half-built, instead of spending the call asking the basics.") +
    p('It takes about 2 minutes. The more you share, the more specific I can be.') +
    primaryButton(intakeUrl, 'Complete the Intake →') +
    p('You can fill it out now or any time before our call — but the sooner I have it, the more prepared I’ll be.') +
    p('— Terry, AIxDesign')
  const text = `Hey ${first(name)},

You're booked — thank you. To make our call count, please complete this short intake so I can review your setup and arrive with a plan already half-built.

It takes about 2 minutes: ${intakeUrl}

Fill it out any time before our call — the sooner, the better.

— Terry, AIxDesign`
  return {
    subject: 'Before our call — a quick 2-minute intake',
    html: wrap(inner),
    text,
  }
}

// ── Intake reminders (to prospect, escalating) ──────────────────────────────
const INTAKE_REMINDERS: Array<{ subject: string; heading: string; body: string[] }> = [
  {
    subject: 'Quick reminder: your pre-call intake',
    heading: 'A quick nudge before our call',
    body: [
      "I noticed you haven't completed your intake yet. It only takes about 2 minutes, and it's the difference between us spending the call on basics versus diving straight into a plan built for your business.",
      'Knock it out whenever you get a sec:',
    ],
  },
  {
    subject: 'I need your intake to prep for our call',
    heading: 'I want to come prepared — help me out',
    body: [
      "Our call is coming up and I still don't have your intake. Without it, I'm walking in blind and we'll burn the first half of our time on questions a 2-minute form would answer.",
      'Please take a moment to complete it so I can do the prep work for you:',
    ],
  },
  {
    subject: 'Action needed: complete your intake or risk losing your call',
    heading: 'Last call on your intake',
    body: [
      "Your discovery call is almost here and your intake still isn't in. I hold these slots for people who are ready to do the work — if the intake isn't completed before our call, I may need to release your time to someone else.",
      "Don't lose your spot — it takes 2 minutes:",
    ],
  },
]

export function intakeReminderEmail(name: string, intakeUrl: string, stage: number): Email {
  // stage is 0-indexed reminder number (0 = first/gentlest).
  const def = INTAKE_REMINDERS[Math.min(stage, INTAKE_REMINDERS.length - 1)]
  const inner =
    h1(def.heading) +
    p(`Hey ${first(name)},`) +
    def.body.map(p).join('') +
    primaryButton(intakeUrl, 'Complete the Intake →') +
    p('— Terry, AIxDesign')
  const text = `Hey ${first(name)},

${def.body.join('\n\n')}

${intakeUrl}

— Terry, AIxDesign`
  return { subject: def.subject, html: wrap(inner), text }
}

// ── Internal: intake submission + AI review (to owner) ──────────────────────
export function intakeReviewEmail(
  submission: IntakeSubmission,
  aiRecommendations: string | null,
  aiStatus: 'completed' | 'skipped' | 'failed'
): Email {
  const rows: Array<[string, string | undefined]> = [
    ['Company', submission.company],
    ['Website', submission.website],
    ['Industry', submission.industry],
    ['Years in business', submission.years_in_business],
    ['Team size', submission.team_size],
    ['Role', submission.role],
    ['Current tools / CRM', submission.current_tools],
    ['Already automated', submission.whats_automated],
    ['Still manual', submission.whats_manual],
    ['Tech stack', submission.tech_stack],
    ['Staff & responsibilities', submission.staff_responsibilities],
    ['Biggest time sink', submission.biggest_time_sink],
    ['Current AI usage', submission.ai_usage],
    ['AI comfort', submission.ai_comfort],
    ['AI concerns', submission.ai_concerns],
    ['Goals (90 days)', submission.goals_90d],
    ['Biggest bottleneck', submission.biggest_bottleneck],
    ['Budget range', submission.budget_range],
    ['Anything else', submission.anything_else],
  ]
  const filledRows = rows.filter(([, v]) => v && v.trim())
  const rowHtml = filledRows
    .map(
      ([label, v]) =>
        `<tr><td style="padding:4px 12px 4px 0;color:#888;vertical-align:top;white-space:nowrap;">${label}</td><td style="padding:4px 0;color:${INK};">${escapeHtml(v as string)}</td></tr>`
    )
    .join('')

  const aiBlock =
    aiStatus === 'completed' && aiRecommendations
      ? `<div style="margin:20px 0 0;padding:16px;background:${INK};color:#FFFFFF;border-radius:4px;"><p style="margin:0 0 8px;color:${CYAN};font-size:12px;letter-spacing:2px;text-transform:uppercase;">AI Preliminary Plan</p><pre style="margin:0;white-space:pre-wrap;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;font-size:14px;line-height:1.5;color:#FFFFFF;">${escapeHtml(aiRecommendations)}</pre></div>`
      : `<p style="margin:20px 0 0;color:#a15c00;">AI review ${aiStatus === 'failed' ? 'failed — check logs' : 'unavailable (no API key set)'}. Submission stored above.</p>`

  const name = submission.name || 'Someone'
  const email = submission.email || ''
  const html = `<div style="font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;font-size:15px;line-height:1.6;color:${INK};">
    <p style="margin:0 0 12px;"><strong>New discovery intake — ${escapeHtml(name)}</strong>${email ? ` &lt;<a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a>&gt;` : ''}</p>
    <table style="border-collapse:collapse;font-size:14px;">${rowHtml}</table>
    ${aiBlock}
  </div>`

  const aiText =
    aiStatus === 'completed' && aiRecommendations
      ? `\n\n=== AI PRELIMINARY PLAN ===\n${aiRecommendations}`
      : `\n\n(AI review ${aiStatus === 'failed' ? 'failed' : 'unavailable'}.)`
  const text =
    `New discovery intake — ${name} <${email}>\n\n` +
    filledRows.map(([label, v]) => `${label}: ${v}`).join('\n') +
    aiText

  return { subject: `🧭 Intake: ${name}${submission.company ? ` (${submission.company})` : ''}`, html, text }
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}
