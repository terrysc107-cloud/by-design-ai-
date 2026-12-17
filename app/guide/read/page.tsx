import type { Metadata } from 'next'
import Link from 'next/link'
import { FOUNDATIONS_NAME, FOUNDATIONS_PRICE } from '@/lib/education'
import CopyPrompt from './CopyPrompt'
import '../guide.css'

export const metadata: Metadata = {
  // Unlisted, not secured: the email is what the PDF is traded for, and
  // someone who guesses a URL was never going to convert.
  robots: { index: false, follow: false },
  title: 'Your First AI Win | AIxDesign',
  description: 'A 15-minute guide with three tested prompts. Works in free ChatGPT, Claude, or Gemini.',
  alternates: { canonical: '/guide/read' },
}

/**
 * YOUR FIRST AI WIN: the free guide, and the source of /guide.pdf.
 *
 * Adapted from AI Foundations "Start Here" (aixdesign-courses
 * courses/foundations/ch00/first-win.md). The prompts and Sam's run were
 * tested live in ChatGPT on 2026-10-25 with made-up data. If the lesson
 * changes, change this too.
 *
 * The PDF is this page printed by headless Chrome
 * (`node scripts/render-guide-pdf.mjs`), so the two cannot drift.
 */
const PROMPTS = [
  {
    id: 'A',
    title: 'Organize your week',
    pick: 'Your head is full and everything feels urgent. Start here if unsure.',
    get: 'A short list of what matters most, a first step for each, and a simple plan for your week.',
    prompt: `I'm going to give you a messy brain dump of everything on my mind this week. Turn it into a clear, realistic plan.

1. Group the items into a few simple categories.
2. Pick the 3 things that matter most this week. Give one line on why for each.
3. Sort everything else into: do this week, schedule for later, ask for help, or drop.
4. For each of the top 3, give me a first step that takes 15 minutes or less.
5. Lay out a simple plan for my week. I have about [how much free time] on [which days].

If something is unclear, make a sensible guess and list your guesses at the end so I can correct them. Use plain language and keep it short.

My brain dump:
[paste everything here]`,
  },
  {
    id: 'B',
    title: 'The email you keep putting off',
    pick: 'There is a message you have been avoiding.',
    get: 'A ready-to-edit draft and a list of what to check before you send it.',
    prompt: `Help me write an email I've been putting off.

Who it's to: [their role, for example "my landlord", "a client", "my manager"]
What I need from it: [the outcome you want]
What has happened so far: [2 to 4 short facts]
Tone: [friendly, firm, apologetic, or brief]

Write a draft under 150 words with a clear subject line. Do not add facts I did not give you. After the draft, list anything you assumed that I should check before sending.`,
  },
  {
    id: 'C',
    title: 'A confusing document',
    pick: 'You have a policy, letter, or set of instructions you do not fully understand.',
    get: 'A plain-language summary, what you need to do, and the questions to ask.',
    prompt: `I'm going to paste a document I find confusing. It is [what it is, for example "my gym's cancellation policy"].

1. Explain it in plain language in 5 bullet points or fewer.
2. Tell me what I need to do, if anything, and by when. Quote the exact line that says so.
3. List 3 questions I should ask to be sure I understand it.

If the document does not say something, write "not stated" instead of guessing.

The document:
[paste the text here]`,
  },
]

const STEPS = [
  ['Get it out of your head', '3 min', 'For A, write down everything on your mind this week, in any order, as messy as it comes. For B, jot down who the email is to, what you need, and what has happened so far. For C, copy the text of the document. Pick something public, or remove names and numbers first.'],
  ['Paste your prompt', '2 min', 'Copy the prompt for your choice into a new chat. Replace the parts in [brackets]. Then send it.'],
  ['Read it like the boss', '4 min', 'What is useful? What is wrong or missing? Check every name, date, and number against what you wrote. The AI drafts; you decide.'],
  ['Make it better with one follow-up', '3 min', 'Reply in the same chat with one change: "Make this fit 30 minutes a day." "Move [item] to the top, it is due Friday." "Shorter and friendlier." "What did you leave out?"'],
  ['Take the first step', '3 min', 'Put the first step on your calendar, send the email once you have checked it, or write down your questions.'],
]

export default function FirstWinGuide() {
  return (
    <main className="guide-page fw">
      <header className="fw-hero">
        <div className="fw-wrap">
          <p className="fw-eyebrow">AIxDesign · Free guide</p>
          <h1>Your First AI Win</h1>
          <p className="fw-lede">
            Take one thing you have been putting off and use AI to move it forward, before you
            learn a single technique. About 15 minutes, in any AI chat tool. A free ChatGPT,
            Claude, or Gemini account is fine.
          </p>
        </div>
      </header>

      <div className="fw-wrap fw-body">
        <section className="fw-rule">
          <h2>One rule before you start</h2>
          <p>
            Use first names only or placeholders (&quot;Client A&quot;, &quot;my manager&quot;). Never paste
            passwords, account numbers, addresses, or patient or customer details into a chat.
          </p>
        </section>

        <section>
          <h2>The five steps</h2>
          <ol className="fw-steps">
            {STEPS.map(([title, time, body], i) => (
              <li key={title}>
                <span className="fw-num">{i + 1}</span>
                <div>
                  <h3>{title} <span>{time}</span></h3>
                  <p>{body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h2>Pick one prompt</h2>
          {PROMPTS.map(p => (
            <article key={p.id} className="fw-card">
              <h3><span>{p.id}</span>{p.title}</h3>
              <p><strong>Pick it if:</strong> {p.pick}</p>
              <p><strong>You walk away with:</strong> {p.get}</p>
              <CopyPrompt text={p.prompt} />
            </article>
          ))}
        </section>

        <section>
          <h2>Why it works</h2>
          <p>
            Each prompt gives the AI four things: a <strong>goal</strong>, the{' '}
            <strong>context</strong> it needs, the <strong>format</strong> you want back, and{' '}
            <strong>what to do when it is unsure</strong>. That is most of what good prompting is.
          </p>
        </section>

        <section>
          <h2>If it did not work</h2>
          <ul className="fw-list">
            <li><strong>Too long or generic?</strong> Reply: &quot;Shorter. Use only what I gave you.&quot;</li>
            <li><strong>It got a fact wrong?</strong> Correct it in one line and ask it to redo the plan. That is normal, and catching it is your job.</li>
            <li><strong>It asked you questions instead?</strong> Answer them briefly. It is trying to get the details right.</li>
          </ul>
        </section>

        <section>
          <h2>A real run: Sam organizes the week</h2>
          <p>
            Sam is a made-up bookkeeper we follow through the course. Sam pasted Prompt A with a
            messy brain dump (four client updates, a blurry invoice logo, an inbox at 140, two
            free mornings) into ChatGPT. This is the real answer, from our demo account with
            made-up data.
          </p>
          <img src="/first-win/first-win-plan.png" alt="ChatGPT groups Sam's brain dump and picks the top 3 priorities" />
          <p>
            Sam read it like the boss and caught one mistake: two clients were in the top 3{' '}
            <em>and</em> in the &quot;ask for help&quot; list. One follow-up fixed it:
          </p>
          <blockquote>
            Dana and Maria are already in the top 3, so take them off the other list. Make Tuesday
            and Thursday a short checklist I can follow without thinking.
          </blockquote>
          <img src="/first-win/first-win-followup.png" alt="ChatGPT's updated Tuesday checklist after Sam's follow-up" />
          <p>
            Your answer will look different. AI tools word things differently every time, and that
            is fine. What matters is that it is useful and that you checked it.
          </p>
        </section>

        <section className="fw-next">
          <p className="fw-eyebrow">What comes next</p>
          <h2>One win is a start. A routine is the point.</h2>
          <p>
            {FOUNDATIONS_NAME} takes one real task from your week and turns it into a checked,
            repeatable routine over 12 short chapters: prompting, context, checking the work,
            research, documents, and building your own assistant. No coding.
          </p>
          <Link href="https://aixdesign.dev/education/ai-foundations?utm_source=guide&utm_medium=guide&utm_campaign=first-win" className="fw-btn">
            See {FOUNDATIONS_NAME}, {FOUNDATIONS_PRICE} →
          </Link>
          <p className="fw-small">Chapter 1 is free: <Link href="https://aixdesign.dev/guide/thanks">watch it here</Link>.</p>
        </section>
      </div>

      <footer className="fw-foot">© 2026 AIxDesign · aixdesign.dev</footer>
    </main>
  )
}
