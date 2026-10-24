import { format } from "date-fns";
import { parseDateKey } from "@/lib/availability";
import type { BookingRequest } from "@/lib/bookings";
import { AREAS, SITE_DOMAIN, STUDIO_EMAIL, TIME_WINDOWS } from "@/lib/catalog";
import {
  dateLocaleOf,
  eventName,
  pkgName,
  timeName,
  useI18n,
  type Locale,
} from "@/lib/i18n";

export function bookingEmailBody(request: BookingRequest, locale: Locale): string {
  const parsed = parseDateKey(request.date);
  const dateLabel = parsed
    ? format(parsed, "EEEE, d MMMM yyyy", { locale: dateLocaleOf(locale) })
    : request.date;
  const area = AREAS.find((item) => item.id === request.area);
  const hours = TIME_WINDOWS.find((item) => item.id === request.timeWindow)?.hours ?? "";
  const yes = locale === "es" ? "Sí" : "Yes";
  const no = locale === "es" ? "No" : "No";

  if (locale === "es") {
    return [
      `Nueva solicitud Pintacaritas ${request.id}`,
      `Fecha: ${dateLabel}`,
      `Hora: ${timeName(locale, request.timeWindow)} (${hours})`,
      `Paquete: ${pkgName(locale, request.packageId)}`,
      `Figuras de globos: ${request.balloons ? yes : no}`,
      `Evento: ${eventName(locale, request.eventType)}`,
      `Zona: ${area?.name ?? request.area}`,
      `Lugar: ${request.venue}`,
      `Niños: ${request.faces}`,
      `Nombre: ${request.guestName}`,
      `WhatsApp: ${request.whatsapp}`,
      request.notes ? `Notas: ${request.notes}` : "",
      `Enviado desde ${SITE_DOMAIN}`,
    ]
      .filter(Boolean)
      .join("\n");
  }

  return [
    `New Pintacaritas request ${request.id}`,
    `Date: ${dateLabel}`,
    `Time: ${timeName(locale, request.timeWindow)} (${hours})`,
    `Package: ${pkgName(locale, request.packageId)}`,
    `Balloon figures: ${request.balloons ? yes : no}`,
    `Event: ${eventName(locale, request.eventType)}`,
    `Area: ${area?.name ?? request.area}`,
    `Venue: ${request.venue}`,
    `Kids / faces: ${request.faces}`,
    `Parent name: ${request.guestName}`,
    `WhatsApp: ${request.whatsapp}`,
    request.notes ? `Notes: ${request.notes}` : "",
    `Sent from ${SITE_DOMAIN}`,
  ]
    .filter(Boolean)
    .join("\n");
}

export function bookingMailto(request: BookingRequest, locale?: Locale): string {
  const lang = locale ?? useI18n.getState().locale;
  const subject =
    lang === "es"
      ? `Pintacaritas ${request.id} — ${request.date}`
      : `Pintacaritas ${request.id} — ${request.date}`;
  return `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bookingEmailBody(request, lang))}`;
}

export function openStudioMailto(request: BookingRequest) {
  const href = bookingMailto(request);
  const link = document.createElement("a");
  link.href = href;
  link.rel = "noopener";
  document.body.appendChild(link);
  link.click();
  link.remove();
}
