import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(
  'C:\\Users\\ahmed\\.gemini\\antigravity\\brain\\a84f1236-b048-4c82-a09d-8f656d7d90b5\\scratch\\atlas-research\\package.json'
);
const { chromium } = require('playwright');

const QA_DIR = 'd:\\ME\\Portfolio\\qa';
fs.mkdirSync(QA_DIR, { recursive: true });

const CHROME_EXE =
  'C:\\Users\\ahmed\\AppData\\Local\\ms-playwright\\chromium-1223\\chrome-win64\\chrome.exe';

async function wheelTo(page, selector, offset = 0) {
  for (let i = 0; i < 80; i++) {
    const top = await page.evaluate((sel) => {
      const el = document.querySelector(sel);
      return el ? Math.round(el.getBoundingClientRect().top) : null;
    }, selector);
    if (top === null) break;
    const diff = top - offset;
    if (Math.abs(diff) <= 50) {
      await page.waitForTimeout(700);
      return;
    }
    const delta = Math.max(-200, Math.min(200, diff * 0.7));
    await page.mouse.wheel(0, delta);
    await page.waitForTimeout(45);
  }
  await page.waitForTimeout(700);
}

async function run() {
  const errors = [];
  const browser = await chromium.launch({
    headless: false,
    executablePath: CHROME_EXE,
    args: ['--ignore-gpu-blocklist', '--enable-webgl'],
  });

  // 1. Desktop 1440x900
  const desktop = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
  });
  const page = await desktop.newPage();
  page.on('pageerror', (err) => errors.push(`desktop pageerror: ${err.message}`));
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(`desktop console.error: ${msg.text()}`);
  });

  // Phase 1 preloader mid-load + completed hero
  await page.goto('http://localhost:3000/', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(350);
  await page.screenshot({ path: path.join(QA_DIR, 'phase1-preloader-1440.png') });

  // Wait for preloader exit + header docking
  await page.waitForTimeout(3200);
  await page.screenshot({ path: path.join(QA_DIR, 'phase2-hero-video-1440.png') });

  // Press 'g' to verify 24-col grid overlay then turn off
  await page.keyboard.press('g');
  await page.waitForTimeout(150);
  await page.screenshot({ path: path.join(QA_DIR, 'phase0-grid-overlay-1440.png') });
  await page.keyboard.press('g');

  // Scroll via mouse.wheel to reveal Hero scenery + clouds
  await page.mouse.move(720, 450);
  for (let i = 0; i < 6; i++) {
    await page.mouse.wheel(0, 180);
    await page.waitForTimeout(70);
  }
  await page.waitForTimeout(1000);
  await page.screenshot({ path: path.join(QA_DIR, 'phase2-hero-scenery-1440.png') });

  // Phase 3: Intro & Drone
  await wheelTo(page, '#home-intro', -220);
  await page.screenshot({ path: path.join(QA_DIR, 'phase3-intro-1440.png') });

  await wheelTo(page, '#home-drone', -260);
  await page.screenshot({ path: path.join(QA_DIR, 'phase3-drone-1440.png') });

  // Phase 4: Exploded Blueprint Outline Engine
  await wheelTo(page, '#home-motor', -900);
  await page.screenshot({ path: path.join(QA_DIR, 'phase4-engine-blueprint-1440.png') });

  // Phase 5: Gallery (click thumbnail 2 to verify spiral blur transition)
  await wheelTo(page, '#home-gallery', 80);
  const thumb2 = page.locator('.thumbnail-button[data-index="2"]');
  if (await thumb2.count()) await thumb2.click();
  await page.waitForTimeout(550);
  await page.screenshot({ path: path.join(QA_DIR, 'phase5-gallery-1440.png') });

  // Phase 6: Specs + Cursor Screen Paint
  await wheelTo(page, '#home-specs', 60);
  await page.mouse.move(620, 360);
  await page.mouse.move(820, 400, { steps: 10 });
  await page.waitForTimeout(600);
  await page.screenshot({ path: path.join(QA_DIR, 'phase6-specs-paint-1440.png') });

  // CTA + Footer
  await wheelTo(page, '#home-build-to-spec', 0);
  await page.screenshot({ path: path.join(QA_DIR, 'phase3-cta-1440.png') });

  await wheelTo(page, '#site-footer', 0);
  await page.screenshot({ path: path.join(QA_DIR, 'phase3-footer-1440.png') });

  // Phase 7: History API transition to /about, /work, /contact
  await page.goto('http://localhost:3000/about?skipAnimation=1', { waitUntil: 'networkidle' });
  await page.waitForTimeout(700);
  await page.screenshot({ path: path.join(QA_DIR, 'phase7-about-terrain-1440.png') });

  await page.goto('http://localhost:3000/work?skipAnimation=1', { waitUntil: 'networkidle' });
  await page.waitForTimeout(700);
  await page.screenshot({ path: path.join(QA_DIR, 'phase7-work-1440.png') });

  await page.goto('http://localhost:3000/contact?skipAnimation=1', { waitUntil: 'networkidle' });
  await page.waitForTimeout(700);
  await page.screenshot({ path: path.join(QA_DIR, 'phase7-contact-1440.png') });

  // 2. Mobile 390x844
  const mobile = await browser.newContext({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
    deviceScaleFactor: 1,
  });
  const mPage = await mobile.newPage();
  mPage.on('pageerror', (err) => errors.push(`mobile pageerror: ${err.message}`));

  await mPage.goto('http://localhost:3000/?skipAnimation=1', { waitUntil: 'networkidle' });
  await mPage.waitForTimeout(700);
  await mPage.screenshot({ path: path.join(QA_DIR, 'phase8-mobile-hero-390.png') });

  await mPage.evaluate(() => document.getElementById('home-motor')?.scrollIntoView());
  await mPage.waitForTimeout(600);
  await mPage.screenshot({ path: path.join(QA_DIR, 'phase8-mobile-engine-390.png') });

  await mPage.evaluate(() => document.getElementById('home-specs')?.scrollIntoView());
  await mPage.waitForTimeout(600);
  await mPage.screenshot({ path: path.join(QA_DIR, 'phase8-mobile-specs-390.png') });

  await browser.close();

  fs.writeFileSync(
    path.join(QA_DIR, 'qa-results.json'),
    JSON.stringify({ ok: errors.length === 0, errors }, null, 2),
    'utf8'
  );
  console.log(`QA complete. Errors: ${errors.length}`);
  if (errors.length > 0) console.log(errors.join('\n'));
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
