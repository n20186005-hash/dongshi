// 建置期（伺服器端）天氣抓取：在 astro build 時預取 Open-Meteo 資料並寫入 HTML，
// 讓 Googlebot 初次抓取即可見到真實的今日天氣、風速與日落時間；
// 瀏覽器載入後再由 /api/weather 刷新為即時資料（見 Base.astro 的客戶端腳本）。
import { normalizeWeather, upstreamUrl } from '../../functions/api/weather.js';

export interface ServerWeatherDay {
  date: string;
  label: string;
  condition: string;
  icon: string;
  maxTemperature: number;
  minTemperature: number;
  precipitationProbability: number;
}

export interface ServerWeather {
  updatedAt: string;
  current: {
    condition: string;
    icon: string;
    temperature: number;
    apparentTemperature: number;
    windSpeed: number;
    windGust: number;
  };
  today: {
    precipitationProbability: number;
    uvIndexMax: number;
    sunset: string;
  };
  forecast: ServerWeatherDay[];
}

export function uvLevel(index: number): string {
  if (index <= 2) return '低量級';
  if (index <= 5) return '中量級';
  if (index <= 7) return '高量級';
  if (index <= 10) return '過量級';
  return '危險級';
}

const pad2 = (value: number) => String(value).padStart(2, '0');

export function formatUpdated(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  const text = new Intl.DateTimeFormat('zh-TW', {
    month: 'numeric',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: 'Asia/Taipei',
  }).format(date);
  return `天氣更新：${text}`;
}

/** 將建置期天氣資料轉為頁面要顯示的文字欄位，與 Base.astro 客戶端邏輯保持一致。 */
export function buildWeatherFields(weather: ServerWeather): {
  summary: string;
  apparentTemperature: string;
  precipitationProbability: string;
  windSpeed: string;
  uvIndex: string;
  sunset: string;
} {
  const c = weather.current;
  const t = weather.today;
  return {
    summary: `${c.icon} ${c.condition}・${Math.round(c.temperature)}°C`,
    apparentTemperature: `${Math.round(c.apparentTemperature)}°C`,
    precipitationProbability: `${Math.round(t.precipitationProbability)}%`,
    windSpeed: `${Math.round(c.windSpeed)} km/h（陣風 ${Math.round(c.windGust)} km/h）`,
    uvIndex: `${t.uvIndexMax.toFixed(1)}（${uvLevel(t.uvIndexMax)}）`,
    sunset: t.sunset.slice(11, 16),
  };
}

/** 建置期抓取並正規化天氣；失敗回傳 null，頁面改顯示「暫時無法取得」而不是未驗證的即時狀態。 */
export async function getServerWeather(): Promise<ServerWeather | null> {
  try {
    const upstream = await fetch(upstreamUrl(), { headers: { Accept: 'application/json' } });
    if (!upstream.ok) return null;
    return normalizeWeather(await upstream.json()) as ServerWeather;
  } catch {
    return null;
  }
}
