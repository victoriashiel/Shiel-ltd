import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(resolve(process.env.PLAYWRIGHT_DIR || '.', 'package.json'));
const { chromium, webkit, devices } = require('playwright');
const root = resolve('out');
const mime = { '.html': 'text/html', '.css': 'text/css', '.js': 'application/javascript', '.json': 'application/json', '.txt': 'text/plain', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg' };
const server = createServer(async (req, res) => {
  try {
    let path = resolve(root, '.' + decodeURIComponent(new URL(req.url, 'http://localhost').pathname));
    if (path !== root && !path.startsWith(root + sep)) { res.writeHead(403).end(); return; }
    if (path === root) path = resolve(root, 'index.html');
    else if (!(await stat(path).catch(() => null))?.isFile()) {
      if ((await stat(path + '.html').catch(() => null))?.isFile()) path += '.html';
      else path = resolve(path, 'index.html');
    }
    const content = await readFile(path);
    res.writeHead(200, { 'Content-Type': mime[extname(path)] || 'application/octet-stream' });
    res.end(content);
  } catch { res.writeHead(404).end('Not found'); }
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const base = 'http://127.0.0.1:' + server.address().port;
const cases = [
  [webkit, { ...devices['iPhone 13'], viewport: { width: 390, height: 844 } }, 'reduce'],
  [chromium, { ...devices['Pixel 7'], viewport: { width: 320, height: 640 } }, 'no-preference'],
  [chromium, { ...devices['Pixel 7'], viewport: { width: 430, height: 932 } }, 'reduce'],
];
try {
  for (const [engine, device, reducedMotion] of cases) {
    const browser = await engine.launch();
    try {
      const context = await browser.newContext({ ...device, reducedMotion, serviceWorkers: 'block' });
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', e => { const detail = page.url() + ': ' + e.message; console.error(detail, e.stack); errors.push(detail); });
      const visit = async path => {
        console.log('Checking', engine.name(), device.viewport.width, path);
        const response = await page.goto(base + path, { waitUntil: 'networkidle' });
        assert.equal(response.status(), 200, path);
        assert.equal(await page.locator('main').count(), 1);
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), 'Horizontal page overflow: ' + path);
      };
      await visit('/');
      const reject = page.getByRole('button', { name: 'Reject analytics' });
      if (await reject.isVisible()) await reject.click();
      const type = page.getByRole('radiogroup', { name: 'Business type' });
      await type.getByRole('radio', { name: 'Contractor', exact: true }).click();
      assert.equal(await type.getByRole('radio', { name: 'Contractor', exact: true }).getAttribute('aria-checked'), 'true');
      const controls = await type.getByRole('radio').evaluateAll(nodes => nodes.map(n => { const r = n.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth + 1; }));
      assert.ok(controls.every(Boolean), 'Pricing selectors must fit the screen');
      const nav = page.getByRole('navigation', { name: 'App', exact: true });
      await nav.getByRole('button', { name: 'Services', exact: true }).click();
      const dialog = page.getByRole('dialog');
      await dialog.waitFor();
      assert.ok(await dialog.evaluate(el => !['none', 'pan-x'].includes(getComputedStyle(el).touchAction)), 'Dialog must allow vertical touch scrolling');
      const closeAndCheck = async (label, delay = 400) => {
        await dialog.getByRole('button', { name: 'Close', exact: true }).tap();
        // Both dialog and backdrop must disappear, not merely become visually hidden.
        await page.locator('[data-sheet-layer]').waitFor({ state: 'detached', timeout: 1000 });
        const reopened = await page.evaluate(ms => new Promise(resolve => {
          const observer = new MutationObserver(() => {
            if (document.querySelector('[data-sheet-layer]')) {
              observer.disconnect();
              clearTimeout(timer);
              resolve(true);
            }
          });
          observer.observe(document.body, { childList: true, subtree: true });
          const timer = setTimeout(() => { observer.disconnect(); resolve(false); }, ms);
          if (document.querySelector('[data-sheet-layer]')) {
            observer.disconnect(); clearTimeout(timer); resolve(true);
          }
        }), delay);
        assert.equal(reopened, false, label + ' reopened without another tap');
      };
      await closeAndCheck('Services', 11500);
      for (const name of ['Services', 'Talk', 'More', 'Services']) {
        await nav.getByRole('button', { name, exact: true }).tap();
        await dialog.waitFor({ timeout: 1000 });
        assert.equal(await dialog.count(), 1);
        await closeAndCheck(name);
      }
      await page.getByRole('button', { name: 'Search the site', exact: true }).tap();
      await dialog.waitFor({ timeout: 1000 });
      await closeAndCheck('Search');
      // Opening a different panel immediately after closing must not restore the old one.
      await nav.getByRole('button', { name: 'More', exact: true }).tap();
      await dialog.waitFor({ timeout: 1000 });
      await dialog.getByRole('link', { name: 'Free tools', exact: true }).tap();
      await page.waitForURL('**/tools');
      assert.equal(await page.locator('[data-sheet-layer]').count(), 0, 'Navigation must remove the sheet');
      await visit('/');
      const faq = page.locator('details.acc').first();
      const summary = faq.locator('summary');
      await summary.tap();
      assert.equal(await faq.evaluate(el => el.open), true, 'FAQ must open on one tap');
      await summary.tap();
      assert.equal(await faq.evaluate(el => el.open), false, 'FAQ must close on one tap');
      await page.waitForTimeout(500);
      assert.equal(await faq.evaluate(el => el.open), false, 'FAQ must stay closed');
      await visit('/packages');
      const finder = page.locator('#finder');
      await finder.getByRole('button', { name: 'Choose add-ons', exact: true }).click();
      await finder.getByRole('heading', { name: 'Make it fit your business' }).waitFor();
      await finder.getByRole('button', { name: 'Review quote', exact: true }).click();
      await finder.getByRole('heading', { name: 'Review your estimate' }).waitFor();
      await page.reload({ waitUntil: 'networkidle' });
      await finder.getByRole('heading', { name: 'Review your estimate' }).waitFor();
      for (const path of ['/services','/services/catch-up-bookkeeping','/guides','/guides/do-i-need-an-accountant-with-xero','/tools','/tools/accountant-fee-comparison','/contact']) await visit(path);
      assert.deepEqual(errors, [], 'Client-side runtime errors');
      console.log('Passed:', engine.name(), device.viewport.width, reducedMotion);
    } finally { await browser.close(); }
  }
} finally { await new Promise(resolve => server.close(resolve)); }
