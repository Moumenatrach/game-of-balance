// End-to-end interaction test for dist-single/index.html using the installed Edge/Chrome.
// Usage: npm run build:single && npm run test:ui
import { existsSync, readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import puppeteer from 'puppeteer-core';

const BROWSERS = [
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/usr/bin/google-chrome',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
];
const executablePath = BROWSERS.find((b) => existsSync(b));
const file = resolve('dist-single/index.html');
const fileUrl = pathToFileURL(file).href;

let pass = 0;
let fail = 0;
const ok = (cond, name, extra = '') => {
  if (cond) pass++;
  else fail++;
  console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${extra ? '  — ' + extra : ''}`);
};

const browser = await puppeteer.launch({ executablePath, headless: true, args: ['--window-size=1920,1080'] });
const page = await browser.newPage();
await page.setViewport({ width: 1920, height: 1080 });
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));

const st = () => page.evaluate(() => window.__gobState());
const press = async (key, n = 1) => {
  for (let i = 0; i < n; i++) await page.keyboard.press(key);
};
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const openFromOverview = async (title) => {
  await page.evaluate(() => document.activeElement && document.activeElement.blur());
  await press('m');
  await page.waitForSelector('.overview');
  const items = await page.$$('.ov-item');
  for (const it of items) {
    const t = await it.$eval('.ov-title', (e) => e.textContent);
    if (t.includes(title)) {
      await it.click();
      break;
    }
  }
  await wait(150);
};

await page.goto(fileUrl, { waitUntil: 'load' });
await wait(400);

// 1. Start button
ok((await st()).scene === 0, 'opens on PRESS START');
await page.click('.start-btn');
await wait(100);
ok((await st()).scene === 1, 'START button advances to the hook question');

// 2. Full main flow by keyboard, never entering the appendix
await press('ArrowRight', 61);
let s = await st();
ok(s.scene === 13 && s.step === 5, 'ArrowRight reaches the last step of the conclusion', `scene ${s.scene} step ${s.step}`);
await press('ArrowRight', 3);
s = await st();
ok(s.scene === 13, 'main flow never continues into the appendix');
await press('ArrowLeft');
ok((await st()).step === 4, 'ArrowLeft goes back one step');
ok(s.timerStart !== null, 'presentation timer starts on first advance');

// 3. Overview (M) + Escape
await press('m');
ok(!!(await page.$('.overview')), 'M opens mission overview');
const sections = await page.$$eval('.ov-section', (e) => e.map((x) => x.textContent));
ok(sections[0]?.includes('14 SCENES') && sections[0]?.includes('15:00'), 'overview shows main flow = 14 scenes, 15:00', sections[0]);
await press('Escape');
ok(!(await page.$('.overview')), 'Escape closes overview');

// 4. 24-hour challenge
await openFromOverview('The 24-Hour Challenge');
ok((await st()).scene === 9, 'overview jumps to the 24-hour challenge');
await page.focus('.big-range');
await press('ArrowRight', 8);
s = await st();
ok(s.interactions.alloc.gaming === 5, 'slider arrows set gaming to 5h', `${s.interactions.alloc.gaming}h`);
ok(s.scene === 9 && s.step === 0, 'slider arrows do NOT navigate slides');
ok(await page.$eval('.clock-center', (e) => e.classList.contains('is-debt')), 'clock shows OVERDRAWN');
await press('Escape');
for (const name of ['Sleep', 'Sleep', 'Studying', 'Studying', 'Family & friends', 'Family & friends', 'Exercise & outdoors', 'Exercise & outdoors']) {
  await page.click(`button[aria-label="Take 30 minutes from ${name}"]`);
}
s = await st();
const total = Object.values(s.interactions.alloc).reduce((a, b) => a + b, 0);
ok(total === 24, '−30m buttons rebalance the day to 24h', `${total}h`);
ok(await page.$eval('.clock-center', (e) => e.classList.contains('is-ok')), 'clock shows DAY IS FULL');
ok((await st()).step === 0, 'clicking buttons does not navigate');
await press(' ');
s = await st();
ok(s.scene === 9 && s.step === 1, 'Space after a mouse click advances (button focus released)');
const receipt = await page.$eval('.receipt', (e) => e.textContent);
ok(receipt.includes('SLEEP') && receipt.includes('+4h'), 'trade receipt lists the trades', receipt.replace(/\s+/g, ' ').slice(0, 80));
ok(!(await page.$('.receipt-warn')), 'no sleep warning at exactly 7h (warning only below 7h)');
await page.focus('.sc-challenge .ghost-btn');
await press(' ');
s = await st();
ok(s.step === 1 && s.interactions.alloc.gaming === 1, 'Space on a focused button presses it and does not navigate');

// 5. Skill tree click
await openFromOverview('Level Up');
await press('ArrowRight', 6);
await page.click('g.skill[aria-label="Teamwork & Connection"]');
await wait(100);
s = await st();
ok(s.interactions.selectedSkill === 'social', 'clicking a skill hexagon selects it');
ok((await page.$eval('.skill-title', (e) => e.textContent)) === 'Teamwork & Connection', 'skill panel shows the clicked skill');

// 6. Original negative-effect scenes
await openFromOverview('The Hidden Cost');
ok((await st()).scene === 4, 'hidden cost spectrum is scene 5');
await press('ArrowRight', 6);
s = await st();
ok(s.scene === 5 && s.step === 0, 'spectrum leads into Education');
await press('ArrowRight', 3);
ok((await st()).scene === 6, 'Education leads into Health');
await press('ArrowRight');
await wait(100);
ok(await page.$eval('.sc-health', (e) => e.classList.contains('is-late')), 'health clock runs to 03:12');
await press('ArrowRight', 3);
ok((await st()).scene === 7, 'Health leads into Daily Life');

// 7. Boss battle reaches the conclusion
await openFromOverview('The Other Side');
ok((await st()).scene === 10, 'The Other Side is in the main flow');
await press('ArrowRight', 6);
ok((await st()).scene === 11, 'The Other Side leads into the Boss Battle');
ok(!!(await page.$('.boss-intro')), 'boss step 0 shows the original intro');
await press('ArrowRight', 7);
ok(!!(await page.$('.boss-final')), 'boss battle ends with the conclusion line');

// 8. Settings toggles
await openFromOverview('Real Life Settings');
const btns = await page.$$('.setting');
await btns[2].click();
await btns[6].click();
s = await st();
ok(s.interactions.settings.sleep && s.interactions.settings.notifs, 'settings toggle on click');
ok((await page.$eval('.settings-count', (e) => e.textContent)).startsWith('2 / 8'), 'settings counter updates');

// 9. Appendix navigation stays inside the appendix
await openFromOverview('Reality Check');
s = await st();
ok(s.scene === 14, 'appendix A opens from overview');
await press('ArrowLeft');
ok((await st()).scene === 14, 'ArrowLeft at the first appendix scene does not jump into the main flow');
await press('ArrowRight');
await page.click('.file-tab:nth-child(1)');
ok((await st()).interactions.selectedFile === 0, 'research file tabs are clickable');
await openFromOverview('Notification Experiment');
await press('ArrowRight', 2);
await page.click('.np-choice');
ok((await st()).interactions.notifChoice === 'A', 'notification choice A is clickable');
await openFromOverview('Research Credits');
await press('ArrowRight', 2);
ok((await st()).scene === 18, 'appendix ends at Research Credits');
ok((await page.$$('.refs li')).length === 13, 'credits list 13 references');

// 10. Emergency mode
await openFromOverview('The Hidden Cost');
await press('e');
ok(await page.evaluate(() => document.documentElement.classList.contains('emergency')), 'E turns on emergency mode');
ok(!!(await page.$('.spectrum-note')), 'emergency mode shows the complete static scene');
await press('ArrowRight');
ok((await st()).scene === 5, 'emergency mode moves one scene per press');
await press('e');

// 11. Presenter console
await press('p');
ok(!!(await page.$('.presenter')), 'P opens presenter console');
ok((await page.$$('.pr-ag')).length === 14, 'agenda lists 14 main scenes');
const recommended = await page.$eval('.pr-timers', (e) => e.textContent);
ok(recommended.includes('recommended 00:50'), 'presenter shows recommended scene time', 'Education = 00:50');
const before = (await st()).step;
await page.click('.pr-btn.primary');
ok((await st()).step === before + 1, 'presenter NEXT button advances');
await page.click('.pr-ag:nth-child(11)');
ok((await st()).scene === 9, 'agenda item jumps to its scene');
ok(!!(await page.$('.pr-ctrl')), 'challenge controls appear in presenter console');
await press('p');
ok(!(await page.$('.presenter')), 'P closes presenter console');

ok(errors.length === 0, 'no console or page errors', errors.join(' | '));

// 12. Two-window sync (http://localhost and file://)
async function syncTest(url, label) {
  const ctx = await browser.createBrowserContext();
  const a = await ctx.newPage();
  const b = await ctx.newPage();
  await a.goto(url, { waitUntil: 'load' });
  await b.goto(url + (url.includes('?') ? '&' : '?') + 'view=audience', { waitUntil: 'load' });
  await wait(300);
  await a.bringToFront();
  await a.keyboard.press('ArrowRight');
  await a.keyboard.press('ArrowRight');
  await wait(400);
  const sa = await a.evaluate(() => window.__gobState());
  const sb = await b.evaluate(() => window.__gobState());
  ok(sa.scene === sb.scene && sa.step === sb.step && sa.scene === 1, `window sync over ${label}`, `presenter ${sa.scene}/${sa.step} vs audience ${sb.scene}/${sb.step}`);
  await ctx.close();
}
const html = readFileSync(file);
const server = createServer((_, res) => {
  res.writeHead(200, { 'content-type': 'text/html' });
  res.end(html);
});
await new Promise((r) => server.listen(4799, r));
await syncTest('http://localhost:4799/', 'http://localhost');
server.close();
await syncTest(fileUrl, 'file://');

await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
