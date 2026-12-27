import { beforeEach, describe, expect, it } from "vitest";
import {
  areaTravel,
  dateLocaleOf,
  eventName,
  pkgDuration,
  pkgName,
  t,
  timeName,
  useI18n,
} from "@/lib/i18n";

beforeEach(() => {
  useI18n.setState({ locale: "es" });
});

describe("t", () => {
  it("returns messages for both locales", () => {
    expect(t("en", "wizard.doneTitle")).toBe("We have the date.");
    expect(t("es", "wizard.doneTitle")).toBe("Tenemos la fecha.");
  });

  it("replaces every occurrence of a variable", () => {
    const text = t("en", "wizard.doneBody", {
      name: "Ana",
      email: "studio@example.com",
      date: "Saturday",
      time: "Afternoon",
    });
    expect(text).toContain("Ana");
    expect(text).toContain("studio@example.com");
    expect(text).toContain("Saturday");
    expect(text).toContain("Afternoon");
    expect(text).not.toContain("{");
  });

  it("falls back to the key for an unknown message", () => {
    expect(t("en", "missing.key" as Parameters<typeof t>[1])).toBe("missing.key");
  });
});

describe("message helpers", () => {
  it("translates package, event, time, and area names", () => {
    expect(pkgName("en", "fiesta")).toBe("Fiesta");
    expect(pkgName("es", "kidsclub")).toBe("Club infantil");
    expect(pkgDuration("en", "villa")).toBe("3 hours");
    expect(pkgDuration("es", "mini")).toBe("1 hora");
    expect(eventName("en", "birthday")).toBe("Kids birthday");
    expect(eventName("es", "birthday")).toBe("Cumpleaños infantil");
    expect(timeName("en", "sunset")).toBe("Sunset");
    expect(timeName("es", "sunset")).toBe("Atardecer");
    expect(areaTravel("en", "bavaro")).toBe("Home stretch");
    expect(areaTravel("es", "cap-cana")).toContain("25");
  });

  it("maps locales to date-fns locales", () => {
    expect(dateLocaleOf("en").code).toBe("en-US");
    expect(dateLocaleOf("es").code).toBe("es");
  });
});

describe("useI18n store", () => {
  it("updates the active locale and persists it", () => {
    useI18n.getState().setLocale("en");
    expect(useI18n.getState().locale).toBe("en");
    expect(localStorage.getItem("pintacaritas-locale")).toContain('"en"');
  });
});
