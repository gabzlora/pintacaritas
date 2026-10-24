export const SITE_NAME = "Pintacaritas";
export const SITE_DOMAIN = "pintacaritas.do";
export const SITE_TAGLINE = "Sonrisas en cada color";
export const STUDIO_EMAIL = "gabzlora@gmail.com";

export const AREAS = [
  { id: "bavaro", name: "Bávaro", travel: "Our home stretch" },
  { id: "cap-cana", name: "Cap Cana", travel: "Usually 25 minutes" },
  { id: "punta-cana", name: "Punta Cana Village", travel: "Usually 20 minutes" },
  { id: "uvero-alto", name: "Uvero Alto", travel: "Usually 40 minutes" },
  { id: "cabeza-de-toro", name: "Cabeza de Toro", travel: "Usually 15 minutes" },
  { id: "bayahibe", name: "Bayahíbe", travel: "Ask — longer run" },
] as const;

export type AreaId = (typeof AREAS)[number]["id"];

export const EVENT_TYPES = [
  { id: "birthday", name: "Kids birthday" },
  { id: "villa", name: "Villa family party" },
  { id: "hotel", name: "Hotel kids club" },
  { id: "group", name: "School or group" },
  { id: "other", name: "Something else" },
] as const;

export type EventType = (typeof EVENT_TYPES)[number]["id"];

export const TIME_WINDOWS = [
  { id: "morning", name: "Morning", hours: "9:00 – 12:00" },
  { id: "afternoon", name: "Afternoon", hours: "13:00 – 16:00" },
  { id: "sunset", name: "Sunset", hours: "16:30 – 19:00" },
] as const;

export type TimeWindow = (typeof TIME_WINDOWS)[number]["id"];

export const PACKAGES = [
  {
    id: "mini",
    name: "Mini",
    faces: 10,
    duration: "1 hour",
    artists: 1,
    price: 180,
    balloons: false,
    note: "A short face-paint table for a small birthday.",
  },
  {
    id: "fiesta",
    name: "Fiesta",
    faces: 20,
    duration: "2 hours",
    artists: 1,
    price: 380,
    balloons: true,
    featured: true,
    note: "Face paint plus balloon figures — dogs, swords, unicorns, and characters.",
  },
  {
    id: "villa",
    name: "Villa",
    faces: 30,
    duration: "3 hours",
    artists: 2,
    price: 620,
    balloons: true,
    note: "Two artists. Paint and balloon twisting so the line never forms.",
  },
  {
    id: "kidsclub",
    name: "Kids club",
    faces: 40,
    duration: "Custom",
    artists: 2,
    price: null,
    balloons: true,
    note: "Hotel kids clubs and resort activities. We quote after the date.",
  },
] as const;

export type PackageId = (typeof PACKAGES)[number]["id"];

export const LOOKS = [
  {
    id: "mariposa",
    name: "Mariposa",
    blurb: "A butterfly across the temples — the one every birthday asks for.",
    image: "/images/look-mariposa.jpg",
  },
  {
    id: "sirena",
    name: "Sirena",
    blurb: "Pearl scales and sea-glass. Mermaid hour at the villa pool.",
    image: "/images/look-sirena.jpg",
  },
  {
    id: "unicornio",
    name: "Unicornio",
    blurb: "A tiny horn and flower crown. Soft, sparkly, fast to paint.",
    image: "/images/look-unicornio.jpg",
  },
  {
    id: "dino",
    name: "Dino",
    blurb: "Teal scales around one eye. The usual request from the dinosaur table.",
    image: "/images/look-dino.jpg",
  },
  {
    id: "hibisco",
    name: "Hibisco",
    blurb: "A full bloom for the flower-crown crowd.",
    image: "/images/look-hibisco.jpg",
  },
  {
    id: "tucan",
    name: "Tucán",
    blurb: "A tropical bird on the temple. Show-stopper for photos.",
    image: "/images/look-tucan.jpg",
  },
] as const;

export const BALLOONS = [
  {
    id: "perro",
    name: "Perro",
    blurb: "The classic balloon dog. We make a pile of them.",
    image: "/images/balloon-dog.jpg",
  },
  {
    id: "unicornio",
    name: "Unicornio",
    blurb: "A twisted unicorn to match the painted horn.",
    image: "/images/balloon-unicorn.jpg",
  },
  {
    id: "espadas",
    name: "Espadas y flores",
    blurb: "Swords for the knights, bouquets for the rest.",
    image: "/images/balloon-swords.jpg",
  },
  {
    id: "figuras",
    name: "Figuras",
    blurb: "Giraffes, monkeys, birds — characters the kids can hold.",
    image: "/images/balloon-figures.jpg",
  },
] as const;

export const WHATSAPP_DISPLAY = "+1 809 555 0148";
export const WHATSAPP_HREF = "https://wa.me/18095550148";
