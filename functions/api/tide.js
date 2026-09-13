const TIDE_API = 'https://marine-api.open-meteo.com/v1/marine';
const TIDE_LATITUDE = '23.448865';
const TIDE_LONGITUDE = '120.13533';
const TIDE_DAYS = 3;

const localFormatter = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Taipei',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

function toLocalIso(date) {
  const parts = Object.fromEntries(
    localFormatter.formatToParts(date).map((part) => [part.type, part.value]),
  );
  return `${parts.year}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}`;
}

function requiredNumber(value, field) {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    throw new Error(`Invalid tide field: ${field}`);
  }
  return value;
}

function requiredLocalTime(value, field) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(value)) {
    throw new Error(`Invalid tide field: ${field}`);
  }
  return value;
}

function round2(value) {
  return Math.round(value * 100) / 100;
}

function dayLabel(dateKey, todayKey) {
  if (dateKey === todayKey) return '今天';
  const diff = Math.round(
    (new Date(`${dateKey}T00:00:00+08:00`).getTime() -
      new Date(`${todayKey}T00:00:00+08:00`).getTime()) /
      86400000,
  );
  if (diff === 1) return '明天';
  if (diff === 2) return '後天';
  return new Intl.DateTimeFormat('zh-TW', {
    timeZone: 'Asia/Taipei',
    weekday: 'short',
  }).format(new Date(`${dateKey}T00:00:00+08:00`));
}

/**
 * 由每小時潮位序列找出滿潮／乾潮轉折點，並以拋物線頂點細化到分鐘。
 * 每小時取樣對半日潮而言足夠，細化後時間誤差通常在數分鐘內。
 */
function findExtremes(series) {
  const events = [];

  for (let index = 1; index < series.length - 1; index += 1) {
    const before = series[index - 1].height;
    const middle = series[index].height;
    const after = series[index + 1].height;

    const incoming = middle - before;
    const outgoing = after - middle;

    let type = null;
    if (incoming > 0 && outgoing <= 0) type = 'high';
    else if (incoming < 0 && outgoing >= 0) type = 'low';
    if (!type) continue;

    const denominator = before - 2 * middle + after;
    const shift = denominator === 0 ? 0 : (0.5 * (before - after)) / denominator;
    const height = middle - 0.25 * (before - after) * shift;
    const base = new Date(`${series[index].time}:00+08:00`).getTime();

    events.push({
      type,
      time: toLocalIso(new Date(base + shift * 3600000)),
      height,
    });
  }

  return events;
}

function normalizeTide(raw) {
  const times = raw?.hourly?.time;
  const heights = raw?.hourly?.sea_level_height_msl;

  if (!Array.isArray(times) || !Array.isArray(heights) || times.length !== heights.length) {
    throw new Error('Incomplete tide response');
  }

  const series = times.map((time, index) => ({
    time: requiredLocalTime(time, `hourly.time.${index}`),
    height: round2(requiredNumber(heights[index], `hourly.sea_level_height_msl.${index}`)),
  }));

  if (series.length < 48) throw new Error('Tide series too short');

  // 資料起點為當地當日 00:00，因此第一筆日期即為「今天」。
  const todayKey = series[0].time.slice(0, 10);

  const events = findExtremes(series).map((event) => {
    const date = event.time.slice(0, 10);
    return {
      type: event.type,
      typeLabel: event.type === 'high' ? '滿潮' : '乾潮',
      time: event.time,
      date,
      dayLabel: dayLabel(date, todayKey),
      clock: event.time.slice(11),
      height: round2(event.height),
    };
  });

  const days = [];
  for (const point of series) {
    const date = point.time.slice(0, 10);
    let day = days.find((item) => item.date === date);
    if (!day) {
      day = {
        date,
        label: dayLabel(date, todayKey),
        minHeight: point.height,
        maxHeight: point.height,
        events: [],
      };
      days.push(day);
    }
    day.minHeight = Math.min(day.minHeight, point.height);
    day.maxHeight = Math.max(day.maxHeight, point.height);
  }

  for (const day of days) {
    day.minHeight = round2(day.minHeight);
    day.maxHeight = round2(day.maxHeight);
    day.range = round2(day.maxHeight - day.minHeight);
    day.events = events.filter((event) => event.date === day.date);
  }

  const modelTime = raw?.current?.time;
  const updatedAt =
    typeof modelTime === 'string' && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(modelTime)
      ? modelTime
      : toLocalIso(new Date());

  return {
    location: '東石漁人碼頭',
    // 潮位基準為全球平均海平面，並非臺灣的潮位基準面，因此只用於呈現相對漲退趨勢。
    datum: 'msl',
    unit: 'm',
    updatedAt,
    today: todayKey,
    series,
    events,
    days,
  };
}

function upstreamUrl() {
  const url = new URL(TIDE_API);
  url.searchParams.set('latitude', TIDE_LATITUDE);
  url.searchParams.set('longitude', TIDE_LONGITUDE);
  url.searchParams.set('hourly', 'sea_level_height_msl');
  url.searchParams.set('current', 'sea_level_height_msl');
  url.searchParams.set('timezone', 'Asia/Taipei');
  url.searchParams.set('forecast_days', String(TIDE_DAYS));
  return url;
}

export async function onRequestGet(context) {
  const cache = caches.default;
  const cacheKey = new Request(context.request.url, { method: 'GET' });
  const cached = await cache.match(cacheKey);
  if (cached) return cached;

  try {
    const upstream = await fetch(upstreamUrl(), {
      headers: { Accept: 'application/json' },
    });
    if (!upstream.ok) throw new Error(`Tide API returned ${upstream.status}`);

    const tide = normalizeTide(await upstream.json());
    const response = Response.json(tide, {
      headers: {
        'Cache-Control': 'public, max-age=1800',
      },
    });

    context.waitUntil(cache.put(cacheKey, response.clone()));
    return response;
  } catch (error) {
    console.error(
      JSON.stringify({
        message: 'tide request failed',
        error: error instanceof Error ? error.message : String(error),
        path: new URL(context.request.url).pathname,
      }),
    );
    return Response.json(
      { error: 'tide_unavailable' },
      {
        status: 502,
        headers: { 'Cache-Control': 'no-store' },
      },
    );
  }
}

export { normalizeTide, upstreamUrl };
