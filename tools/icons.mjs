// Custom minimalist Hong Kong housing threshold icon for hk-public-housing (#f5f3ec + #d9a441 on #2f5746 sage).
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function number(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}

function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([number(data.length), input, number(crc32(input))]);
}

function distToSegment(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len2 = dx * dx + dy * dy;
  if (len2 === 0) return Math.hypot(px - x1, py - y1);
  const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / len2));
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}

mkdirSync('icons', { recursive: true });
for (const n of [180, 192, 512]) {
  const data = Buffer.alloc((n * 3 + 1) * n);
  const stroke = n * 0.044;
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const u = x + 0.5;
      const v = y + 0.5;
      // Clean pitched roof + tall HK housing tower walls
      const r1 = distToSegment(u, v, n * 0.20, n * 0.44, n * 0.50, n * 0.20);
      const r2 = distToSegment(u, v, n * 0.50, n * 0.20, n * 0.80, n * 0.44);
      const wL = distToSegment(u, v, n * 0.26, n * 0.42, n * 0.26, n * 0.78);
      const wR = distToSegment(u, v, n * 0.74, n * 0.42, n * 0.74, n * 0.78);
      const base = distToSegment(u, v, n * 0.22, n * 0.78, n * 0.78, n * 0.78);
      // Gold check-threshold bars inside
      const b1 = distToSegment(u, v, n * 0.37, n * 0.52, n * 0.63, n * 0.52);
      const b2 = distToSegment(u, v, n * 0.37, n * 0.64, n * 0.55, n * 0.64);
      const isHouse = Math.min(r1, r2, wL, wR, base) < stroke;
      const isBar = Math.min(b1, b2) < stroke * 0.85;
      const color = isHouse ? 0xf5f3ec : isBar ? 0xd9a441 : 0x2f5746;
      data.writeUIntBE(color, y * (n * 3 + 1) + 1 + x * 3, 3);
    }
  }
  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([number(n), number(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(data)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync('icons/app-' + n + '.png', png);
}
