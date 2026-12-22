/** 「NEW」を表示する期間（サイトに追加した日からの月数） */
export const NEW_PERIOD_MONTHS = 3;

const JST_OFFSET_MS = 9 * 60 * 60 * 1000;

/** YYYY-MM-DD の年・月（1〜12）・日。形式が違う日付や、実在しない日付（2026-02-30 など）は undefined */
function parseDate(value: string): { year: number; month: number; day: number } | undefined {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return undefined;
  const [year, month, day] = [Number(match[1]), Number(match[2]), Number(match[3])];
  if (month < 1 || month > 12 || day < 1 || day > daysInMonth(year, month)) return undefined;
  return { year, month, day };
}

function daysInMonth(year: number, month: number): number {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

export function isCalendarDate(value: string): boolean {
  return parseDate(value) !== undefined;
}

/**
 * addedAt の日本時間 0:00 から、3 か月後の同じ日の日本時間 0:00 の直前まで true。
 * 3 か月後に同じ日が無いときは、その月の末日を使う（例: 11-30 → 02-28）。
 */
export function isNew(addedAt: string, now: number): boolean {
  const date = parseDate(addedAt);
  if (!date) return false;
  const { year, month, day } = date;
  const start = Date.UTC(year, month - 1, day) - JST_OFFSET_MS;
  const endDay = Math.min(day, daysInMonth(year, month + NEW_PERIOD_MONTHS));
  const end = Date.UTC(year, month - 1 + NEW_PERIOD_MONTHS, endDay) - JST_OFFSET_MS;
  return start <= now && now < end;
}
