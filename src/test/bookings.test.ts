import { beforeEach, describe, expect, it, vi } from "vitest";
import { useBookings, type BookingDraft } from "@/lib/bookings";

const draft: BookingDraft = {
  date: "2026-03-14",
  timeWindow: "afternoon",
  eventType: "birthday",
  area: "bavaro",
  venue: "Villa Palma",
  faces: 12,
  packageId: "fiesta",
  balloons: true,
  guestName: "Ana",
  whatsapp: "+1 809 555 0100",
  notes: "",
};

beforeEach(() => {
  useBookings.setState({ requests: [] });
  localStorage.clear();
  vi.restoreAllMocks();
});

describe("useBookings", () => {
  it("creates a requested booking with an id and timestamp at the top of the list", () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date("2026-01-15T16:00:00.000Z"));
    const request = useBookings.getState().addRequest(draft);

    expect(request.id).toMatch(/^PCR-[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{4}$/);
    expect(request.createdAt).toBe("2026-01-15T16:00:00.000Z");
    expect(request.status).toBe("requested");
    expect(useBookings.getState().requests).toEqual([request]);
    vi.useRealTimers();
  });

  it("prepends new requests so the latest request appears first", () => {
    const first = useBookings.getState().addRequest(draft);
    const second = useBookings.getState().addRequest({ ...draft, guestName: "Luis" });
    expect(useBookings.getState().requests.map((item) => item.id)).toEqual([second.id, first.id]);
  });

  it("persists requests in localStorage", () => {
    const request = useBookings.getState().addRequest(draft);
    const stored = JSON.parse(localStorage.getItem("pintacaritas-requests") ?? "{}");
    expect(stored.state.requests[0]).toEqual(request);
  });

  it("cancels only the matching request", () => {
    const first = useBookings.getState().addRequest(draft);
    const second = useBookings.getState().addRequest({ ...draft, guestName: "Luis" });
    useBookings.getState().cancelRequest(first.id);
    expect(useBookings.getState().requests).toEqual([second]);
    useBookings.getState().cancelRequest("PCR-NONE");
    expect(useBookings.getState().requests).toEqual([second]);
  });
});
