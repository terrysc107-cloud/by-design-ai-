// Renders the free guide PDF from the live page, so it cannot drift:
//   public/guide.pdf     <- /guide/read printed by Chrome
// Usage: npm run build && npx next start -p 3311 &  then
//        node scripts/render-guide-pdf.mjs http://localhost:3311
import { chromium } from 'playwright'

const base = process.argv[2] || 'http://localhost:3311'
const b = await chromium.launch({ channel: 'chrome' })
const p = await b.newPage()

await p.goto(`${base}/guide/read`, { waitUntil: 'networkidle' })
await p.emulateMedia({ media: 'print' })
await p.pdf({ path: 'public/guide.pdf', format: 'Letter', printBackground: true, margin: { top: '0', bottom: '0.4in', left: '0', right: '0' } })

await b.close()
console.log('wrote public/guide.pdf')
