import { chromium } from 'playwright';

const base = process.env.BASE || 'http://localhost:3000';
const pages = process.argv[2] ? process.argv[2].split(',') : ['/'];
const vps = {
  desktop: { width: 1440, height: 900 },
  tablet:  { width: 834,  height: 1112 },
  mobile:  { width: 390,  height: 844 },
};
const only = process.argv[3] ? process.argv[3].split(',') : Object.keys(vps);
const full = process.argv[4] === 'full';

const browser = await chromium.launch();
const errs = [];
for (const name of only) {
  const ctx = await browser.newContext({ viewport: vps[name], deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  page.on('console', m => { if (m.type()==='error') errs.push(`[${name}] ${m.text()}`); });
  page.on('pageerror', e => errs.push(`[${name}] PAGEERROR ${e.message}`));
  for (const p of pages) {
    const url = base + p;
    const r = await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 }).catch(e => { errs.push(`${url} ${e.message}`); return null; });
    if (!r) continue;
    if (r.status() >= 400) errs.push(`${url} -> HTTP ${r.status()}`);
    await page.waitForTimeout(900);
    const slug = p === '/' ? 'start' : p.replace(/^\//,'').replace(/\//g,'-');
    await page.screenshot({ path: `.screens/${slug}-${name}.png`, fullPage: full });
  }
  await ctx.close();
}
await browser.close();
console.log(errs.length ? 'ISSUES:\n' + errs.join('\n') : 'no console errors');
