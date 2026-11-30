// Generates banner and zen SVGs (dark + light) from one palette.
// Run: node scripts/build-svgs.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
import { PAL, ACCENT, SANS, SERIF, frame } from './palette.mjs';

const OUT = new URL('../assets/', import.meta.url).pathname;
mkdirSync(OUT, { recursive: true });
const { coral, teal } = ACCENT;

/* ---------- 1. banner ---------- */
function banner(p) {
  const H = 290;
  const css = `
.d{stroke-dasharray:1 1;stroke-dashoffset:0;fill:none;stroke-linecap:round;stroke-linejoin:round;animation:draw 1s cubic-bezier(.5,0,.3,1) both}
@keyframes draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
.tag{font:400 21px ${SANS};fill:${p.muted};letter-spacing:.5px;animation:fade .7s ease-out 2.3s both}
@keyframes fade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}`;
  const body = `
<path class="d" pathLength="1" stroke="${coral}" stroke-width="10" style="animation-duration:1.1s;animation-delay:.1s"
 d="M410 102C396 84 348 82 346 112C344 140 410 134 411 160C412 190 360 192 343 170"/>
<path class="d" pathLength="1" stroke="${teal}" stroke-width="10" style="animation-duration:.8s;animation-delay:1.1s"
 d="M470 50C468 98 465 138 472 164C476 177 490 179 501 169"/>
<path class="d" pathLength="1" stroke="${teal}" stroke-width="10" style="animation-duration:.4s;animation-delay:1.8s"
 d="M444 96C464 92 486 94 504 90"/>
<path class="d" pathLength="1" stroke="${p.muted}" stroke-width="3" style="animation-duration:.5s;animation-delay:1.9s"
 d="M330 204C362 196 382 212 420 203S482 197 512 205"/>
<text class="tag" x="420" y="250" text-anchor="middle">data &amp; analytics engineer · builds the tools too</text>`;
  return frame(H, p, p.bg, 'st — data and analytics engineer, builds the tools too', css, body);
}

/* ---------- 2. zen ---------- */
function zen(p) {
  const H = 300;
  const css = `
.z{font:400 32px ${SERIF};fill:${p.text};animation:fade 3.2s ease-in-out .3s both}
.n{font:400 15px ${SERIF};fill:${p.muted};font-style:italic;animation:fade 3s ease-in-out 2.2s both}
@keyframes fade{from{opacity:0}to{opacity:1}}`;
  const body = `<text class="z" x="420" y="148" text-anchor="middle">relax, you're doing fine.</text>
<text class="n" x="420" y="190" text-anchor="middle">— st</text>`;
  return frame(H, p, p.zen, "relax, you're doing fine.", css, body);
}

for (const mode of ['dark', 'light']) {
  const p = PAL[mode];
  const files = { banner, zen };
  for (const [name, fn] of Object.entries(files)) writeFileSync(`${OUT}${name}-${mode}.svg`, fn(p));
}
console.log('wrote banner/zen x dark/light');
