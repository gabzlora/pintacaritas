import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Link } from "@/lib/link";
import { DayPicker } from "react-day-picker";
import { format } from "date-fns";
import { Check, ChevronRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  AREAS,
  EVENT_TYPES,
  PACKAGES,
  STUDIO_EMAIL,
  TIME_WINDOWS,
  type AreaId,
  type EventType,
  type PackageId,
  type TimeWindow,
} from "@/lib/catalog";
import {
  bookingWindow,
  getDateStatus,
  isSelectableDate,
  parseDateKey,
  toDateKey,
} from "@/lib/availability";
import { useBookings, type BookingRequest } from "@/lib/bookings";
import { bookingMailto, openStudioMailto } from "@/lib/email";
import { eventName, pkgDuration, pkgName, timeName, useT } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type Props = {
  initialDate?: string;
  initialPackage?: string;
};

const WHATSAPP_RE = /^\+?[0-9\s()-]{8,20}$/;

export function BookingWizard({ initialDate, initialPackage }: Props) {
  const { t, locale, dateLocale } = useT();
  const addRequest = useBookings((s) => s.addRequest);
  const existing = useBookings((s) => s.requests);
  const takenKeys = useMemo(() => new Set(existing.map((request) => request.date)), [existing]);

  const { minDate, maxDate } = useMemo(() => bookingWindow(), []);
  const [date, setDate] = useState<Date | undefined>(() => {
    if (!initialDate) return undefined;
    const parsed = parseDateKey(initialDate);
    if (!parsed || !isSelectableDate(parsed, takenKeys)) return undefined;
    return parsed;
  });
  const [timeWindow, setTimeWindow] = useState<TimeWindow>("afternoon");
  const [packageId, setPackageId] = useState<PackageId>(() => {
    const match = PACKAGES.find((item) => item.id === initialPackage);
    return match ? match.id : "fiesta";
  });
  const [balloons, setBalloons] = useState(() => {
    const match = PACKAGES.find((item) => item.id === initialPackage);
    return match ? match.balloons : true;
  });
  const [eventType, setEventType] = useState<EventType>("birthday");
  const [area, setArea] = useState<AreaId>("bavaro");
  const [venue, setVenue] = useState("");
  const [faces, setFaces] = useState(12);
  const [guestName, setGuestName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<BookingRequest | null>(null);
  const [month, setMonth] = useState<Date>(minDate);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!date) return;
    setMonth(date);
  }, [date]);

  const bookedDates = useMemo(() => {
    const dates: Date[] = [];
    const cursor = new Date(minDate);
    while (cursor <= maxDate) {
      if (getDateStatus(cursor, takenKeys) === "booked") {
        dates.push(new Date(cursor));
      }
      cursor.setDate(cursor.getDate() + 1);
    }
    return dates;
  }, [minDate, maxDate, takenKeys]);

  const limitedDates = useMemo(() => {
    const dates: Date[] = [];
    const cursor = new Date(minDate);
    while (cursor <= maxDate) {
      if (getDateStatus(cursor, takenKeys) === "limited") {
        dates.push(new Date(cursor));
      }
      cursor.setDate(cursor.getDate() + 1);
    }
    return dates;
  }, [minDate, maxDate, takenKeys]);

  const selectedStatus = date ? getDateStatus(date, takenKeys) : null;

  function submit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    if (!date) {
      setError(t("wizard.errDate"));
      return;
    }
    if (!isSelectableDate(date, takenKeys)) {
      setError(t("wizard.errClosed"));
      return;
    }
    if (venue.trim().length < 2) {
      setError(t("wizard.errVenue"));
      return;
    }
    if (guestName.trim().length < 2) {
      setError(t("wizard.errName"));
      return;
    }
    if (!WHATSAPP_RE.test(whatsapp.trim())) {
      setError(t("wizard.errPhone"));
      return;
    }
    if (faces < 1 || faces > 80) {
      setError(t("wizard.errFaces"));
      return;
    }

    const request = addRequest({
      date: toDateKey(date),
      timeWindow,
      eventType,
      area,
      venue: venue.trim(),
      faces,
      packageId,
      balloons,
      guestName: guestName.trim(),
      whatsapp: whatsapp.trim(),
      notes: notes.trim(),
    });
    setSubmitted(request);
    openStudioMailto(request);
  }

  if (submitted) {
    const parsed = parseDateKey(submitted.date) ?? new Date();
    return (
      <section className="rounded-2xl bg-card p-6 shadow-border sm:p-10">
        <p className="text-xs font-medium tracking-eyebrow text-primary uppercase">
          {t("wizard.doneKicker", { id: submitted.id })}
        </p>
        <h2 className="mt-3 font-display text-3xl tracking-tight sm:text-4xl">
          {t("wizard.doneTitle")}
        </h2>
        <p className="mt-3 max-w-lg text-muted-foreground">
          {t("wizard.doneBody", {
            name: submitted.guestName,
            email: STUDIO_EMAIL,
            date: format(parsed, "EEEE, d MMMM", { locale: dateLocale }),
            time: timeName(locale, submitted.timeWindow),
          })}
        </p>
        <dl className="mt-8 grid gap-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-muted-foreground">{t("wizard.package")}</dt>
            <dd className="mt-1 font-medium">
              {pkgName(locale, submitted.packageId)}
              {submitted.balloons ? t("wizard.balloonTag") : ""}
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">{t("wizard.where")}</dt>
            <dd className="mt-1 font-medium">
              {submitted.venue}, {AREAS.find((item) => item.id === submitted.area)?.name}
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">{t("wizard.kids")}</dt>
            <dd className="mt-1 font-medium">{submitted.faces}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">WhatsApp</dt>
            <dd className="mt-1 font-medium">{submitted.whatsapp}</dd>
          </div>
        </dl>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild>
            <a href={bookingMailto(submitted, locale)}>
              <Mail />
              {t("wizard.emailBtn", { email: STUDIO_EMAIL })}
            </a>
          </Button>
          <Button asChild variant="secondary">
            <Link to="/requests">{t("wizard.seeRequests")}</Link>
          </Button>
          <Button
            type="button"
            variant="ghost"
            onClick={() => {
              setSubmitted(null);
              setDate(undefined);
              setVenue("");
              setNotes("");
            }}
          >
            {t("wizard.another")}
          </Button>
        </div>
      </section>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
      <section className="rounded-2xl bg-card p-4 shadow-border sm:p-6">
        <div className="mb-4 flex items-end justify-between gap-3">
          <div>
            <p className="text-xs font-medium tracking-eyebrow text-primary uppercase">
              {t("wizard.step1")}
            </p>
            <h2 className="mt-1 font-display text-2xl tracking-tight">{t("wizard.pickDate")}</h2>
          </div>
          <p className="text-xs text-muted-foreground">{t("wizard.closedMondays")}</p>
        </div>
        {mounted ? (
          <DayPicker
            mode="single"
            locale={dateLocale}
            month={month}
            onMonthChange={setMonth}
            selected={date}
            onSelect={(next) => {
              if (next && isSelectableDate(next, takenKeys)) setDate(next);
              if (!next) setDate(undefined);
            }}
            startMonth={minDate}
            endMonth={maxDate}
            disabled={[
              { before: minDate },
              { after: maxDate },
              (day) => !isSelectableDate(day, takenKeys),
            ]}
            modifiers={{ booked: bookedDates, limited: limitedDates }}
            modifiersClassNames={{ booked: "rdp-booked", limited: "rdp-limited" }}
            className="mx-auto"
          />
        ) : (
          <div className="mx-auto h-80 rounded-xl bg-muted" />
        )}
        <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground">
          <li className="flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-primary" /> {t("wizard.open")}
          </li>
          <li className="flex items-center gap-2">
            <span className="h-0.5 w-3 bg-accent" /> {t("wizard.limited")}
          </li>
          <li className="flex items-center gap-2">
            <span className="text-muted-foreground line-through">12</span> {t("wizard.booked")}
          </li>
        </ul>
        {date ? (
          <p className="mt-4 rounded-lg bg-muted px-3 py-2.5 text-sm">
            <span className="font-medium">
              {format(date, "EEEE, d MMMM", { locale: dateLocale })}
            </span>
            <span className="text-muted-foreground">
              {selectedStatus === "limited" ? t("wizard.oneSlot") : t("wizard.openSlot")}
            </span>
          </p>
        ) : (
          <p className="mt-4 text-sm text-muted-foreground">{t("wizard.notice")}</p>
        )}
      </section>

      <section className="rounded-2xl bg-card p-4 shadow-border sm:p-6">
        <p className="text-xs font-medium tracking-eyebrow text-primary uppercase">
          {t("wizard.step2")}
        </p>
        <h2 className="mt-1 font-display text-2xl tracking-tight">{t("wizard.party")}</h2>
        <form onSubmit={submit} className="mt-5 space-y-5">
          <fieldset>
            <legend className="mb-2 text-sm font-medium">{t("wizard.time")}</legend>
            <div className="grid grid-cols-3 gap-2">
              {TIME_WINDOWS.map((window) => (
                <button
                  key={window.id}
                  type="button"
                  onClick={() => setTimeWindow(window.id)}
                  className={cn(
                    "min-h-14 rounded-lg px-2 py-2 text-left text-sm transition-[background-color,box-shadow] duration-150",
                    timeWindow === window.id
                      ? "bg-primary text-primary-foreground shadow-border"
                      : "bg-muted text-foreground hover:bg-muted/80",
                  )}
                >
                  <span className="block font-medium">{timeName(locale, window.id)}</span>
                  <span
                    className={cn(
                      "block text-xs",
                      timeWindow === window.id
                        ? "text-primary-foreground/80"
                        : "text-muted-foreground",
                    )}
                  >
                    {window.hours}
                  </span>
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-2 text-sm font-medium">{t("wizard.package")}</legend>
            <div className="grid gap-2">
              {PACKAGES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setPackageId(item.id);
                    setBalloons(item.balloons);
                  }}
                  className={cn(
                    "flex min-h-14 items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition-[background-color,box-shadow] duration-150",
                    packageId === item.id
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted hover:bg-muted/80",
                  )}
                >
                  <span>
                    <span className="block text-sm font-medium">{pkgName(locale, item.id)}</span>
                    <span
                      className={cn(
                        "block text-xs",
                        packageId === item.id
                          ? "text-primary-foreground/80"
                          : "text-muted-foreground",
                      )}
                    >
                      {t("packages.kids", { count: item.faces })} · {pkgDuration(locale, item.id)}
                      {item.balloons ? ` · ${t("packages.balloons")}` : ""}
                    </span>
                  </span>
                  <span className="text-sm font-medium tabular-nums">
                    {item.price ? `$${item.price}` : t("packages.quote")}
                  </span>
                </button>
              ))}
            </div>
          </fieldset>

          <label className="flex min-h-11 cursor-pointer items-start gap-3 rounded-lg bg-muted px-3 py-3">
            <input
              type="checkbox"
              className="mt-1 size-4 accent-primary"
              checked={balloons}
              onChange={(e) => setBalloons(e.target.checked)}
            />
            <span>
              <span className="block text-sm font-medium">{t("wizard.balloonCheck")}</span>
              <span className="block text-xs text-muted-foreground">{t("wizard.balloonHelp")}</span>
            </span>
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="eventType">{t("wizard.event")}</Label>
              <select
                id="eventType"
                value={eventType}
                onChange={(e) => setEventType(e.target.value as EventType)}
                className="flex h-11 w-full rounded-md border border-border bg-card px-3 text-sm shadow-border focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30"
              >
                {EVENT_TYPES.map((item) => (
                  <option key={item.id} value={item.id}>
                    {eventName(locale, item.id)}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="area">{t("wizard.area")}</Label>
              <select
                id="area"
                value={area}
                onChange={(e) => setArea(e.target.value as AreaId)}
                className="flex h-11 w-full rounded-md border border-border bg-card px-3 text-sm shadow-border focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30"
              >
                {AREAS.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-[1.4fr_0.8fr]">
            <div className="space-y-1.5">
              <Label htmlFor="venue">{t("wizard.venue")}</Label>
              <Input
                id="venue"
                value={venue}
                onChange={(e) => setVenue(e.target.value)}
                placeholder={t("wizard.venuePh")}
                autoComplete="off"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="faces">{t("wizard.faces")}</Label>
              <Input
                id="faces"
                type="number"
                min={1}
                max={80}
                value={faces}
                onChange={(e) => setFaces(Number(e.target.value))}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="guestName">{t("wizard.parent")}</Label>
              <Input
                id="guestName"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                autoComplete="given-name"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="whatsapp">WhatsApp</Label>
              <Input
                id="whatsapp"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="+1 809 …"
                inputMode="tel"
                autoComplete="tel"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="notes">{t("wizard.notes")}</Label>
            <Textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={t("wizard.notesPh")}
              maxLength={400}
            />
          </div>

          {error ? <p className="text-sm text-destructive">{error}</p> : null}

          <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={!date}>
            {t("wizard.send")}
            <ChevronRight />
          </Button>
          <p className="text-xs text-muted-foreground">
            {t("wizard.sendHelp", { email: STUDIO_EMAIL })}
          </p>
        </form>
      </section>
    </div>
  );
}

export function RequestList() {
  const { t, locale, dateLocale } = useT();
  const requests = useBookings((s) => s.requests);
  const cancelRequest = useBookings((s) => s.cancelRequest);
  const [ready, setReady] = useState(false);

  useEffect(() => setReady(true), []);

  if (!ready) {
    return <div className="h-40 rounded-2xl bg-card shadow-border" />;
  }

  if (requests.length === 0) {
    return (
      <section className="rounded-2xl bg-card px-6 py-14 text-center shadow-border">
        <h2 className="font-display text-3xl tracking-tight">{t("requests.emptyTitle")}</h2>
        <p className="mx-auto mt-3 max-w-md text-muted-foreground">
          {t("requests.emptyBody", { email: STUDIO_EMAIL })}
        </p>
        <Button asChild className="mt-6">
          <Link to="/book">{t("nav.book")}</Link>
        </Button>
      </section>
    );
  }

  return (
    <ul className="space-y-4">
      {requests.map((request) => {
        const area = AREAS.find((item) => item.id === request.area);
        const parsed = parseDateKey(request.date);
        return (
          <li key={request.id} className="rounded-2xl bg-card p-5 shadow-border sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium tracking-eyebrow text-primary uppercase">
                  {request.id} · {t("wizard.requested")}
                </p>
                <h2 className="mt-1 font-display text-2xl tracking-tight">
                  {parsed
                    ? format(parsed, "EEEE, d MMMM yyyy", { locale: dateLocale })
                    : request.date}
                </h2>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-xs font-medium text-foreground">
                <Check className="size-3.5 text-primary" />
                {STUDIO_EMAIL}
              </span>
            </div>
            <dl className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-muted-foreground">{t("wizard.time")}</dt>
                <dd>{timeName(locale, request.timeWindow)}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">{t("wizard.package")}</dt>
                <dd>
                  {pkgName(locale, request.packageId)} ·{" "}
                  {t("packages.kids", { count: request.faces })}
                  {request.balloons ? t("wizard.balloonTag") : ""}
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">{t("wizard.where")}</dt>
                <dd>
                  {request.venue}
                  {area ? `, ${area.name}` : ""}
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">{t("wizard.contact")}</dt>
                <dd>
                  {request.guestName} · {request.whatsapp}
                </dd>
              </div>
            </dl>
            {request.notes ? (
              <p className="mt-4 text-sm text-muted-foreground">{request.notes}</p>
            ) : null}
            <div className="mt-5 flex flex-wrap gap-4">
              <a
                href={bookingMailto(request, locale)}
                className="text-sm text-primary underline-offset-4 hover:underline"
              >
                {t("wizard.emailAgain", { email: STUDIO_EMAIL })}
              </a>
              <button
                type="button"
                onClick={() => cancelRequest(request.id)}
                className="text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
              >
                {t("wizard.withdraw")}
              </button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
