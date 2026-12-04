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
].map((place) => ({
  ...place,
  guide: `${source}/zh-tw/attraction/details/${place.id}`,
  image: `${source}/image/${place.photo}/`,
  map: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.name + ' ' + place.address)}`,
}));
