import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const outputDir = path.join(root, 'public/images/og');

const pages = [
  ['home', '東石漁人碼頭', '停車・玩水・夕陽・交通完整指南', 'hero.jpg', '#F08A4B'],
  ['today', '今日狀況', '天氣・風速・日落・戲水資訊', 'wharf-view.jpg', '#F08A4B'],
  ['opening-hours', '開放時間', '園區、水舞區與設施分開看', 'wharf-plaza.jpg', '#DCA85D'],
  ['water-play', '親子戲水攻略', '時段・沖洗・更衣・準備清單', 'water-fountain.jpg', '#56B9D0'],
  ['parking', '停車攻略', '入口・步行距離・活動日交通', 'panorama.jpg', '#DCA85D'],
  ['transportation', '東石漁人碼頭怎麼去', '自駕・公車・高鐵轉乘', 'boardwalk.jpg', '#7DC2A2'],
  ['map', '園區導覽地圖', '停車・廁所・戲水・夕陽位置', 'hero.jpg', '#F08A4B'],
  ['facilities', '園區設施', '廁所・沖洗・更衣・遮蔭', 'oyster-shell-hall.jpg', '#DCA85D'],
  ['field-check', '現地查核', 'GPS・步行分鐘・無障礙動線', 'wharf-2015.jpg', '#7DC2A2'],
  ['audio-guide', '台語聲音導覽', '六個沿海故事點・錄音稿', 'oyster-farm.jpg', '#F08A4B'],
  ['sunset', '東石夕陽攻略', '每日自動日落時間・最佳位置', 'harbor-view.jpg', '#F08A4B'],
  ['faq', '常見問題', '開放・停車・玩水・交通一次解答', 'wharf-sunset.jpg', '#56B9D0'],
  ['guide', '遊覽指南', '季節策略・分眾路線・訪客服務', 'boardwalk.jpg', '#7DC2A2'],
  ['tide', '潮汐與海邊景觀', '今日滿潮乾潮時間與潮位趨勢', 'harbor-view.jpg', '#56B9D0'],
];

const escapeXml = (text) =>
  text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

const overlay = (title, subtitle, accent) => Buffer.from(`
  <svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="shade" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#092F3D" stop-opacity="0.96"/>
        <stop offset="0.62" stop-color="#092F3D" stop-opacity="0.78"/>
        <stop offset="1" stop-color="#092F3D" stop-opacity="0.24"/>
      </linearGradient>
    </defs>
    <rect width="1200" height="630" fill="url(#shade)"/>
    <rect x="76" y="93" width="88" height="9" rx="4.5" fill="${accent}"/>
    <text x="76" y="188" fill="#F4EBDD" font-family="PingFang TC, Noto Sans TC, sans-serif" font-size="66" font-weight="700">${escapeXml(title)}</text>
    <text x="79" y="255" fill="#F4EBDD" fill-opacity="0.9" font-family="PingFang TC, Noto Sans TC, sans-serif" font-size="30" font-weight="500">${escapeXml(subtitle)}</text>
    <g transform="translate(76 490)">
      <rect width="54" height="54" rx="12" fill="#164B60" stroke="#F4EBDD" stroke-opacity="0.5"/>
      <path d="M14 29a13 13 0 0 1 26 0Z" fill="${accent}"/>
      <rect x="7" y="29" width="40" height="3" fill="#F4EBDD"/>
      <path d="M10 40h34M17 40v8M27 40v8M38 40v8" stroke="#F4EBDD" stroke-width="2.5" stroke-linecap="round"/>
    </g>
    <text x="148" y="522" fill="#F4EBDD" font-family="PingFang TC, Noto Sans TC, sans-serif" font-size="26" font-weight="700">東石漁人碼頭</text>
  </svg>
`);

await mkdir(outputDir, { recursive: true });

for (const [slug, title, subtitle, background, accent] of pages) {
  await sharp(path.join(root, 'public/images', background))
    .resize(1200, 630, { fit: 'cover', position: 'centre' })
    .composite([{ input: overlay(title, subtitle, accent), top: 0, left: 0 }])
    .png({ compressionLevel: 9, palette: true })
    .toFile(path.join(outputDir, `${slug}.png`));
}

console.log(`Generated ${pages.length} OG images in public/images/og`);
