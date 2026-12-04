// Builds the goal wallpapers: one bare mark per project, scattered on a dark grid.
// Run from this folder: node build.mjs   (needs Playwright: npx -y playwright install chromium, then npm i --no-save playwright in this repo)
// Everything you'd change is in the four lists below. The README says why each value is what it is.
import { createRequire } from 'node:module';
import { writeFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
const here = resolve(import.meta.dirname);
const { chromium } = createRequire(import.meta.url)('playwright');

// Marks, in the order the layout's points are listed. size = base × logo × weight.
// logo evens out how big each file draws; weight is how much the project matters right now.
const MARKS = [
  { file: 'grumpy-river-otter.svg', logo: 1.15, weight: 1.3 },
  { file: 'vonthorn-thorn.svg',     logo: 0.80, weight: 1.7 },
  { file: 'couch-draft.svg',        logo: 1.00, weight: 1.3 },
  { file: 'washwizard.svg',         logo: 1.10, weight: 1.7 },
  { file: 'switchboard.svg',        logo: 0.72, weight: 1.0 },
  { file: 'game-night-coin.svg',    logo: 0.82, weight: 1.0 },
  { file: 'portfolio.svg',          logo: 0.82, weight: 0.65 },
  { file: 'bs-seal.png',            logo: 0.95, weight: 1.0 },
];

// Layout 6: mark centres in points (CSS px) and a tilt for each, in degrees.
const LAYOUT = {
  phone: { pts: [[321.282,788.768],[204.556,491.327],[123.416,340.633],[123.404,773.606],[310.819,339.624],[67.088,595.114],[348.571,588.477],[231.597,641.089]],
             tilt: [-2.3,-5.1,-7.6,-2.2,7.4,2.5,-5.0,2.0], base: 80 },
  desktop: { pts: [[926.331,834.457],[1001.852,309.888],[298.198,861.435],[1463.195,669.15],[496.902,172.921],[174.011,372.896],[1715.939,248.386],[561.976,536.071]],
             tilt: [-1.8,1.1,-2.3,0.3,6.2,0.9,-2.1,-2.8], base: 195 },
};

// Screens. The phone layout's top row (y 340.6) and bottom row (y 788.8) are stretched to [top, bottom];
// scale grows or shrinks every mark.
const SCREENS = [
  { name: 'iphone-lock-screen', layout: 'phone', w: 402, h: 874, dpr: 3, top: 340.6, bottom: 668, scale: 0.92 }, // 1206×2622, under the clock, above the shortcut buttons
  { name: 'iphone-home-screen', layout: 'phone', w: 402, h: 874, dpr: 3, top: 150, bottom: 648, scale: 1.22 },   // under the status bar, above the dock
  { name: 'desktop',            layout: 'desktop', w: 1920, h: 1080, dpr: 2 },                                    // 3840×2160
];

// Backgrounds: a flat color with a fine grid, a major grid every 5 squares, and a little grain.
const COLORS = [
  { name: 'midnight-blueprint', bg: '#0e2238', minor: 'rgba(255,255,255,.08)',  major: 'rgba(255,255,255,.14)' },
  { name: 'charcoal-grid',      bg: '#141518', minor: 'rgba(255,255,255,.045)', major: 'rgba(255,255,255,.085)' },
];

const grid = (col, step, thick = 1) =>
  `<div style="position:absolute;inset:0;background-image:linear-gradient(${col} ${thick}px,transparent ${thick}px),linear-gradient(90deg,${col} ${thick}px,transparent ${thick}px);background-size:${step}px ${step}px"></div>`;
const grain = `<svg style="position:absolute;inset:0;width:100%;height:100%;opacity:.08;mix-blend-mode:overlay"><filter id="g"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="100%" height="100%" filter="url(#g)"/></svg>`;

function page(screen, color) {
  const L = LAYOUT[screen.layout], phone = screen.layout === 'phone';
  const minor = phone ? 14 : 28, major = phone ? 70 : 140;
  const y = v => phone ? screen.top + (v - 340.6) * (screen.bottom - screen.top) / (788.8 - 340.6) : v;
  const base = L.base * (screen.scale ?? 1);
  const marks = MARKS.map((m, i) => {
    const s = base * m.logo * m.weight, [cx, cy] = L.pts[i];
    return `<img src="file://${here}/marks/${m.file}" style="position:absolute;left:${(cx - s / 2).toFixed(1)}px;top:${(y(cy) - s / 2).toFixed(1)}px;width:${s.toFixed(1)}px;height:${s.toFixed(1)}px;object-fit:contain;transform:rotate(${L.tilt[i]}deg)">`;
  }).join('');
  return `<!doctype html><html><body style="margin:0;width:${screen.w}px;height:${screen.h}px;overflow:hidden;position:relative;background:${color.bg}">${grid(color.minor, minor)}${grid(color.major, major, 1.4)}${grain}${marks}</body></html>`;
}

const out = resolve(here, process.argv[2] ?? 'final');
mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
for (const screen of SCREENS) {
  const tab = await browser.newPage({ viewport: { width: screen.w, height: screen.h }, deviceScaleFactor: screen.dpr });
  for (const color of COLORS) {
    const html = resolve(out, '.page.html');
    writeFileSync(html, page(screen, color));
    await tab.goto('file://' + html);
    await tab.waitForTimeout(300);
    await tab.screenshot({ path: resolve(out, `${color.name}-${screen.name}.png`) });
    console.log(`${color.name}-${screen.name}.png`);
  }
  await tab.close();
}
await browser.close();
