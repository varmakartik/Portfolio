import { mkdirSync } from 'node:fs'
import { chromium } from 'playwright'
import { createServer } from 'vite'

// Refresh public/design/*.jpg (home page previews) and public/og.jpg (link preview) from the live site.
const server = await createServer({ server: { host: '127.0.0.1', port: 5188, strictPort: true } })
await server.listen()
const browser = await chromium.launch().catch(() => chromium.launch({ channel: 'chrome' }))
try {
  mkdirSync('public/design', { recursive: true })
  const page = await browser.newPage({ viewport: { width: 1100, height: 900 }, deviceScaleFactor: 1.5, reducedMotion: 'reduce' })
  await page.goto('http://127.0.0.1:5188/design', { waitUntil: 'networkidle' })
  await page.locator('.design-frame').first().waitFor()
  await page.waitForLoadState('networkidle')
  // Match the sizes used on the home page, with square corners.
  await page.addStyleTag({ content: '.design-frame{border-radius:0!important;box-shadow:none!important}.design-frame-phone{width:320px!important}.design-frame-wide{width:760px!important}' })
  await page.evaluate(() => document.fonts.ready)
  for (const frame of await page.locator('.design-frame').all()) {
    await frame.scrollIntoViewIfNeeded()
    await frame.screenshot({ path: `public/design/${await frame.getAttribute('data-design')}.jpg`, type: 'jpeg', quality: 82 })
  }
  const social = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: 'reduce' })
  await social.goto('http://127.0.0.1:5188/', { waitUntil: 'networkidle' })
  await social.addStyleTag({ content: '.portfolio-chat,.studio-nav{display:none!important}.studio-hero{padding-top:20px!important}' })
  await social.waitForTimeout(800)
  await social.screenshot({ path: 'public/og.jpg', type: 'jpeg', quality: 85 })
} finally {
  await browser.close()
  await server.close()
}
