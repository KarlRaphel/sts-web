// Render crisp, anti-aliased, full-bleed borderless iOS WebClip & PWA icons from master SVG.
// Writes public/favicon.svg, public/apple-touch-icon.png (180), public/pwa-192x192.png, public/pwa-512x512.png.
import { writeFileSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const MASTER_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <defs>
    <!-- Full-bleed edge-to-edge obsidian twilight backdrop (zero border for iOS squircle mask) -->
    <radialGradient id="bg" cx="50%" cy="38%" r="72%">
      <stop offset="0%" stop-color="#25273d" />
      <stop offset="52%" stop-color="#141624" />
      <stop offset="100%" stop-color="#090a10" />
    </radialGradient>
    <radialGradient id="halo" cx="50%" cy="48%" r="44%">
      <stop offset="0%" stop-color="#dfa343" stop-opacity="0.28" />
      <stop offset="55%" stop-color="#e5484d" stop-opacity="0.08" />
      <stop offset="100%" stop-color="#090a10" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="spireLight" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fff8ea" />
      <stop offset="55%" stop-color="#eadbc0" />
      <stop offset="100%" stop-color="#c9a566" />
    </linearGradient>
    <linearGradient id="spireShade" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#d4ad64" />
      <stop offset="55%" stop-color="#9e783d" />
      <stop offset="100%" stop-color="#5c4422" />
    </linearGradient>
    <linearGradient id="heartGem" x1="25%" y1="10%" x2="75%" y2="95%">
      <stop offset="0%" stop-color="#ff8a8e" />
      <stop offset="45%" stop-color="#e5484d" />
      <stop offset="100%" stop-color="#981b25" />
    </linearGradient>
    <radialGradient id="heartGlow" cx="50%" cy="56%" r="22%">
      <stop offset="0%" stop-color="#ff5a62" stop-opacity="0.58" />
      <stop offset="100%" stop-color="#e5484d" stop-opacity="0" />
    </radialGradient>
  </defs>

  <!-- Edge-to-edge solid canvas (no border, no corner clipping) -->
  <rect width="512" height="512" fill="url(#bg)" />
  <rect width="512" height="512" fill="url(#halo)" />

  <!-- Subtle celestial astrolabe geometry inside safe area -->
  <g fill="none" stroke="#e2bc72" stroke-opacity="0.22">
    <circle cx="256" cy="264" r="168" stroke-width="2" />
    <circle cx="256" cy="264" r="142" stroke-width="1.5" stroke-dasharray="6 10" />
    <path d="M108 386 Q256 352 404 386" stroke-width="1.5" stroke-opacity="0.26" />
  </g>

  <!-- Subtle starlight motes -->
  <g fill="#f6d58b">
    <circle cx="152" cy="154" r="3.2" opacity="0.72" />
    <circle cx="364" cy="168" r="2.6" opacity="0.62" />
    <circle cx="136" cy="312" r="2.2" opacity="0.45" />
    <circle cx="378" cy="296" r="2.8" opacity="0.55" />
    <path d="M256 70 L259 79 L268 82 L259 85 L256 94 L253 85 L244 82 L253 79 Z" opacity="0.92" />
  </g>

  <!-- Faceted Spire Obelisk (centered cleanly in iOS/Android maskable safe zone) -->
  <!-- Left lit ivory-gold facet -->
  <polygon points="256,96 202,262 174,398 256,374" fill="url(#spireLight)" />
  <!-- Right shaded burnished-bronze facet -->
  <polygon points="256,96 310,262 338,398 256,374" fill="url(#spireShade)" />
  <!-- Subtle architectural tier ribs -->
  <path d="M226,188 L256,198 L286,188 M202,262 L256,274 L310,262 M186,334 L256,348 L326,334" fill="none" stroke="#181622" stroke-opacity="0.26" stroke-width="3" />
  <!-- Central vertical ridge highlight -->
  <line x1="256" y1="98" x2="256" y2="374" stroke="#fff8ea" stroke-opacity="0.55" stroke-width="2" />

  <!-- Ground pedestal base chevron -->
  <polygon points="154,412 256,386 358,412 256,426" fill="#d9b266" opacity="0.88" />
  <polygon points="184,412 256,396 328,412 256,419" fill="#fff4d8" opacity="0.45" />

  <!-- Recessed Spire Sanctuary Archway + Glowing Crimson Heart Crystal -->
  <path d="M256,220 L292,276 L256,342 L220,276 Z" fill="#13111c" stroke="#f0cc7c" stroke-width="3.5" />
  <rect width="512" height="512" fill="url(#heartGlow)" />
  <!-- Faceted Ruby Core -->
  <polygon points="256,238 280,276 256,324 232,276" fill="url(#heartGem)" />
  <polygon points="256,238 256,324 232,276" fill="#ffffff" opacity="0.22" />
  <polygon points="256,248 266,276 256,294 246,276" fill="#ffd9db" opacity="0.45" />
</svg>
`;

mkdirSync('public', { recursive: true });
writeFileSync('public/favicon.svg', MASTER_SVG);

// Rasterize crisp anti-aliased PNGs via local Playwright Chromium
const py = `
from playwright.sync_api import sync_playwright
svg = open('public/favicon.svg', encoding='utf-8').read()
html = f'<!doctype html><html><body style="margin:0;padding:0;overflow:hidden;background:#090a10">{svg}</body></html>'
with sync_playwright() as p:
    b = p.chromium.launch()
    for path, sz in [
        ('public/apple-touch-icon.png', 180),
        ('public/pwa-192x192.png', 192),
        ('public/pwa-512x512.png', 512),
    ]:
        ctx = b.new_context(viewport={'width': sz, 'height': sz}, device_scale_factor=1)
        pg = ctx.new_page()
        pg.set_content(html.replace('width="512" height="512"', f'width="{sz}" height="{sz}"'))
        pg.screenshot(path=path)
        ctx.close()
    b.close()
`;

execFileSync('/home/agent/.venvs/playwright/bin/python', ['-c', py], { stdio: 'inherit' });
console.log('Borderless full-bleed Spire WebClip & PWA icons generated.');
