// Exports a static, all-content PDF (one 1920x1080 page per scene) using headless Edge/Chrome.
// Usage: npm run build:single && npm run pdf
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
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
const pdf = resolve('The-Game-of-Balance.pdf');
execFileSync(browser, [
  '--headless=new', '--disable-gpu', '--no-pdf-header-footer', '--virtual-time-budget=8000',
  `--print-to-pdf=${pdf}`, `${pathToFileURL(file).href}?mode=print`,
], { stdio: 'ignore' });
console.log('saved', pdf);
