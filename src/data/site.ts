export const SITE = {
  name: '東石漁人碼頭',
  nameEn: "Dongshi Fisherman's Wharf Guide",
  domain: 'https://dongshi.org',
  // Google Analytics 4 衡量 ID（由 gtag.js 片段提供）
  gaId: 'G-HXM22WWPKP',
  tagline: '吹海風、玩水、看夕陽，出發前先看完整資訊。',
  address: '嘉義縣東石鄉彩霞大道420號',
  phone: '05-3621855',
  // 交通部觀光署景點資料座標；園內各設施座標另見實地查核頁。
  geo: { lat: 23.448865, lng: 120.13533 },
  mapsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=%E6%9D%B1%E7%9F%B3%E6%BC%81%E4%BA%BA%E7%A2%BC%E9%A0%AD',
};

export const NAV = [
  { href: '/today/', label: '今日狀況' },
  { href: '/opening-hours/', label: '開放時間' },
  { href: '/water-play/', label: '戲水區' },
  { href: '/parking/', label: '停車' },
  { href: '/transportation/', label: '交通' },
  { href: '/map/', label: '園區地圖' },
  { href: '/facilities/', label: '設施' },
  { href: '/sunset/', label: '夕陽' },
  { href: '/faq/', label: '常見問題' },
] as const;

/** 人工維護的簡要狀態；天氣由 /api/weather 自動取得。 */
export const STATUS = {
  parking: { label: '停車', state: '一般' },
  event: { label: '活動', state: '無' },
};

export interface Photo {
  src: string;
  alt: string;
  caption: string;
  author: string;
  license: string;
  source: string;
}

/**
 * 實景照片。上線初期採用 Wikimedia Commons 創用 CC 授權照片，
 * 現場拍攝完成後逐步替換為自攝圖。
 */
export const PHOTOS = {
  hero: {
    src: '/images/hero.jpg',
    alt: '東石漁人碼頭親水區全景：沙池、虎鯨雕塑、涼亭與白色遊客中心建築',
    caption: '親水區與沙池全景，後方為遊客服務中心與商店街',
    author: 'Mk2010',
    license: 'CC BY-SA 4.0',
    source:
      "https://commons.wikimedia.org/wiki/File:Dongshi_Fisherman's_Wharf,_Chiayi_County_(Taiwan).jpg",
  },
  waterFountain: {
    src: '/images/water-fountain.jpg',
    alt: '東石漁人碼頭噴水區，孩童在水柱間戲水，後方為白色觀景平台',
    caption: '噴水戲水區，後方為觀景平台',
    author: 'Mk2010',
    license: 'CC BY-SA 4.0',
    source:
      "https://commons.wikimedia.org/wiki/File:Spurting_water_fountains_at_Dongshi_Fisherman's_Wharf,_Chiayi_County,_Taiwan.jpg",
  },
  wharfView: {
    src: '/images/wharf-view.jpg',
    alt: '傍晚的東石漁人碼頭大草坡，天空有多隻風箏',
    caption: '傍晚的大草坡與放風箏人潮',
    author: 'S099001',
    license: 'CC BY 3.0',
    source: "https://commons.wikimedia.org/wiki/File:Dongshi_Fisherman's_Wharf.jpg",
  },
  boardwalk: {
    src: '/images/boardwalk.jpg',
    alt: '東石漁港碼頭邊停泊的漁船與乘船處告示',
    caption: '漁港碼頭邊的漁船與乘船處',
    author: 'Ethan Lee',
    license: 'CC BY-SA 3.0',
    source:
      "https://commons.wikimedia.org/wiki/File:%E6%9D%B1%E7%9F%B3%E6%BC%81%E4%BA%BA%E7%A2%BC%E9%A0%AD_Fisherman's_Wharf._-_panoramio.jpg",
  },
  harborBoats: {
    src: '/images/harbor-boats.jpg',
    alt: '海邊木棧道、消波塊與淺海上成排的蚵架',
    caption: '海邊木棧道下方的消波塊與近岸蚵架',
    author: 'lienyuan lee',
    license: 'CC BY 3.0',
    source:
      'https://commons.wikimedia.org/wiki/File:%E6%9D%B1%E7%9F%B3%E6%BC%81%E6%B8%AF_Dongshi_Fishing_Harbor_-_panoramio_(2).jpg',
  },
  oysterFarm: {
    src: '/images/oyster-farm.jpg',
    alt: '東石近海的蚵棚竹架',
    caption: '東石近海的蚵棚，是西海岸最有代表性的地景之一',
    author: 'lienyuan lee',
    license: 'CC BY 3.0',
    source:
      'https://commons.wikimedia.org/wiki/File:Dongshi_Oyster_Farm_%E6%9D%B1%E7%9F%B3%E8%9A%B5%E7%94%B0_-_panoramio.jpg',
  },
  oysterShellHall: {
    src: '/images/oyster-shell-hall.jpg',
    alt: '東石漁人碼頭蚵殼館白色拱門建築與石板廣場',
    caption: '蚵殼館與商店街建築',
    author: 'lienyuan lee',
    license: 'CC BY 3.0',
    source:
      'https://commons.wikimedia.org/wiki/File:%E6%9D%B1%E7%9F%B3%E6%BC%81%E4%BA%BA%E7%A2%BC%E9%A0%AD%E8%9A%B5%E6%AE%BC%E9%A4%A8_Dongshi_Fisherman%60s_Wharf_Oyster_Shell_Hall_-_panoramio.jpg',
  },
  harborView: {
    src: '/images/harbor-view.jpg',
    alt: '傍晚的東石漁港，泊船與遠處的船型建築',
    caption: '傍晚的東石漁港',
    author: 'S099001',
    license: 'CC BY-SA 4.0',
    source:
      'https://commons.wikimedia.org/wiki/File:%E6%9D%B1%E7%9F%B3%E6%BC%81%E6%B8%AF.jpg',
  },
  pergola: {
    src: '/images/wharf-2015.jpg',
    alt: '園區內的木造花架廊道、座椅與草地',
    caption: '花架廊道與遮蔭座椅',
    author: 'lienyuan lee',
    license: 'CC BY 3.0',
    source:
      'https://commons.wikimedia.org/wiki/File:Dongshi_Fisherman%60s_Wharf_%E6%9D%B1%E7%9F%B3%E6%BC%81%E4%BA%BA%E7%A2%BC%E9%A0%AD_-_panoramio_(1).jpg',
  },
  loveLandmark: {
    src: '/images/wharf-sunset.jpg',
    alt: '「我愛東石」愛心地標裝置與涼亭廣場',
    caption: '愛心地標與涼亭廣場，是熱門拍照點',
    author: 'lienyuan lee',
    license: 'CC BY 3.0',
    source:
      "https://commons.wikimedia.org/wiki/File:%E6%9D%B1%E7%9F%B3%E6%BC%81%E4%BA%BA%E7%A2%BC%E9%A0%AD_Dongshi_Fisherman_'s_Wharf_-_panoramio.jpg",
  },
  lawn: {
    src: '/images/wharf-plaza.jpg',
    alt: '東石漁人碼頭的大草坡草地',
    caption: '大草坡草地，適合野餐與休息',
    author: 'lienyuan lee',
    license: 'CC BY 3.0',
    source:
      "https://commons.wikimedia.org/wiki/File:%E6%9D%B1%E7%9F%B3%E6%BC%81%E4%BA%BA%E7%A2%BC%E9%A0%AD_Dongshi_Fisherman_'s_Wharf_-_panoramio_(1).jpg",
  },
  panorama: {
    src: '/images/panorama.jpg',
    alt: '東石漁人碼頭園區全景：觀景台、親水區、木棧道與漁港',
    caption: '園區全景：左為遊客中心與觀景台，中為親水區，右為漁港',
    author: '林昶瑞',
    license: 'CC BY-SA 3.0',
    source:
      'https://commons.wikimedia.org/wiki/File:%E6%9D%B1%E7%9F%B3%E6%BC%81%E4%BA%BA%E7%A2%BC%E9%A0%AD_-_panoramio.jpg',
  },
} satisfies Record<string, Photo>;
