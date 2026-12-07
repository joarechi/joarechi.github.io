// 재직 기간 자동 계산. period 형식: "YYYY.MM ~ YYYY.MM" 또는 "YYYY.MM ~ 현재"(영문 "Present").
// 시작·종료 월을 모두 포함해 센다(2022.04 ~ 2025.01 = 2년 10개월).
// "현재"는 빌드 시각(한국 시간) 기준 — 정적 사이트라 빌드할 때 숫자가 갱신된다.

export type Lang = "ko" | "en";

const ONGOING = /현재|present/i;

export function nowKst(): Date {
  return new Date(Date.now() + 9 * 60 * 60 * 1000);
}

function toIndex(year: number, month: number) {
  return year * 12 + (month - 1);
}

export function parsePeriod(period: string, now: Date = nowKst()) {
  const [startRaw, endRaw = ""] = period.split("~").map((s) => s.trim());
  const start = startRaw.match(/(\d{4})\.(\d{1,2})/);
  if (!start) return null;
  const startIdx = toIndex(Number(start[1]), Number(start[2]));
  const ongoing = ONGOING.test(endRaw);
  let endIdx: number;
  if (ongoing) {
    endIdx = toIndex(now.getUTCFullYear(), now.getUTCMonth() + 1);
  } else {
    const end = endRaw.match(/(\d{4})\.(\d{1,2})/);
    if (!end) return null;
    endIdx = toIndex(Number(end[1]), Number(end[2]));
  }
  return { startIdx, endIdx, ongoing };
}

export function monthsOf(period: string, now?: Date) {
  const p = parsePeriod(period, now);
  return p ? p.endIdx - p.startIdx + 1 : 0;
}

// 회사 기간이 같은 달에 겹치면(이직한 달) 한 번만 센다.
export function totalMonths(periods: string[], now?: Date) {
  const months = new Set<number>();
  for (const period of periods) {
    const p = parsePeriod(period, now);
    if (!p) continue;
    for (let i = p.startIdx; i <= p.endIdx; i += 1) months.add(i);
  }
  return months.size;
}

export function formatMonths(total: number, lang: Lang = "ko") {
  const years = Math.floor(total / 12);
  const months = total % 12;
  if (lang === "en") {
    const parts = [];
    if (years) parts.push(`${years} yr${years > 1 ? "s" : ""}`);
    if (months || !years) parts.push(`${months} mo`);
    return parts.join(" ");
  }
  const parts = [];
  if (years) parts.push(`${years}년`);
  if (months || !years) parts.push(`${months}개월`);
  return parts.join(" ");
}

export function isOngoing(period: string) {
  return ONGOING.test(period.split("~")[1] ?? "");
}

export function buildDate() {
  const d = nowKst();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getUTCFullYear()}.${pad(d.getUTCMonth() + 1)}.${pad(d.getUTCDate())}`;
}
