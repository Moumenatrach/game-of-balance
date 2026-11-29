// Renders every scene (final step) with headless Edge/Chrome at 1920x1080 and 1280x720.
// Usage: npm run build:single && npm run shots [-- 1920x1080] [-- scene=3]
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const BROWSERS = [
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/usr/bin/google-chrome',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
];
const browser = BROWSERS.find((b) => existsSync(b));
if (!browser) throw new Error('No Chromium-based browser found');

const file = resolve('dist-single/index.html');
if (!existsSync(file)) throw new Error('Run "npm run build:single" first');
const out = resolve('screenshots');
mkdirSync(out, { recursive: true });

const STEPS = [1, 4, 5, 7, 6, 3, 4, 4, 4, 2, 6, 8, 3, 6, 4, 5, 3, 1, 1];
const sizes = process.argv.find((a) => /^\d+x\d+$/.test(a)) ? [process.argv.find((a) => /^\d+x\d+$/.test(a))] : ['1920x1080', '1280x720'];
const only = process.argv.find((a) => a.startsWith('scene='));
const extra = process.argv.find((a) => a.startsWith('step='));

for (const size of sizes) {
  const [w, h] = size.split('x');
  STEPS.forEach((steps, i) => {
    if (only && Number(only.split('=')[1]) !== i) return;
    const step = extra ? Number(extra.split('=')[1]) : steps - 1;
    const url = `${pathToFileURL(file).href}?scene=${i}&step=${step}${process.argv.includes("static") ? "&static=1" : ""}`;
    const png = resolve(out, `${size}-${String(i).padStart(2, '0')}-s${step}${process.argv.includes("static") ? "-static" : ""}.png`);
    execFileSync(browser, [
      '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
      `--window-size=${w},${h}`, '--virtual-time-budget=6000', `--screenshot=${png}`, url,
    ], { stdio: 'ignore' });
    console.log('saved', png);
  });
}
