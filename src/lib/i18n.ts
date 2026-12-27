import { useEffect } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { enUS, es as dateEs } from "date-fns/locale";
import type { AreaId, EventType, PackageId, TimeWindow } from "@/lib/catalog";

export type Locale = "en" | "es";

const en = {
  "nav.looks": "Looks",
  "nav.balloons": "Balloons",
  "nav.dates": "Dates",
  "nav.requests": "Your requests",
  "nav.book": "Request a date",
  "lang.en": "English",
  "lang.es": "Español",
  "lang.label": "Language",

  "hero.kicker": "Sonrisas en cada color",
  "hero.title": "Little faces, painted at the villa.",
  "hero.body":
    "Face paint and balloon figures for birthdays from Bávaro to Cap Cana. Hypoallergenic cake, twisted dogs and unicorns, then we pack out before cake.",
  "hero.browse": "Browse looks",
  "hero.logoAlt":
    "Pintacaritas.do logo — smiling girl with butterfly face paint, sonrisas en cada color",

  "proof.paint": "Paint safe for kids",
  "proof.balloons": "Balloon figures",
  "proof.notice": "Two days’ notice",
  "proof.travel": "We come to you",

  "looks.kicker": "The book",
  "looks.homeTitle": "Looks kids ask for first",
  "looks.all": "All looks",
  "looks.pageTitle": "Butterflies, dinos, then whatever they shout from the line.",
  "looks.pageBody":
    "Water-based cake, safe for kids, about ten minutes a face when the line is calm. Superheroes and princess crowns on request — we paint them every weekend.",
  "looks.ctaTitle": "Want a date for these?",
  "looks.ctaBody": "Tell us which looks and balloon figures in the notes.",
  "looks.paintAlt": "{name} face paint",

  "look.mariposa": "A butterfly across the temples — the one every birthday asks for.",
  "look.sirena": "Pearl scales and sea-glass. Mermaid hour at the villa pool.",
  "look.unicornio": "A tiny horn and flower crown. Soft, sparkly, fast to paint.",
  "look.dino": "Teal scales around one eye. The usual request from the dinosaur table.",
  "look.hibisco": "A full bloom for the flower-crown crowd.",
  "look.tucan": "A tropical bird on the temple. Show-stopper for photos.",

  "balloons.kicker": "Globos",
  "balloons.homeTitle": "Balloon figures they can hold.",
  "balloons.homeBody":
    "Twisted on the spot: dogs, unicorns, swords, flowers, giraffes, monkeys. Add them to any package, or they come with Fiesta and Villa.",
  "balloons.see": "See figures",
  "balloons.pageTitle": "Balloon figures twisted at the party.",
  "balloons.pageBody":
    "Dogs, unicorns, swords, flowers, and animal characters. Included with Fiesta and Villa. Add them to Mini if you want the extra table.",

  "balloon.perro": "The classic balloon dog. We make a pile of them.",
  "balloon.unicornio": "A twisted unicorn to match the painted horn.",
  "balloon.espadas": "Swords for the knights, bouquets for the rest.",
  "balloon.figuras": "Giraffes, monkeys, birds — characters the kids can hold.",

  "packages.kicker": "Packages",
  "packages.title": "Priced for a kids’ birthday, not a hotel invoice.",
  "packages.kids": "{count} kids",
  "packages.balloons": "balloons",
  "packages.quote": "Quote",
  "packages.hold": "Hold this",
  "pkg.mini.name": "Mini",
  "pkg.mini.duration": "1 hour",
  "pkg.mini.note": "A short face-paint table for a small birthday.",
  "pkg.fiesta.name": "Fiesta",
  "pkg.fiesta.duration": "2 hours",
  "pkg.fiesta.note": "Face paint plus balloon figures — dogs, swords, unicorns, and characters.",
  "pkg.villa.name": "Villa",
  "pkg.villa.duration": "3 hours",
  "pkg.villa.note": "Two artists. Paint and balloon twisting so the line never forms.",
  "pkg.kidsclub.name": "Kids club",
  "pkg.kidsclub.duration": "Custom",
  "pkg.kidsclub.note": "Hotel kids clubs and resort activities. We quote after the date.",

  "how.kicker": "How it works",
  "how.title": "A request, then a confirmation.",
  "how.1.t": "Pick a date",
  "how.1.d": "The calendar shows what is already full. Mondays we rest.",
  "how.2.t": "Tell us the party",
  "how.2.d": "How many kids, which looks, balloon figures or not.",
  "how.3.t": "Email the studio",
  "how.3.d": "Your request goes to {email}. We confirm on WhatsApp.",
  "how.4.t": "We arrive with the kit",
  "how.4.d": "Paint table, balloon bag, ten minutes to set up.",

  "area.kicker": "East coast",
  "area.title": "If the birthday is in Punta Cana, we already know the gate.",
  "area.body":
    "Travel is included in Bávaro, Cap Cana, and the village. Farther north or west, we add a small run.",
  "area.photoAlt": "Twisted balloon animal figures on a villa table in Punta Cana",
  "area.bavaro": "Home stretch",
  "area.cap-cana": "25 min",
  "area.punta-cana": "20 min",
  "area.cabeza-de-toro": "15 min",
  "area.uvero-alto": "40 min",
  "area.bayahibe": "On request",

  "quotes.kicker": "After cake",
  "quotes.title": "What parents tell us after.",
  "quotes.1.q":
    "Twenty kids, no queue, balloon dogs in every small hand before cake. The villa felt looked-after.",
  "quotes.1.r": "Cap Cana birthday, March",
  "quotes.2.q":
    "The kids club needed more than a balloon arch. They painted mermaids and twisted unicorns for an hour straight.",
  "quotes.2.r": "Hotel kids club, Bávaro",
  "quotes.3.q":
    "Hypoallergenic paint, latex balloons we had already approved, and they knew the loading dock. Easy.",
  "quotes.3.r": "Guest experiences, Uvero Alto",

  "faq.title": "Before you request",
  "faq.1.q": "Is the paint safe for kids?",
  "faq.1.a":
    "Professional water-based cake, hypoallergenic, made for skin. We paint from about age three. It holds in the heat and rinses with water and a cloth.",
  "faq.2.q": "Do you bring balloon figures?",
  "faq.2.a":
    "Yes. Dogs, unicorns, swords, flowers, and animal characters, twisted at the party. They are included in Fiesta and Villa, and you can add them to Mini.",
  "faq.3.q": "Latex allergies?",
  "faq.3.a":
    "Tell us in the notes. We can skip balloons and keep the paint table, or bring a smaller non-latex set when we have it.",
  "faq.4.q": "How far ahead should we book?",
  "faq.4.a":
    "Two days is the minimum. Weekend birthdays in high season go first — request as soon as the date is real.",

  "closing.title": "Hold the birthday while the villa is still free.",
  "closing.alt": "Professional face-paint kit on teak with hibiscus and ocean behind",

  "footer.body":
    "Kids face painting and balloon figures at your villa, hotel, or kids club in Punta Cana. Water-based. Hypoallergenic. English and Spanish.",
  "footer.visit": "Visit",
  "footer.studio": "Studio",
  "footer.closed": "Closed Mondays",
  "footer.legal":
    "Requests go to {email}. Travel is included in Bávaro, Cap Cana, and Punta Cana Village.",

  "book.kicker": "Scheduling",
  "book.title": "Request a date.",
  "book.body":
    "Choose a day that still has space. Your request emails {email}. Nothing is charged until the slot is held.",

  "requests.kicker": "Your dates",
  "requests.title": "Requests on this device",
  "requests.body":
    "Each request is written to {email}. Keep a copy here until we confirm on WhatsApp.",
  "requests.emptyTitle": "No dates on hold yet",
  "requests.emptyBody": "Request a day on the calendar. We email {email} and confirm on WhatsApp.",

  "wizard.step1": "Step 1",
  "wizard.pickDate": "Pick a date",
  "wizard.closedMondays": "Closed Mondays",
  "wizard.open": "Open",
  "wizard.limited": "Limited",
  "wizard.booked": "Booked",
  "wizard.oneSlot": " · One slot left that day",
  "wizard.openSlot": " · Open for a request",
  "wizard.notice": "Two days’ notice, up to four months out.",
  "wizard.step2": "Step 2",
  "wizard.party": "Tell us the party",
  "wizard.time": "Time of day",
  "wizard.package": "Package",
  "wizard.balloonCheck": "Balloon figures",
  "wizard.balloonHelp": "Dogs, unicorns, swords, flowers, and animal characters at the party.",
  "wizard.event": "Event",
  "wizard.area": "Area",
  "wizard.venue": "Hotel, villa, or kids club",
  "wizard.venuePh": "e.g. Villa Palma, Cap Cana",
  "wizard.faces": "How many kids",
  "wizard.parent": "Parent first name",
  "wizard.notes": "Looks and balloon figures (optional)",
  "wizard.notesPh": "Unicorns, dinos, balloon dogs, a few superheroes…",
  "wizard.send": "Email request to the studio",
  "wizard.sendHelp": "Sends to {email}. This is a request, not a charge. We confirm on WhatsApp.",
  "wizard.errDate": "Pick a date that still has space.",
  "wizard.errClosed": "That date is no longer open. Choose another.",
  "wizard.errVenue": "Tell us the hotel, villa, or kids club.",
  "wizard.errName": "We need a parent first name so we can write back.",
  "wizard.errPhone": "Enter a WhatsApp number we can reach.",
  "wizard.errFaces": "How many kids should be between 1 and 80.",
  "wizard.doneKicker": "Request {id}",
  "wizard.doneTitle": "We have the date.",
  "wizard.doneBody":
    "{name}, your request is ready to send to {email}. Your email app should open with the party details. We confirm on WhatsApp for {date} in the {time}.",
  "wizard.where": "Where",
  "wizard.kids": "Kids",
  "wizard.emailBtn": "Email {email}",
  "wizard.seeRequests": "See your requests",
  "wizard.another": "Request another date",
  "wizard.balloonTag": " · balloon figures",
  "wizard.requested": "Requested",
  "wizard.emailAgain": "Email again to {email}",
  "wizard.withdraw": "Withdraw request",
  "wizard.contact": "Contact",

  "time.morning": "Morning",
  "time.afternoon": "Afternoon",
  "time.sunset": "Sunset",
  "event.birthday": "Kids birthday",
  "event.villa": "Villa family party",
  "event.hotel": "Hotel kids club",
  "event.group": "School or group",
  "event.other": "Something else",

  "meta.description":
    "Pintacaritas.do — sonrisas en cada color. Kids face painting and balloon figures at your villa in Punta Cana.",
} as const;

const es: Record<keyof typeof en, string> = {
  "nav.looks": "Diseños",
  "nav.balloons": "Globos",
  "nav.dates": "Fechas",
  "nav.requests": "Tus pedidos",
  "nav.book": "Pedir fecha",
  "lang.en": "English",
  "lang.es": "Español",
  "lang.label": "Idioma",

  "hero.kicker": "Sonrisas en cada color",
  "hero.title": "Caritas pintadas, en tu villa.",
  "hero.body":
    "Pintura facial y figuras de globos para cumpleaños de Bávaro a Cap Cana. Pintura hipoalergénica, perritos y unicornios torcidos, y salimos antes del pastel.",
  "hero.browse": "Ver diseños",
  "hero.logoAlt":
    "Logo de Pintacaritas.do — niña sonriente con mariposa pintada, sonrisas en cada color",

  "proof.paint": "Pintura segura para niños",
  "proof.balloons": "Figuras de globos",
  "proof.notice": "Con dos días de aviso",
  "proof.travel": "Vamos a ti",

  "looks.kicker": "El libro",
  "looks.homeTitle": "Lo que piden primero",
  "looks.all": "Todos los diseños",
  "looks.pageTitle": "Mariposas, dinos, y lo que griten en la fila.",
  "looks.pageBody":
    "Pintura al agua, segura para niños, unos diez minutos por carita cuando la fila está calma. Superhéroes y coronas de princesa cada fin de semana.",
  "looks.ctaTitle": "¿Quieres una fecha para esto?",
  "looks.ctaBody": "Dinos qué diseños y globos en las notas.",
  "looks.paintAlt": "Pintura facial {name}",

  "look.mariposa": "Una mariposa en las sienes — la que pide cada cumpleaños.",
  "look.sirena": "Escamas de perla y vidrio de mar. Hora de sirena en la piscina.",
  "look.unicornio": "Un cuernito y corona de flores. Suave, brillante, rápido de pintar.",
  "look.dino": "Escamas verde mar en un ojo. Lo de siempre en la mesa de dinosaurios.",
  "look.hibisco": "Una flor entera para las coronas.",
  "look.tucan": "Un ave tropical en la sien. La foto del día.",

  "balloons.kicker": "Globos",
  "balloons.homeTitle": "Figuras de globos para llevar.",
  "balloons.homeBody":
    "Torcidos en el momento: perros, unicornios, espadas, flores, jirafas, monos. Se suman a cualquier paquete, o vienen con Fiesta y Villa.",
  "balloons.see": "Ver figuras",
  "balloons.pageTitle": "Figuras de globos torcidas en la fiesta.",
  "balloons.pageBody":
    "Perros, unicornios, espadas, flores y animalitos. Incluidos en Fiesta y Villa. Súmalos a Mini si quieres la mesa extra.",

  "balloon.perro": "El perrito clásico. Hacemos un montón.",
  "balloon.unicornio": "Un unicornio de globo para ir con el cuerno pintado.",
  "balloon.espadas": "Espadas para los caballeros, ramos para el resto.",
  "balloon.figuras": "Jirafas, monos, aves — personajes que pueden llevar.",

  "packages.kicker": "Paquetes",
  "packages.title": "Precio de cumpleaños en villa, no de factura de hotel.",
  "packages.kids": "{count} niños",
  "packages.balloons": "globos",
  "packages.quote": "Cotizar",
  "packages.hold": "Reservar",
  "pkg.mini.name": "Mini",
  "pkg.mini.duration": "1 hora",
  "pkg.mini.note": "Una mesa corta de pintura para un cumpleaños chiquito.",
  "pkg.fiesta.name": "Fiesta",
  "pkg.fiesta.duration": "2 horas",
  "pkg.fiesta.note":
    "Pintura facial y figuras de globos: perros, espadas, unicornios y personajes.",
  "pkg.villa.name": "Villa",
  "pkg.villa.duration": "3 horas",
  "pkg.villa.note": "Dos artistas. Pintura y globos para que no se arme fila.",
  "pkg.kidsclub.name": "Club infantil",
  "pkg.kidsclub.duration": "A medida",
  "pkg.kidsclub.note": "Kids clubs de hotel y actividades de resort. Cotizamos con la fecha.",

  "how.kicker": "Cómo funciona",
  "how.title": "Un pedido, luego la confirmación.",
  "how.1.t": "Elige una fecha",
  "how.1.d": "El calendario muestra lo que ya está lleno. Los lunes descansamos.",
  "how.2.t": "Cuéntanos la fiesta",
  "how.2.d": "Cuántos niños, qué diseños, si van globos o no.",
  "how.3.t": "Correo al estudio",
  "how.3.d": "El pedido llega a {email}. Confirmamos por WhatsApp.",
  "how.4.t": "Llegamos con el kit",
  "how.4.d": "Mesa de pintura, bolsa de globos, diez minutos para armar.",

  "area.kicker": "Costa este",
  "area.title": "Si el cumple es en Punta Cana, ya conocemos el portón.",
  "area.body":
    "El traslado va incluido en Bávaro, Cap Cana y el village. Más al norte o al oeste, sumamos un recorrido corto.",
  "area.photoAlt": "Figuras de globos sobre una mesa de villa en Punta Cana",
  "area.bavaro": "Ruta de casa",
  "area.cap-cana": "25 min",
  "area.punta-cana": "20 min",
  "area.cabeza-de-toro": "15 min",
  "area.uvero-alto": "40 min",
  "area.bayahibe": "A pedir",

  "quotes.kicker": "Después del pastel",
  "quotes.title": "Lo que nos cuentan los papás.",
  "quotes.1.q":
    "Veinte niños, sin fila, perritos de globo en cada manito antes del pastel. La villa se sintió cuidada.",
  "quotes.1.r": "Cumpleaños en Cap Cana, marzo",
  "quotes.2.q":
    "El kids club necesitaba más que un arco de globos. Pintaron sirenas y torcieron unicornios una hora seguida.",
  "quotes.2.r": "Kids club de hotel, Bávaro",
  "quotes.3.q":
    "Pintura hipoalergénica, globos de látex ya aprobados, y conocían el muelle de carga. Fácil.",
  "quotes.3.r": "Experiencias de huéspedes, Uvero Alto",

  "faq.title": "Antes de pedir",
  "faq.1.q": "¿La pintura es segura para niños?",
  "faq.1.a":
    "Pintura profesional al agua, hipoalergénica, hecha para la piel. Pintamos desde unos tres años. Aguanta el calor y sale con agua y un paño.",
  "faq.2.q": "¿Traen figuras de globos?",
  "faq.2.a":
    "Sí. Perros, unicornios, espadas, flores y animalitos, torcidos en la fiesta. Van incluidos en Fiesta y Villa, y se pueden sumar a Mini.",
  "faq.3.q": "¿Alergia al látex?",
  "faq.3.a":
    "Dínoslo en las notas. Podemos dejar los globos y quedarnos con la mesa de pintura, o traer un set sin látex cuando lo tenemos.",
  "faq.4.q": "¿Con cuánta anticipación reservar?",
  "faq.4.a":
    "El mínimo son dos días. Los cumpleaños de fin de semana en temporada alta se van primero — pide en cuanto la fecha sea real.",

  "closing.title": "Asegura el cumple mientras la villa esté libre.",
  "closing.alt": "Kit profesional de pintura facial sobre teca, con hibisco y el mar detrás",

  "footer.body":
    "Pintura facial para niños y figuras de globos en tu villa, hotel o kids club en Punta Cana. Al agua. Hipoalergénica. Inglés y español.",
  "footer.visit": "Visita",
  "footer.studio": "Estudio",
  "footer.closed": "Cerrado los lunes",
  "footer.legal":
    "Los pedidos van a {email}. El traslado va incluido en Bávaro, Cap Cana y Punta Cana Village.",

  "book.kicker": "Agenda",
  "book.title": "Pide una fecha.",
  "book.body":
    "Elige un día con espacio. El pedido llega a {email}. No se cobra hasta confirmar el horario.",

  "requests.kicker": "Tus fechas",
  "requests.title": "Pedidos en este aparato",
  "requests.body":
    "Cada pedido se escribe a {email}. Guarda una copia aquí hasta que confirmemos por WhatsApp.",
  "requests.emptyTitle": "Aún no hay fechas en espera",
  "requests.emptyBody":
    "Pide un día en el calendario. Escribimos a {email} y confirmamos por WhatsApp.",

  "wizard.step1": "Paso 1",
  "wizard.pickDate": "Elige una fecha",
  "wizard.closedMondays": "Cerrado los lunes",
  "wizard.open": "Libre",
  "wizard.limited": "Limitado",
  "wizard.booked": "Ocupado",
  "wizard.oneSlot": " · Queda un horario ese día",
  "wizard.openSlot": " · Abierto para un pedido",
  "wizard.notice": "Dos días de aviso, hasta cuatro meses adelante.",
  "wizard.step2": "Paso 2",
  "wizard.party": "Cuéntanos la fiesta",
  "wizard.time": "Hora del día",
  "wizard.package": "Paquete",
  "wizard.balloonCheck": "Figuras de globos",
  "wizard.balloonHelp": "Perros, unicornios, espadas, flores y animalitos en la fiesta.",
  "wizard.event": "Evento",
  "wizard.area": "Zona",
  "wizard.venue": "Hotel, villa o kids club",
  "wizard.venuePh": "ej. Villa Palma, Cap Cana",
  "wizard.faces": "Cuántos niños",
  "wizard.parent": "Nombre del papá o mamá",
  "wizard.notes": "Diseños y globos (opcional)",
  "wizard.notesPh": "Unicornios, dinos, perritos de globo, unos superhéroes…",
  "wizard.send": "Enviar pedido al estudio",
  "wizard.sendHelp": "Se envía a {email}. Es un pedido, no un cobro. Confirmamos por WhatsApp.",
  "wizard.errDate": "Elige una fecha que aún tenga espacio.",
  "wizard.errClosed": "Esa fecha ya no está abierta. Elige otra.",
  "wizard.errVenue": "Dinos el hotel, la villa o el kids club.",
  "wizard.errName": "Necesitamos un nombre para responderte.",
  "wizard.errPhone": "Escribe un WhatsApp al que podamos escribir.",
  "wizard.errFaces": "La cantidad de niños debe estar entre 1 y 80.",
  "wizard.doneKicker": "Pedido {id}",
  "wizard.doneTitle": "Tenemos la fecha.",
  "wizard.doneBody":
    "{name}, tu pedido está listo para enviar a {email}. Debe abrirse el correo con los datos de la fiesta. Confirmamos por WhatsApp el {date} en la {time}.",
  "wizard.where": "Dónde",
  "wizard.kids": "Niños",
  "wizard.emailBtn": "Escribir a {email}",
  "wizard.seeRequests": "Ver tus pedidos",
  "wizard.another": "Pedir otra fecha",
  "wizard.balloonTag": " · figuras de globos",
  "wizard.requested": "Pedido",
  "wizard.emailAgain": "Enviar de nuevo a {email}",
  "wizard.withdraw": "Retirar pedido",
  "wizard.contact": "Contacto",

  "time.morning": "Mañana",
  "time.afternoon": "Tarde",
  "time.sunset": "Atardecer",
  "event.birthday": "Cumpleaños infantil",
  "event.villa": "Fiesta en villa",
  "event.hotel": "Kids club de hotel",
  "event.group": "Escuela o grupo",
  "event.other": "Otra cosa",

  "meta.description":
    "Pintacaritas.do — sonrisas en cada color. Pintura facial para niños y figuras de globos en tu villa en Punta Cana.",
};

export type MsgKey = keyof typeof en;

type Vars = Record<string, string | number>;

type I18nState = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
};

export const useI18n = create<I18nState>()(
  persist(
    (set) => ({
      locale: "es",
      setLocale: (locale) => set({ locale }),
    }),
    { name: "pintacaritas-locale" },
  ),
);

export function t(locale: Locale, key: MsgKey, vars?: Vars): string {
  let text: string = (locale === "es" ? es[key] : en[key]) || en[key] || key;
  if (vars) {
    for (const [name, value] of Object.entries(vars)) {
      text = text.replaceAll(`{${name}}`, String(value));
    }
  }
  return text;
}

export function useT() {
  const locale = useI18n((s) => s.locale);
  const setLocale = useI18n((s) => s.setLocale);
  return {
    locale,
    setLocale,
    t: (key: MsgKey, vars?: Vars) => t(locale, key, vars),
    dateLocale: locale === "es" ? dateEs : enUS,
  };
}

export function dateLocaleOf(locale: Locale) {
  return locale === "es" ? dateEs : enUS;
}

export function pkgName(locale: Locale, id: PackageId) {
  return t(locale, `pkg.${id}.name` as MsgKey);
}

export function pkgDuration(locale: Locale, id: PackageId) {
  return t(locale, `pkg.${id}.duration` as MsgKey);
}

export function pkgNote(locale: Locale, id: PackageId) {
  return t(locale, `pkg.${id}.note` as MsgKey);
}

export function lookBlurb(locale: Locale, id: string) {
  return t(locale, `look.${id}` as MsgKey);
}

export function balloonBlurb(locale: Locale, id: string) {
  return t(locale, `balloon.${id}` as MsgKey);
}

export function eventName(locale: Locale, id: EventType) {
  return t(locale, `event.${id}` as MsgKey);
}

export function timeName(locale: Locale, id: TimeWindow) {
  return t(locale, `time.${id}` as MsgKey);
}

export function areaTravel(locale: Locale, id: AreaId) {
  return t(locale, `area.${id}` as MsgKey);
}

export function LangSync() {
  const locale = useI18n((s) => s.locale);
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);
  return null;
}
