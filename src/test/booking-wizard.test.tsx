import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { BookingWizard, RequestList } from "@/components/booking-wizard";
import { bookingWindow, getDateStatus, toDateKey } from "@/lib/availability";
import { useBookings, type BookingRequest } from "@/lib/bookings";
import { useI18n } from "@/lib/i18n";

function nextOpenDateKey(): string {
  const { minDate, maxDate } = bookingWindow();
  const cursor = new Date(minDate);
  while (cursor <= maxDate) {
    if (getDateStatus(cursor) === "open") return toDateKey(cursor);
    cursor.setDate(cursor.getDate() + 1);
  }
  throw new Error("No open date found");
}

const storedRequest: BookingRequest = {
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
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date(2026, 0, 15, 12, 0, 0));
  localStorage.clear();
  useBookings.setState({ requests: [] });
  useI18n.setState({ locale: "en" });
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
});

function renderWizard(props: { initialDate?: string; initialPackage?: string } = {}) {
  return render(
    <MemoryRouter>
      <BookingWizard {...props} />
    </MemoryRouter>,
  );
}

describe("BookingWizard", () => {
  it("disables sending until a date is selected", () => {
    renderWizard();
    expect(screen.getByRole("button", { name: "Email request to the studio" })).toBeDisabled();
    expect(screen.getByText("Two days’ notice, up to four months out.")).toBeInTheDocument();
  });

  it("applies package defaults from the initial package", () => {
    renderWizard({ initialPackage: "mini" });
    expect(screen.getByRole("checkbox", { name: /Balloon figures/ })).not.toBeChecked();
  });

  it("validates venue, parent name, phone, and kids before submitting", () => {
    renderWizard({ initialDate: nextOpenDateKey() });
    const send = screen.getByRole("button", { name: "Email request to the studio" });
    expect(send).toBeEnabled();

    fireEvent.click(send);
    expect(screen.getByText("Tell us the hotel, villa, or kids club.")).toBeInTheDocument();

    const venue = screen.getByLabelText("Hotel, villa, or kids club");
    fireEvent.change(venue, { target: { value: "Villa Palma" } });
    fireEvent.click(send);
    expect(
      screen.getByText("We need a parent first name so we can write back."),
    ).toBeInTheDocument();

    const parent = screen.getByLabelText("Parent first name");
    fireEvent.change(parent, { target: { value: "Ana" } });
    fireEvent.change(screen.getByLabelText("WhatsApp"), { target: { value: "abc" } });
    fireEvent.click(send);
    expect(screen.getByText("Enter a WhatsApp number we can reach.")).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("WhatsApp"), { target: { value: "+1 809 555 0100" } });
    fireEvent.change(screen.getByLabelText("How many kids"), { target: { value: "0" } });
    fireEvent.submit(screen.getByLabelText("How many kids").closest("form")!);
    expect(screen.getByText("How many kids should be between 1 and 80.")).toBeInTheDocument();
    expect(useBookings.getState().requests).toHaveLength(0);
  });

  it("saves the request, writes the mailto summary, and shows the confirmation", () => {
    let clickedHref = "";
    vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(function (
      this: HTMLAnchorElement,
    ) {
      clickedHref = this.href;
    });

    renderWizard({ initialDate: nextOpenDateKey(), initialPackage: "mini" });
    const dateKey = nextOpenDateKey();

    fireEvent.click(screen.getByRole("button", { name: /^Sunset/ }));
    fireEvent.click(screen.getByRole("button", { name: /^Villa/ }));
    expect(screen.getByRole("checkbox", { name: /Balloon figures/ })).toBeChecked();
    fireEvent.click(screen.getByRole("checkbox", { name: /Balloon figures/ }));
    fireEvent.change(screen.getByLabelText("Event"), { target: { value: "villa" } });
    fireEvent.change(screen.getByLabelText("Area"), { target: { value: "cap-cana" } });
    fireEvent.change(screen.getByLabelText("Hotel, villa, or kids club"), {
      target: { value: "  Villa Palma  " },
    });
    fireEvent.change(screen.getByLabelText("How many kids"), { target: { value: "14" } });
    fireEvent.change(screen.getByLabelText("Parent first name"), { target: { value: "  Ana  " } });
    fireEvent.change(screen.getByLabelText("WhatsApp"), {
      target: { value: " +1 809 555 0100 " },
    });
    fireEvent.change(screen.getByLabelText("Looks and balloon figures (optional)"), {
      target: { value: "  Unicorn and dogs  " },
    });

    fireEvent.click(screen.getByRole("button", { name: "Email request to the studio" }));

    expect(screen.getByText("We have the date.")).toBeInTheDocument();
    const requests = useBookings.getState().requests;
    expect(requests).toHaveLength(1);
    expect(requests[0]).toMatchObject({
      date: dateKey,
      timeWindow: "sunset",
      eventType: "villa",
      area: "cap-cana",
      venue: "Villa Palma",
      faces: 14,
      packageId: "villa",
      balloons: false,
      guestName: "Ana",
      whatsapp: "+1 809 555 0100",
      notes: "Unicorn and dogs",
      status: "requested",
    });
    expect(clickedHref).toContain("mailto:gabzlora@gmail.com?subject=");
    const decoded = decodeURIComponent(clickedHref);
    expect(decoded).toContain("Villa Palma");
    expect(decoded).toContain("Area: Cap Cana");
    expect(decoded).toContain("Time: Sunset (16:30 – 19:00)");
    expect(decoded).toContain("Balloon figures: No");
    expect(decoded).toContain("Unicorn and dogs");
    expect(screen.getByRole("link", { name: /Email gabzlora@gmail.com/ })).toHaveAttribute(
      "href",
      expect.stringContaining("mailto:gabzlora@gmail.com"),
    );

    fireEvent.click(screen.getByRole("button", { name: "Request another date" }));
    expect(screen.getByRole("button", { name: "Email request to the studio" })).toBeDisabled();
  });
});

describe("RequestList", () => {
  it("shows the empty state and a link to request a date", async () => {
    render(
      <MemoryRouter>
        <RequestList />
      </MemoryRouter>,
    );
    expect(await screen.findByText("No dates on hold yet")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Request a date" })).toHaveAttribute("href", "/book");
  });

  it("lists saved requests, links the mailto summary, and withdraws a request", async () => {
    useBookings.setState({ requests: [storedRequest] });
    const { container } = render(
      <MemoryRouter>
        <RequestList />
      </MemoryRouter>,
    );

    expect(await screen.findByText("PCR-AB12 · Requested")).toBeInTheDocument();
    expect(screen.getByText("Saturday, 14 March 2026")).toBeInTheDocument();
    expect(screen.getByText("Villa Palma, Cap Cana")).toBeInTheDocument();
    expect(screen.getByText("Ana · +1 809 555 0100")).toBeInTheDocument();
    expect(screen.getByText("A unicorn and balloon dogs")).toBeInTheDocument();
    const emailLink = container.querySelector('a[href^="mailto:"]');
    expect(emailLink).not.toBeNull();
    expect(decodeURIComponent(emailLink?.getAttribute("href") ?? "")).toContain("Fiesta");

    fireEvent.click(screen.getByRole("button", { name: "Withdraw request" }));
    expect(screen.getByText("No dates on hold yet")).toBeInTheDocument();
    expect(useBookings.getState().requests).toHaveLength(0);
  });
});
