import dayjs, { Dayjs } from 'dayjs';

// 对照 development.md 2.1 和 PRD.md 3.2 的规则

function applyTime(base: Dayjs, text: string): Dayjs {
  const timeMatch = text.match(/(\d{1,2})[:：](\d{1,2})/);
  if (timeMatch) {
    const hour = parseInt(timeMatch[1], 10);
    const minute = parseInt(timeMatch[2], 10);
    return base.hour(hour).minute(minute).second(0);
  }
  // 无具体时间时，默认 23:59
  return base.hour(23).minute(59).second(0);
}

export function timeParser(text: string): Date | null {
  const trimmed = text.trim();
  if (!trimmed) return null;

  const lower = trimmed.toLowerCase();
  const now = dayjs();

  // 今天 / 明天
  if (trimmed.includes('今天') || trimmed.includes('今日')) {
    const base = now;
    return applyTime(base, trimmed).toDate();
  }
  if (trimmed.includes('明天')) {
    const base = now.add(1, 'day');
    return applyTime(base, trimmed).toDate();
  }

  // x月x日
  const dateMatch = trimmed.match(/(\d{1,2})月(\d{1,2})日/);
  let baseDate: Dayjs | null = null;
  if (dateMatch) {
    const month = parseInt(dateMatch[1], 10);
    const day = parseInt(dateMatch[2], 10);
    baseDate = dayjs().year(2026).month(month - 1).date(day);
  }

  if (baseDate) {
    return applyTime(baseDate, trimmed).toDate();
  }

  // 只有时间点（默认今天）
  const timeOnlyMatch = trimmed.match(/(\d{1,2})[:：](\d{1,2})/);
  if (timeOnlyMatch) {
    const base = now;
    return applyTime(base, trimmed).toDate();
  }

  return null;
}

