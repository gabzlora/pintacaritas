import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  bookingWindow,
  getDateStatus,
  isSelectableDate,
  parseDateKey,
  toDateKey,
} from "@/lib/availability";

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date(2026, 0, 15, 12, 0, 0));
});

afterEach(() => {
  vi.useRealTimers();
});

function dateWithStatus(status: string, taken = new Set<string>()) {
  const { minDate, maxDate } = bookingWindow();
  const cursor = new Date(minDate);
  while (cursor <= maxDate) {
    if (getDateStatus(cursor, taken) === status) return new Date(cursor);
    cursor.setDate(cursor.getDate() + 1);
  }
  throw new Error(`No date found with status ${status}`);
}

describe("date keys", () => {
  it("formats a Date as a local yyyy-MM-dd key", () => {
    expect(toDateKey(new Date(2026, 2, 7, 23, 30))).toBe("2026-03-07");
  });

  it("parses valid keys at local midnight and rejects malformed keys", () => {
    const parsed = parseDateKey("2026-03-07");
    expect(parsed).not.toBeNull();
    expect(parsed?.getFullYear()).toBe(2026);
    expect(parsed?.getMonth()).toBe(2);
    expect(parsed?.getDate()).toBe(7);
    expect(parsed?.getHours()).toBe(0);
    expect(parseDateKey("2026-3-7")).toBeNull();
    expect(parseDateKey("March 7")).toBeNull();
    expect(parseDateKey("")).toBeNull();
  });
});

describe("bookingWindow", () => {
  it("opens two days ahead and extends 120 days out", () => {
    const { today, minDate, maxDate } = bookingWindow();
    expect(toDateKey(today)).toBe("2026-01-15");
    expect(toDateKey(minDate)).toBe("2026-01-17");
    expect(toDateKey(maxDate)).toBe("2026-05-15");
  });
});

describe("getDateStatus", () => {
  it("closes dates before the booking window and after its end", () => {
    expect(getDateStatus(new Date(2026, 0, 16))).toBe("closed");
    expect(getDateStatus(new Date(2026, 4, 16))).toBe("closed");
  });

  it("is open to bookings on the window boundaries when not a Monday", () => {
    expect(getDateStatus(new Date(2026, 0, 17))).not.toBe("closed");
    expect(getDateStatus(new Date(2026, 4, 15))).not.toBe("closed");
  });

  it("closes every Monday inside the window", () => {
    expect(getDateStatus(new Date(2026, 0, 19))).toBe("closed");
    expect(getDateStatus(new Date(2026, 1, 2))).toBe("closed");
  });

  it("marks a date as booked when its key is taken", () => {
    const openDate = dateWithStatus("open");
    const taken = new Set([toDateKey(openDate)]);
    expect(getDateStatus(openDate, taken)).toBe("booked");
    expect(isSelectableDate(openDate, taken)).toBe(false);
  });

  it("assigns only open, limited, or booked statuses inside the window on non-Mondays", () => {
    const { minDate, maxDate } = bookingWindow();
    const cursor = new Date(minDate);
    while (cursor <= maxDate) {
      if (cursor.getDay() !== 1) {
        expect(["open", "limited", "booked"]).toContain(getDateStatus(cursor));
      }
      cursor.setDate(cursor.getDate() + 1);
    }
    expect(dateWithStatus("limited")).toBeInstanceOf(Date);
    expect(dateWithStatus("booked")).toBeInstanceOf(Date);
  });

  it("allows selecting only open and limited dates", () => {
    const openDate = dateWithStatus("open");
    const limitedDate = dateWithStatus("limited");
    const bookedDate = dateWithStatus("booked");
    expect(isSelectableDate(openDate)).toBe(true);
    expect(isSelectableDate(limitedDate)).toBe(true);
    expect(isSelectableDate(bookedDate)).toBe(false);
    expect(isSelectableDate(new Date(2026, 0, 19))).toBe(false);
  });
});
