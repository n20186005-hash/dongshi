import { visitDetails } from './nearby-visit';
import { coastalAttractions } from './coastal-attractions';

const supplementaryPhotos: Record<number, number[]> = {
  37: [2430],
  39: [36373],
  47: [54040],
  301: [36545],
  1650: [42212],
};

const source = 'https://www.swcoast-nsa.gov.tw';

export const nearby = [
  {
    slug: 'dongshi-xiantian-temple', name: '東石先天宮', id: 247, photo: 36521,
    address: '嘉義縣東石鄉猿樹村246號', hours: '05:30–20:00', phone: '05-3732543',
    contact: '東石先天宮', admission: '一般參拜可直接入廟，參加廟方活動請先洽詢。',
    intro: '從漁人碼頭往東石聚落走，先天宮適合安排在用餐前後。到廟埕回望正殿，從屋脊到門面逐層看，再沿著入口進殿參拜。',
    feature: '在廟埕可以同時看見正殿與周圍街屋，感受廟宇與漁村聚落的關係。',
    route: ['從猿樹村街道走到廟埕', '在廟前看屋脊與正殿門面', '沿開放動線參拜，離開後回東石街區用餐'],
    access: '從漁人碼頭開車請以先天宮門牌導航。祭典期間把進出時間留寬，依現場指引停車。',
    etiquette: '進殿前收起腳架，拍到正在參拜的人之前先徵詢同意。',
    viewpoint: '站在廟埕外緣拍正殿全景，保留入口前方的通行空間。',
  },
  {
    slug: 'xianghe-fish-farm', name: '向禾休閒漁場', id: 563, photo: 54025,
    address: '嘉義縣東石鄉鰲鼓村12鄰四股67-6號', hours: '09:00–17:00', phone: '05-3600959',
    contact: '向禾休閒漁場', admission: '不同體驗分開安排，預約時向漁場確認方案與費用。',
    intro: '把向禾排成一段完整的魚塭體驗。划膠筏、摸文蛤和撈海菜各有不同的玩法，帶孩子時可先選一項最想玩的活動。',
    feature: '漁場由養殖文蛤的魚塭發展而來。水上的膠筏體驗與池邊的海藻觀察，能從不同角度認識東石養殖漁業。',
    route: ['抵達漁場後向工作人員報到', '依預約內容進行膠筏或魚塭體驗', '整理衣鞋後再走訪同在四股的生態展示館'],
    access: '由東石往鰲鼓村四股方向開車，導航使用四股67-6號。',
    etiquette: '依工作人員指引上下膠筏，帶一套替換衣物及可裝濕衣物的袋子。',
    viewpoint: '從工作人員指定的岸邊拍魚塭與膠筏，讓水面留在畫面前景。',
  },
  {
    slug: 'aogu-wetland-exhibition-center', name: '鰲鼓濕地生態展示館', id: 140, photo: 42205,
    address: '嘉義縣東石鄉鰲鼓村12鄰四股54號', hours: '週二至週日 09:00–16:30，週一休館', phone: '05-3601801',
    contact: '鰲鼓濕地生態展示館服務窗口', admission: '免費參觀。',
    intro: '第一次到鰲鼓賞鳥，可以先到四股的展示館。先認水鳥的外形與棲地，再去濕地找同類型的水面與泥灘。',
    feature: '老校舍改成展館後保留了前方草地。一樓是輪展與服務空間，二樓常設展用互動設施介紹濕地與水鳥。',
    route: ['從前方草地走到一樓服務窗口', '上二樓看水鳥與濕地常設展', '沿外廊看蚵殼裝飾，再前往濕地觀察點'],
    access: '從東石往四股開車，導航搜尋展示館或四股54號，戶外賞鳥點需另排行程。',
    etiquette: '室內參觀請降低音量；若接著戶外賞鳥，帶望遠鏡並留在可通行路段。',
    viewpoint: '從草地外側把水鳥裝置與原校舍一起拍入畫面。',
  },
  {
    slug: 'puzi-river-estuary', name: '朴子溪河口濕地', id: 37, photo: 2429,
    pin: '23.45888,120.17657', address: '嘉義縣東石鄉縣道168線東石大橋段', hours: '河岸公共空間全天開放', phone: '05-3620800',
    contact: '官方景點頁諮詢電話', admission: '河堤公共觀景路段可自由通行。',
    intro: '從東石大橋附近的河堤看向出海口，遠處的蚵架和近岸泥灘在不同潮位呈現不同層次。想看露出的泥灘與招潮蟹，出發前先看潮汐。',
    feature: '這段行程看的是整個河口：河心水道、潮間帶、紅樹林和養蚵設施在同一視野內。用望遠鏡沿著水線掃視，比走下泥灘更容易持續觀察。',
    route: ['沿縣道168線抵達東石大橋附近，從岸側公共通道上河堤', '沿堤岸看水道、泥灘與蚵架', '回到公共通道出口，想近看紅樹林可再到橋旁的生態公園'],
    access: '從東石漁人碼頭往縣道168線東石大橋段。把導航點當作河口觀察區的定位，請勿在橋面或橋頭車道停車。',
    etiquette: '留在公共堤岸，遇封閉或積水折返；勿進入泥灘或養殖區。',
    viewpoint: '在河堤的合法停留點朝河口取景，利用水道向海延伸的線條構圖。',
  },
  {
    slug: 'dongshi-mangrove-park', name: '紅樹林生態公園', id: 1650, photo: 42214,
    pin: '23.45974,120.17641', address: '嘉義縣東石鄉朴子溪東石大橋段', hours: '建議白天遊覽，依現場通行公告', phone: null,
    contact: '雲嘉南濱海國家風景區景點資訊', admission: '沿公開的堤岸步道與觀景設施遊覽。',
    intro: '到東石大橋旁的紅樹林生態公園，把步調放慢。先讀堤岸的解說，再到賞鳥臺停一會兒，從樹冠邊緣往潮溝找活動的鳥與蟹。',
    feature: '這裡的看點是近距離辨識紅樹林。沿步道比較海茄苳、欖李、水筆仔與紅海欖的葉形，再從平台看植被如何沿河岸分布。',
    route: ['找橋旁通往公園的堤岸步道', '順著步道讀生態解說，停在賞鳥臺觀察潮溝', '沿原路回到橋旁入口'],
    access: '導航搜尋紅樹林生態公園，抵達東石大橋旁後步行進園。接續河口行程時，可把公園安排為近看植物的一站。',
    etiquette: '把腳踏車放慢或牽行，觀察植物時留在欄杆內。',
    viewpoint: '在步道旁拍涼亭、欄杆與樹冠，把公園的步行環境一起帶入畫面。',
  },
  {
    slug: 'baishuihu', name: '白水湖', id: 39, photo: 36377,
    address: '嘉義縣東石鄉掌潭村白水湖', hours: '白天從陸側公共道路觀景', phone: '05-3450820',
    contact: '官方景點頁諮詢電話', admission: '陸側公共道路無門票。',
    intro: '白水湖適合看沿岸蚵棚和昔日鹽埕聚落。從掌潭村陸側抵達，找乾燥且可合法停留的位置望向海面，傍晚光線斜照時蚵架輪廓尤其清楚。',
    feature: '白水湖原是鹽埕地名。今天在海岸可以同時看到沿海養蚵景觀，以及潮水如何改變壽島一帶的岸線。',
    route: ['導航至掌潭村白水湖陸側', '在乾燥的公共岸段看蚵棚與海面', '天黑前沿陸側原路離開'],
    access: '導航定位掌潭村白水湖，遇前方路面積水便折返。官方地圖標示景區位置，導航線路可能延伸至潮水淹沒路段。',
    etiquette: '不要步行或開車進入積水路段，不走私人魚塭，也不要為了拍照等在會被潮水截斷的地方。',
    viewpoint: '從乾燥岸側用長焦拍攝蚵棚與水面倒影。',
  },
  {
    slug: 'zhounan-salt-field', name: '洲南鹽場', id: 301, photo: 36544,
    address: '嘉義縣布袋鎮新厝仔402號', hours: '08:00–17:00', phone: '05-3478817',
    contact: '布袋嘴文化協會', admission: '入場免費，預約導覽及體驗收費。',
    intro: '洲南鹽場適合排在布袋魚市前。沿遊客動線看鹽田的水路與方格田，能把海水蒸發、鹽分濃縮到收鹽的過程連起來。',
    feature: '鹽場在曬鹽產業轉型後由布袋嘴文化協會重新活化。想了解鹽工如何判斷結晶或使用工具，可預約導覽，把工作區所見和製鹽工序對照。',
    route: ['由新厝仔402號抵達場區入口', '沿開放動線看鹽田與水路，預約旅客依通知報到', '離開後轉往中山路的布袋觀光漁市用餐'],
    access: '自東石南下往布袋新厝仔，使用新厝仔402號導航。參加體驗時依預約通知確認集合點。',
    etiquette: '在開放區拍照，依鹽場人員指示接近鹽池，不自行踏入作業區。',
    viewpoint: '沿開放步道斜拍田埂，讓方格鹽田和水面倒影同時入鏡。',
  },
  {
    slug: 'budai-fish-market', name: '布袋觀光漁市', id: 47, photo: 54039,
    address: '嘉義縣布袋鎮岑海里中山路3號', hours: '平日 10:00–19:00，週六、日 09:00–19:00', phone: '05-3474136',
    contact: '魚市現場聯絡電話', admission: '入場免門票，餐飲及水產依各攤標價。',
    intro: '到布袋港想吃海鮮或買漁產，直接從中山路的魚市入口進場。先逛一圈比較當天水產與熟食，確認料理方式和計價單位後再點餐。',
    feature: '同一座市場能看到鮮魚、貝類與加工漁產。當餐吃的海鮮和準備帶走的冷藏品可分開買，把冷藏採買留到行程最後。',
    route: ['從中山路3號的觀光魚市入口進場', '先逛鮮魚與貝類攤位，再到餐飲區用餐', '離開前買伴手禮，按原入口返回'],
    access: '從洲南鹽場開往布袋鎮中山路3號；導航用觀光漁市的門牌，可避開導往搭船碼頭的路線。',
    etiquette: '濕滑處放慢腳步，站在攤邊詢價，讓出通道給搬貨與其他遊客。',
    viewpoint: '從入口側拍攤位排列與市場招牌；近拍攤販或料理過程前先問一聲。',
  },
  ...coastalAttractions,
].map((place) => {
  const visit = visitDetails[place.id];
  if (!visit) throw new Error(`Missing visit details for ${place.slug}`);
  const imageUrl = (id: number) => `${source}/image/${id}/`;
  const mapQuery = encodeURIComponent(`${place.name} ${place.address}`);
  return {
    ...place,
    visit,
    guide: `${source}/zh-tw/attraction/details/${place.id}`,
    image: imageUrl(place.photo),
    gallery: (supplementaryPhotos[place.id] ?? []).map(imageUrl),
    map: `https://www.google.com/maps/search/?api=1&query=${mapQuery}`,
    coordinateMap: place.pin
      ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.pin)}`
      : null,
  };
});
