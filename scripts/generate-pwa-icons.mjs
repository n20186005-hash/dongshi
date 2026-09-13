import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const outputDir = path.join(root, 'public/icons');

// 以品牌 Logo（日落、海面與木棧道意象）輸出 App 圖示。
// scale 控制圖形在畫布中的佔比：一般圖示較大，maskable 需縮小以保留安全區。
function iconSvg(size, scale) {
  const inner = 64;
  const scaled = inner * scale;
  const offset = (size - scaled) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <rect width="${size}" height="${size}" fill="#164B60"/>
  <g transform="translate(${offset} ${offset}) scale(${scaled / inner})">
    <path d="M20 33a12 12 0 0 1 24 0Z" fill="#F08A4B"/>
    <rect x="8" y="33" width="48" height="3" fill="#F4EBDD"/>
    <g stroke="#F4EBDD" stroke-width="3" stroke-linecap="round">
      <line x1="12" y1="46" x2="52" y2="46"/>
      <line x1="18" y1="46" x2="18" y2="55"/>
      <line x1="32" y1="46" x2="32" y2="55"/>
      <line x1="46" y1="46" x2="46" y2="55"/>
    </g>
  </g>
</svg>`;
}

const outputs = [
  ['icon-192.png', 192, 0.72],
  ['icon-512.png', 512, 0.72],
  ['icon-maskable-192.png', 192, 0.55],
  ['icon-maskable-512.png', 512, 0.55],
  ['apple-touch-icon.png', 180, 0.72],
];

await mkdir(outputDir, { recursive: true });

for (const [name, size, scale] of outputs) {
  await sharp(Buffer.from(iconSvg(size, scale)))
    .png({ compressionLevel: 9 })
    .toFile(path.join(outputDir, name));
}

console.log(`Generated ${outputs.length} PWA icons in public/icons`);
