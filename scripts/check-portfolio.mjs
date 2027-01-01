import assert from 'node:assert/strict';
import { preview } from 'vite';
import { chromium } from 'playwright';
import { projects } from '../src/content.js';

// A production build is exercised locally in CI. External links are inspected without opening them.
const server = process.env.BMO_BASE_URL ? null : await preview({ preview: { host: '127.0.0.1', port: 0 } });
const base = process.env.BMO_BASE_URL || server.resolvedUrls.local[0];
let browser;
try {
  browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'] });
  for (const [width, height, fallback] of [[1366, 820, false], [390, 844, false], [320, 640, true]]) {
    const page = await browser.newPage({
      viewport: {width, height}, hasTouch: width < 700, isMobile: width < 700,
      reducedMotion: 'reduce', locale: 'en-US'
    });
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    if (fallback) await page.addInitScript(() => {
      const original = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function(kind, ...args) {
        return kind.includes('webgl') ? null : original.call(this, kind, ...args);
      };
    });
    assert.ok((await page.goto(base)).ok());
    if (!fallback) await page.getByRole('button', {name: 'Meet BMO'}).click();
    await page.getByRole('button', {name: 'Projects', exact:true}).click();
    const article = page.getByRole('article', {name:'Projects'});
    const links = article.locator('.project-entry a');
    await links.first().waitFor();
    assert.equal(await links.count(), projects.length);
    for (const [index, project] of projects.entries()) {
      const link = links.nth(index);
      assert.equal(await link.getAttribute('href'), project.url);
      await link.focus();
      assert.ok(await link.evaluate(el => {
        const r = el.getBoundingClientRect(), a = el.closest('article').getBoundingClientRect();
        return r.left >= a.left-1 && r.right <= a.right+1 && r.top >= a.top-1 && r.bottom <= a.bottom+1;
      }), project.name + ' is clipped at ' + width);
    }
    assert.ok(await article.evaluate(el => el.scrollWidth <= el.clientWidth + 1));
    await page.locator('#portfolio [data-action="back"]').click();
    await page.getByRole('button', {name: 'My Resume', exact:true}).click();
    const cv = page.getByRole('article', {name:'My Resume'});
    await cv.locator('.resume-links a').first().waitFor();
    assert.equal(await cv.locator('.resume-links a').count(),2);
    assert.ok(await cv.evaluate(el => el.scrollWidth <= el.clientWidth + 1));
    for (const file of ['resume.pdf','ozgecmis.pdf']) {
      const link=cv.locator('a[href="/'+file+'"]');
      await link.focus();
      assert.equal(await link.getAttribute('target'),'_blank');
      const response=await page.request.get(new URL('/'+file, base).href);
      assert.match(response.headers()['content-type'],/application\/pdf/);
      assert.equal((await response.body()).subarray(0,4).toString(),'%PDF');
    }
    assert.ok((await page.goto(new URL('/resume/',base).href)).ok());
    assert.equal(await page.locator('a[download]').count(),2);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    assert.deepEqual(errors, []);
    console.log('Verified project links at', width, height, fallback ? 'HTML' : 'WebGL');
    await page.close();
  }
} finally {
  await browser?.close();
  if (server) await server.close();
}
