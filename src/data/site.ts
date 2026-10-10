export const SITE = {
  name: '東石漁人碼頭',
  nameEn: "Dongshi Fisherman's Wharf Guide",
  domain: 'https://dongshi.org',
  // Google Analytics 4 衡量 ID（由 gtag.js 片段提供）
  gaId: 'G-HXM22WWPKP',
  tagline: '吹海風、玩水、看夕陽，出發前先看完整資訊。',
  address: '614 嘉義縣東石鄉東石村彩霞大道420號',
  phone: '+886 5 362 1855',
  // 交通部觀光署景點資料座標；園內各設施座標另見實地查核頁。
  geo: { lat: 23.448865, lng: 120.13533 },
  mapsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=%E6%9D%B1%E7%9F%B3%E6%BC%81%E4%BA%BA%E7%A2%BC%E9%A0%AD',
};

/**
 * 單景點 SEO 實體綁定資料。
 * 在使用者提供的「單景點 SEO 實體綁定配置變數表」中，本物件即為各 {{}} 佔位符的實際值。
 */
export const ENTITY = {
  fullName: '東石漁人碼頭',
  fullNameEn: "Dongshi Fisherman's Wharf",
  shortName: '東石漁人碼頭',
  shortNameEn: 'Dongshi Wharf',
  city: '東石鄉',
  cityEn: 'Dongshi Township',
  village: '東石村',
  stateProvince: '嘉義縣',
  stateProvinceEn: 'Chiayi County',
  country: '台灣',
  countryEn: 'Taiwan',
  countryCode: 'TW',
  postalCode: '614',
  latitude: 23.448865,
  longitude: 120.13533,
  plusCode: 'C4XP+G4',
  streetAddress: '東石村彩霞大道420號',
  fullAddress: '614 嘉義縣東石鄉東石村彩霞大道420號',
  mapsShareUrl: 'https://maps.app.goo.gl/cwuPdAcigeVDtjYC6',
  mapsEmbedSrc:
    'https://www.google.com/maps?q=23.448865,120.13533&hl=zh-TW&z=15&output=embed',
  govtTourismUrl: 'https://www.swcoast-nsa.gov.tw/zh-tw/attraction/details/35',
  govtTourismName: '交通部觀光署雲嘉南濱海國家風景區管理處',
  localGovUrl: 'https://www.tbocc.gov.tw/',
  localGovName: '嘉義縣文化觀光局',
  nearbyLandmark1: '東石漁港',
  nearbyLandmark2: '鰲鼓溼地森林園區',
} as const;

/**
 * Google 商家資訊（評分、評論數與類別）。
 * 使用者提供之最新數據；頁面須同步顯示並註明來源與資料時間。
 */
export const GOOGLE_REVIEW = {
  rating: 4.2,
  reviewCount: 23188,
  category: 'Fishing pier',
  categoryZh: '漁港／濱海景點',
  sourceUrl: 'https://maps.app.goo.gl/cwuPdAcigeVDtjYC6',
  sourceName: 'Google 地圖商家資訊',
  updated: '2026-09-13',
  updatedLabel: '2026 年 9 月',
} as const;

export interface Source {
  name: string;
  url: string;
  note: string;
}

/** 資料來源（E-E-A-T：公開官方資料、Google 商家資訊、氣象資料與照片授權）。 */
export const SOURCES: Source[] = [
  {
    name: 'Google 地圖 東石漁人碼頭商家資訊',
    url: GOOGLE_REVIEW.sourceUrl,
    note: `評分 ${GOOGLE_REVIEW.rating} 星、${GOOGLE_REVIEW.reviewCount.toLocaleString('en-US')} 則評論、類別「${GOOGLE_REVIEW.category}」，以及地址與電話（資料時間：${GOOGLE_REVIEW.updatedLabel}）。`,
  },
  {
    name: ENTITY.govtTourismName,
    url: ENTITY.govtTourismUrl,
    note: '東石漁人碼頭官方景點介紹、園區設施與濱海遊憩資訊。',
  },
  {
    name: ENTITY.localGovName,
    url: ENTITY.localGovUrl,
    note: '水舞區開放時段、地方活動與交通管制公告。',
  },
  {
    name: 'Wikimedia Commons 創用 CC 圖庫',
    url: 'https://commons.wikimedia.org/',
    note: '部分實景照片之授權來源，作者與授權標示於各圖說。',
  },
];

export const NAV = [
  { href: '/today/', label: '今日狀況' },
  { href: '/opening-hours/', label: '開放時間' },
  { href: '/water-play/', label: '戲水區' },
  { href: '/parking/', label: '停車' },
  { href: '/transportation/', label: '交通' },
  { href: '/map/', label: '園區地圖' },
  { href: '/facilities/', label: '設施' },
  { href: '/sunset/', label: '夕陽' },
  { href: '/tide/', label: '潮汐' },
  { href: '/guide/', label: '遊覽指南' },
  { href: '/faq/', label: '常見問題' },
] as const;

/**
 * 次要頁面：內容屬查核紀錄與在地聲音等支援性主題，
 * 不放入主導覽以免導覽過長，但由 Base.astro 統一渲染為頁尾連結與麵包屑名稱，
 * 確保每一頁都有連到它們，不會成為只有 sitemap 才知道的孤島頁。
 */
export const SECONDARY_PAGES = [
  { href: '/field-check/', label: '實地查核' },
  { href: '/audio-guide/', label: '台語聲音導覽' },
] as const;

/** 人工維護的簡要狀態；天氣由 /api/weather 自動取得。 */
export const STATUS = {
  parking: { label: '停車', state: '一般' },
  event: { label: '活動', state: '無' },
};

/**
 * 停車場資訊（人工整理，附查核日期）。
 * 收費與開放狀態可能隨主管機關或現場公告調整，故標註核實時間，並以現場告示為準。
 */
export const PARKING = {
  verified: '2026-09',
  feeNote: '目前園區停車為免費開放（以現場公告為準）；大型活動日可能實施交通管制與接駁調整。',
  lots: [
    {
      type: '汽車停車場',
      location: '彩霞大道園區入口旁（導航設「東石漁人碼頭」或下方 Google 地圖連結）',
      fee: '免費',
      walkToWater: '至親水區約 320 公尺，步行約 5 分鐘',
      tip: '假日傍晚（16:00 後）最壅塞，建議提早抵達或往外圍找路邊合法停車。',
    },
    {
      type: '機車停車區',
      location: '園區入口周邊',
      fee: '免費',
      walkToWater: '至親水區約 200–300 公尺',
      tip: '機車進出較彈性，活動日也相對好停。',
    },
    {
      type: '大客車',
      location: '入口周邊指定區域',
      fee: '請依現場指揮',
      walkToWater: '下客後依指引停放',
      tip: '團體出遊請先與司機確認下客點。',
    },
  ],
} as const;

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
    alt: '東石漁人碼頭（嘉義縣東石鄉，台灣）親水區全景：沙池、虎鯨雕塑、涼亭與白色遊客中心建築',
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
