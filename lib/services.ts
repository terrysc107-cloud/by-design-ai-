/**
 * What AIxDesign sells to local small businesses. One source for the home page,
 * /coaching (Services) and the FAQ structured data.
 *
 * Rules (Terry, 2026-12-17): no prices anywhere, every service routes to a
 * call; proof is unnamed; the needs assessment happens after sign-on; service
 * area only, no street address. Copy rules from lib/content-guardrail.ts still
 * apply: no results numbers, testimonials, speed or earnings claims.
 */

export type Service = { name: string; body: string; href?: string; linkLabel?: string }
export type ServiceGroup = { id: string; label: string; title: string; services: Service[] }

export const SERVICE_AREA =
  'Philadelphia, Delaware, Montgomery, Bucks and Chester counties, and South Jersey'

export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    id: 'found',
    label: 'Get found',
    title: 'Be the business people find first.',
    services: [
      { name: 'Website design and care', body: 'A fast, modern site built for phones, then hosted, updated and fixed for you. New build or a rebuild of the one you have.' },
      { name: 'Local SEO and Google Business Profile', body: 'Your Google listing, service-area pages and search tracking, set up and kept current so you show up for nearby searches.' },
      { name: 'Show up in AI search', body: 'People now ask ChatGPT, Gemini and Copilot who to call. We structure your site and listings so those tools can find and recommend you.' },
      { name: 'Review management', body: 'Every customer gets a polite review request by text or email. Replies are drafted for you, and you hear about an unhappy customer right away.' },
    ],
  },
  {
    id: 'answer',
    label: 'Never miss a customer',
    title: 'Every call and message gets an answer.',
    services: [
      { name: 'AI phone receptionist', body: 'Answers your calls day and night, captures the job details, and sends you a summary. Hear it for yourself on the live demo.', href: '/voice-agent', linkLabel: 'Call the demo' },
      { name: 'Missed-call text-back and lead follow-up', body: 'Missed calls, web forms and messages get a reply in minutes, followed by a short sequence so leads do not go cold.' },
      { name: 'Online booking and reminders', body: 'Customers book themselves into your calendar and get reminders, so you spend less time on the phone and see fewer no-shows.' },
    ],
  },
  {
    id: 'run',
    label: 'Run lighter',
    title: 'Take the busywork off your plate.',
    services: [
      { name: 'Custom apps and portals', body: 'Customer portals, staff dashboards, sign-up and payment flows, built around how your business already works.' },
      { name: 'Billing and payment reminders', body: 'Invoices go out and reminders follow up on open balances automatically, so you stop chasing payments by hand.' },
      { name: 'Inbox and admin automation', body: 'A sorted inbox, a short morning briefing on what needs you, and reports that put themselves together.' },
      { name: 'Social media and short video', body: 'Posts and short videos made and scheduled for you, in your voice, so your pages stay active without you.' },
      { name: 'Email newsletter', body: 'A regular email to past customers that keeps you top of mind and brings repeat business back.' },
    ],
  },
  {
    id: 'team',
    label: 'Get your team using AI',
    title: 'Teach your people to use it well.',
    services: [
      { name: 'Staff AI training', body: 'Hands-on sessions for your team, in person or on Zoom, plus our self-paced AI Foundations course for anyone who wants to learn on their own.', href: '/education/ai-foundations', linkLabel: 'See the course' },
    ],
  },
]

export const STEPS: [title: string, body: string][] = [
  ['15-minute call', 'Tell us what is eating your time. We will tell you honestly whether we can help.'],
  ['Needs assessment', 'Once you sign on, we audit your website, calls, reviews, follow-up and admin, find the gaps, and map what to build first.'],
  ['Build and launch', 'We set everything up around the tools you already use, and walk you through what changed.'],
  ['We run it', 'One monthly bill. We monitor, update, fix and check in with you every month, so you never have to touch the tech.'],
]

export const PROOF: string[] = [
  'A certification-prep learning app with subscriptions, an AI tutor and study games',
  "A training school's website, enrollment, payments, payment reminders and payroll portal",
  "A real estate company's website",
  'An AI phone receptionist you can call right now',
  'Automated newsletters, social posts and short-video production',
  'Round-the-clock website monitoring with text alerts',
]

export const FAQ: [q: string, a: string][] = [
  ['Do I need to know anything about AI?', 'No. We build it, run it and explain it in plain English. You just tell us how your business works.'],
  ['What does it cost?', 'It depends on what your business needs. After the needs assessment you get a clear plan and one monthly bill, with nothing agreed until it is in writing.'],
  ['What areas do you serve?', `We are based in Philadelphia and work with businesses across ${SERVICE_AREA}. Much of the work is remote, so we can help outside the area too.`],
  ['Will it work with the tools I already use?', 'Usually, yes. We start from your current phone, calendar, email, website and software, and only replace something when it is holding you back.'],
  ['Can you build something that is not on this list?', 'Probably. If a task is repetitive, we can usually build a system for it. Bring it to the call.'],
  ['What if I want to learn it myself?', 'Start with free Chapter 1 of our AI Foundations course, then take the full course at your own pace.'],
]
