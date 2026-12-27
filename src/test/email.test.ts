import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { bookingEmailBody, bookingMailto, openStudioMailto } from "@/lib/email";
import { STUDIO_EMAIL } from "@/lib/catalog";
import type { BookingRequest } from "@/lib/bookings";
import { useI18n } from "@/lib/i18n";

const request: BookingRequest = {
  id: "PCR-AB12",
  createdAt: "2026-01-15T16:00:00.000Z",
  date: "2026-03-14",
  timeWindow: "afternoon",
  eventType: "birthday",
  area: "cap-cana",
  venue: "Villa Palma",
  faces: 14,
  packageId: "fiesta",
  balloons: true,
  guestName: "Ana",
  whatsapp: "+1 809 555 0100",
  notes: "A unicorn and balloon dogs",
  status: "requested",
};

beforeEach(() => {
  vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => {});
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("bookingEmailBody", () => {
  it("renders the English request summary with every field", () => {
    const body = bookingEmailBody(request, "en");
    expect(body).toContain("New Pintacaritas request PCR-AB12");
    expect(body).toContain("Date: Saturday, 14 March 2026");
    expect(body).toContain("Time: Afternoon (13:00 – 16:00)");
    expect(body).toContain("Package: Fiesta");
    expect(body).toContain("Balloon figures: Yes");
    expect(body).toContain("Event: Kids birthday");
    expect(body).toContain("Area: Cap Cana");
    expect(body).toContain("Venue: Villa Palma");
    expect(body).toContain("Kids / faces: 14");
    expect(body).toContain("Parent name: Ana");
    expect(body).toContain("WhatsApp: +1 809 555 0100");
    expect(body).toContain("Notes: A unicorn and balloon dogs");
    expect(body).toContain("Sent from pintacaritas.do");
  });

  it("renders the Spanish request summary and omits empty notes", () => {
    const body = bookingEmailBody(
      { ...request, notes: "", balloons: false, area: "bavaro", eventType: "villa" },
      "es",
    );
    expect(body).toContain("Nueva solicitud Pintacaritas PCR-AB12");
    expect(body).toContain("Hora: Tarde (13:00 – 16:00)");
    expect(body).toContain("Figuras de globos: No");
    expect(body).toContain("Evento: Fiesta en villa");
    expect(body).toContain("Zona: Bávaro");
    expect(body).toContain("marzo");
    expect(body).not.toContain("Notas:");
    expect(body).not.toContain("Notes:");
  });

  it("falls back to the raw date and area id for unknown values", () => {
    const body = bookingEmailBody(
      { ...request, date: "not-a-date", area: "unknown" as BookingRequest["area"] },
      "en",
    );
    expect(body).toContain("Date: not-a-date");
    expect(body).toContain("Area: unknown");
  });
});

describe("bookingMailto", () => {
  it("addresses the studio and encodes subject and body", () => {
    const href = bookingMailto(request, "en");
    const url = new URL(href);
    expect(url.protocol).toBe("mailto:");
    expect(url.pathname).toBe(STUDIO_EMAIL);
    expect(url.searchParams.get("subject")).toBe("Pintacaritas PCR-AB12 — 2026-03-14");
    expect(url.searchParams.get("body")).toBe(bookingEmailBody(request, "en"));
  });

  it("uses the stored locale when no locale argument is passed", () => {
    useI18n.setState({ locale: "es" });
    const url = new URL(bookingMailto(request));
    expect(url.searchParams.get("body")).toContain("Nueva solicitud Pintacaritas");
  });
});

describe("openStudioMailto", () => {
  it("clicks and removes a temporary mailto anchor", () => {
    let clickedHref = "";
    const click = vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(function (
      this: HTMLAnchorElement,
    ) {
      clickedHref = this.href;
    });

    openStudioMailto(request);

    expect(click).toHaveBeenCalledTimes(1);
    expect(clickedHref).toBe(bookingMailto(request));
    expect(document.querySelector('a[href^="mailto:"]')).toBeNull();
  });
});
