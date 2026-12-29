// Generate minimalist Spire PWA PNG icons (pure Node zlib, zero external deps).
// Writes public/apple-touch-icon.png (180), public/pwa-192x192.png, public/pwa-512x512.png, public/favicon.svg
import { deflateSync } from 'node:zlib';
import { writeFileSync, mkdirSync } from 'node:fs';

function crc32(buf) {
  let table = crc32.table;
  if (!table) {
    table = crc32.table = [];
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      table[n] = c >>> 0;
    }
  }
  let c = 0xffffffff;
  for (const b of buf) c = table[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(td));
  return Buffer.concat([len, td, crc]);
}

function makeSpirePng(size) {
  const raw = Buffer.alloc(size * (1 + size * 4));
  let o = 0;
  const cx = size * 0.5;
  const topY = size * 0.14;
  const botY = size * 0.84;
  const midY = size * 0.52;
  const halfW = size * 0.24;

  for (let y = 0; y < size; y++) {
    raw[o++] = 0;
    for (let x = 0; x < size; x++) {
      // Deep obsidian-slate gradient background
      const t = y / size;
      let R = Math.round(15 + 16 * t);
      let G = Math.round(20 + 18 * t);
      let B = Math.round(28 + 26 * t);
      const A = 255;

      // Subtle inner amber frame
      const edge = Math.min(x, y, size - 1 - x, size - 1 - y);
      if (edge >= size * 0.045 && edge < size * 0.06) {
        R = 212;
        G = 165;
        B = 72;
      }

      // Geometric Spire silhouette (sharp upper obelisk + wider stepped base)
      const dx = Math.abs(x - cx);
      let inSpire = false;
      if (y >= topY && y <= midY) {
        const p = (y - topY) / (midY - topY);
        inSpire = dx <= halfW * 0.72 * p;
      } else if (y > midY && y <= botY) {
        const p = (y - midY) / (botY - midY);
        inSpire = dx <= halfW * (0.72 + 0.38 * p);
      }

      // Inner diamond cutout (Heart of the Spire)
      const coreDist = Math.abs(x - cx) / (size * 0.09) + Math.abs(y - size * 0.56) / (size * 0.12);
      if (inSpire) {
        if (coreDist < 1.0) {
          R = 239;
          G = 68;
          B = 68;
        } else {
          R = 238;
          G = 232;
          B = 216;
        }
      }

      raw[o++] = R;
      raw[o++] = G;
      raw[o++] = B;
      raw[o++] = A;
    }
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

mkdirSync('public', { recursive: true });
writeFileSync('public/apple-touch-icon.png', makeSpirePng(180));
writeFileSync('public/pwa-192x192.png', makeSpirePng(192));
writeFileSync('public/pwa-512x512.png', makeSpirePng(512));
writeFileSync(
  'public/favicon.svg',
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#131924"/><polygon points="32,8 46,54 18,54" fill="#eee8d8"/><polygon points="32,29 38,37 32,45 26,37" fill="#ef4444"/></svg>\n`,
);
console.log('Spire PWA icons written.');
