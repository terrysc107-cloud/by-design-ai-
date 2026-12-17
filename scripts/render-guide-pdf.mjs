// Renders the free-guide assets from the live pages, so they cannot drift:
//   public/guide.pdf     <- /guide/read printed by Chrome
//   public/guide-og.png  <- 1200x630 share card (LinkedIn, X, iMessage)
// Usage: npm run build && npx next start -p 3311 &  then
//        node scripts/render-guide-pdf.mjs http://localhost:3311
import { chromium } from 'playwright'
import { readFileSync } from 'fs'

const base = process.argv[2] || 'http://localhost:3311'
const b = await chromium.launch({ channel: 'chrome' })
const p = await b.newPage()

await p.goto(`${base}/guide/read`, { waitUntil: 'networkidle' })
await p.emulateMedia({ media: 'print' })
await p.pdf({ path: 'public/guide.pdf', format: 'Letter', printBackground: true, margin: { top: '0', bottom: '0.4in', left: '0', right: '0' } })

const img = f => `data:image/${f.endsWith('.png') ? 'png' : 'jpeg'};base64,${readFileSync(`public/${f}`).toString('base64')}`
await p.setViewportSize({ width: 1200, height: 630 })
await p.setContent(`<html><body style="margin:0;width:1200px;height:630px;background:linear-gradient(145deg,#09111F,#102844 70%,#153c61);font-family:Arial,Helvetica,sans-serif;color:#fff;position:relative;overflow:hidden">
  <div style="position:absolute;left:64px;top:64px;width:560px">
    <div style="color:#73D7F3;font-size:20px;font-weight:700;letter-spacing:.22em;text-transform:uppercase">Free · AI Foundations</div>
    <div style="font-size:66px;font-weight:700;line-height:1.02;letter-spacing:-.04em;margin:22px 0 24px">Your first real AI win in 15 minutes.</div>
    <div style="font-size:26px;color:#c2cfdd;line-height:1.35">Chapter 1 video + 3 tested prompts.<br>No coding.</div>
    <div style="margin-top:40px;font-size:22px;font-weight:700">aixdesign.dev/guide</div>
  </div>
  <img src="${img('foundations/ch01-poster.jpg')}" style="position:absolute;right:-40px;top:70px;width:560px;border-radius:14px;transform:rotate(-3deg);box-shadow:0 30px 70px rgba(0,0,0,.5);border:1px solid rgba(255,255,255,.25)">
  <img src="${img('first-win/first-win-followup.png')}" style="position:absolute;right:40px;top:330px;width:420px;border-radius:12px;transform:rotate(4deg);box-shadow:0 30px 70px rgba(0,0,0,.5)">
</body></html>`)
await p.screenshot({ path: 'public/guide-og.png' })
await b.close()
console.log('wrote public/guide.pdf and public/guide-og.png')
