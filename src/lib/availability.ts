import { addDays, format, startOfDay } from "date-fns";

export type DateStatus = "open" | "limited" | "booked" | "closed";

const BOOK_AHEAD_DAYS = 2;
const BOOK_WINDOW_DAYS = 120;

function hash(value: string): number {
  let h = 2166136261;
  for (let i = 0; i < value.length; i++) {
    h ^= value.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function toDateKey(date: Date): string {
  return format(date, "yyyy-MM-dd");
}

export function parseDateKey(key: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(key);
  if (!match) return null;
  const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  if (Number.isNaN(date.getTime())) return null;
  return startOfDay(date);
}

export function bookingWindow(from = new Date()) {
  const today = startOfDay(from);
  return {
    today,
    minDate: addDays(today, BOOK_AHEAD_DAYS),
    maxDate: addDays(today, BOOK_WINDOW_DAYS),
  };
}

export function getDateStatus(date: Date, takenKeys: ReadonlySet<string> = new Set()): DateStatus {
  const day = startOfDay(date);
  const { minDate, maxDate } = bookingWindow();
  if (day < minDate || day > maxDate) return "closed";
  if (day.getDay() === 1) return "closed";
  const key = toDateKey(day);
  if (takenKeys.has(key)) return "booked";
  const n = hash(key);
  if (n % 13 === 0) return "booked";
  if (n % 4 === 0) return "limited";
  return "open";
}

export function isSelectableDate(date: Date, takenKeys?: ReadonlySet<string>): boolean {
  const status = getDateStatus(date, takenKeys);
  return status === "open" || status === "limited";
}
