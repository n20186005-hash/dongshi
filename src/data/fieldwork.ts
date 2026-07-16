export type Verification = '官方資料' | '公開地圖初值' | '待現場查核';

export interface FieldPoint {
  id: string;
  name: string;
  coordinate: string | null;
  source: string;
  sourceUrl?: string;
  walkFromParking: string;
  accessibility: string;
  verification: Verification;
}

export const FIELD_POINTS: FieldPoint[] = [
  {
    id: 'main',
    name: '東石漁人碼頭（園區定位點）',
    coordinate: '23.448865, 120.135330',
    source: '交通部觀光署景點資料',
    sourceUrl: 'https://www.tad.gov.tw/m1.aspx?id=A12-00355&sNo=0001116',
    walkFromParking: '約 5 分鐘（公開地圖距離估算）',
    accessibility: '官方列有 1 間無障礙廁所；實際連續動線待量測。',
    verification: '官方資料',
  },
  {
    id: 'parking',
    name: '汽車停車場',
    coordinate: '23.451860, 120.135130',
    source: 'OpenStreetMap 公開圖資初值',
    walkFromParking: '起點',
    accessibility: '無障礙車位、路緣斜坡與入口高差待現場確認。',
    verification: '公開地圖初值',
  },
  {
    id: 'ocean-station',
    name: '東石海洋驛站',
    coordinate: '23.451568, 120.133951',
    source: '海巡署公開資料',
    sourceUrl: 'https://www.cga.gov.tw/GipOpen/wSite/ct?ctNode=11556&mp=9993&xItem=157370',
    walkFromParking: '約 2–3 分鐘（座標直線距離換算）',
    accessibility: '官方列有無障礙廁所、飲水與沖洗服務；入口動線待現場確認。',
    verification: '官方資料',
  },
  {
    id: 'wharf',
    name: '遊客中心／商店街一帶',
    coordinate: '23.451090, 120.135290',
    source: 'OpenStreetMap 公開圖資初值',
    walkFromParking: '約 2 分鐘（約 90 公尺）',
    accessibility: '鋪面、門檻、坡道寬度待現場量測。',
    verification: '公開地圖初值',
  },
  {
    id: 'windmill',
    name: '風車地標',
    coordinate: '23.450710, 120.134290',
    source: 'OpenStreetMap 公開圖資初值',
    walkFromParking: '約 3 分鐘（約 170 公尺）',
    accessibility: '由停車場至地標的無階梯路線待現場確認。',
    verification: '公開地圖初值',
  },
  {
    id: 'water',
    name: '親水／水舞區',
    coordinate: '23.449130, 120.136260',
    source: 'OpenStreetMap 公開圖資初值',
    walkFromParking: '約 5 分鐘（約 320 公尺）',
    accessibility: '濕區止滑、輪椅觀看位置及相鄰坡道待現場確認。',
    verification: '公開地圖初值',
  },
  {
    id: 'beach',
    name: '人工沙灘／沙池',
    coordinate: '23.449000, 120.135940',
    source: 'OpenStreetMap 公開圖資初值',
    walkFromParking: '約 5 分鐘（約 320 公尺）',
    accessibility: '沙地本身不利輪椅；邊緣停留空間待現場確認。',
    verification: '公開地圖初值',
  },
  {
    id: 'rinse',
    name: '沖洗與更衣空間',
    coordinate: null,
    source: '雲嘉南濱海國家風景區公開設施描述（僅確認設有沖洗）',
    sourceUrl: 'https://www.swcoast-nsa.gov.tw/zh-tw/attraction/details/35',
    walkFromParking: '待以入口至設施的實際步行計時',
    accessibility: '入口寬度、門檻、扶手與止滑待現場查核。',
    verification: '待現場查核',
  },
  {
    id: 'toilets',
    name: '各處廁所／無障礙廁所',
    coordinate: null,
    source: '官方資料僅確認設施存在，未提供各棟座標',
    walkFromParking: '待逐一計時',
    accessibility: '門寬、迴轉空間、扶手、尿布台及開放時間待逐一查核。',
    verification: '待現場查核',
  },
  {
    id: 'boardwalk',
    name: '海邊木棧道／夕陽觀賞點',
    coordinate: null,
    source: '園區公開影像可辨識，精確入口與終點待量測',
    walkFromParking: '待以無障礙路線實際計時',
    accessibility: '坡度、有效寬度、休息點與夜間照度待現場查核。',
    verification: '待現場查核',
  },
];

export const PHOTO_SHOTS = [
  ['01-entrance-cai-xia-avenue.jpg', '彩霞大道主要入口', '正面全景、入口標誌、轉入動線各 1 張'],
  ['02-parking-entry.jpg', '汽車／機車停車入口', '車道標線、收費公告、無障礙車位各 1 張'],
  ['03-rinse-facility.jpg', '沖洗設施', '外觀、使用規則、龍頭數量、地面止滑'],
  ['04-changing-room.jpg', '更衣空間', '外觀與無人狀態；禁止拍攝使用者'],
  ['05-toilet-*.jpg', '每一處廁所', '入口、開放時間、無障礙標誌；每棟分開編號'],
  ['06-accessible-route-*.jpg', '無障礙連續動線', '停車位到廁所、親水區、木棧道的每個轉折'],
  ['07-night-lighting-*.jpg', '夜間照明', '入口、主步道、廁所外、木棧道；日落後同一曝光基準'],
] as const;

export const FIELD_METHOD = [
  '座標以手機定位靜置 20 秒後記錄，保留六位小數與裝置截圖。',
  '步行時間由停車場無障礙車位起算，以一般成人步速實走兩次並取較慢值。',
  '無障礙動線記錄門檻、最窄寬度、坡度、鋪面、休息點與無法通行處。',
  '照片保留原始檔與 EXIF，不拍攝可辨識的兒童、遊客或車牌。',
] as const;
