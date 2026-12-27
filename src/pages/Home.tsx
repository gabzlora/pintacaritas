import { Link } from "@/lib/link";
import { ArrowRight, Clock3, MapPin, Palette, PartyPopper } from "lucide-react";
import { SiteShell } from "@/components/site-shell";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/mark";
import { BALLOONS, LOOKS, PACKAGES, STUDIO_EMAIL } from "@/lib/catalog";
import { areaTravel, balloonBlurb, pkgDuration, pkgName, pkgNote, useT } from "@/lib/i18n";
import type { AreaId } from "@/lib/catalog";

export default function Home() {
  return (
    <SiteShell>
      <main>
        <Hero />
        <ProofBar />
        <LooksStrip />
        <BalloonsStrip />
        <Packages />
        <HowItWorks />
        <ServiceArea />
        <Words />
        <Faq />
        <Closing />
      </main>
    </SiteShell>
  );
}

function Hero() {
  const { t } = useT();
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-8 sm:px-6 lg:grid-cols-2 lg:py-12">
      <div className="flex flex-col justify-center py-2">
        <p className="text-xs font-bold tracking-eyebrow text-accent uppercase">
          {t("hero.kicker")}
        </p>
        <h1 className="mt-4 font-display text-5xl leading-tight tracking-tight sm:text-6xl">
          {t("hero.title")}
        </h1>
        <p className="mt-5 max-w-md text-base text-muted-foreground sm:text-lg">{t("hero.body")}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link to="/book">
              {t("nav.book")}
              <ArrowRight />
            </Link>
          </Button>
          <Button asChild size="lg" variant="secondary">
            <Link to="/looks">{t("hero.browse")}</Link>
          </Button>
        </div>
      </div>
      <div className="flex justify-center">
        <Logo className="h-auto w-full max-w-[26rem]" alt={t("hero.logoAlt")} />
      </div>
    </section>
  );
}

function ProofBar() {
  const { t } = useT();
  const items = [
    { icon: Palette, label: t("proof.paint") },
    { icon: PartyPopper, label: t("proof.balloons") },
    { icon: Clock3, label: t("proof.notice") },
    { icon: MapPin, label: t("proof.travel") },
  ];
  return (
    <section className="border-y border-border bg-card">
      <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-px sm:grid-cols-4">
        {items.map((item) => (
          <li
            key={item.label}
            className="flex items-center gap-3 px-4 py-4 text-sm text-muted-foreground sm:px-6"
          >
            <item.icon className="size-4 shrink-0 text-primary" />
            {item.label}
          </li>
        ))}
      </ul>
    </section>
  );
}

function LooksStrip() {
  const { t } = useT();
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium tracking-eyebrow text-primary uppercase">
            {t("looks.kicker")}
          </p>
          <h2 className="mt-2 font-display text-3xl tracking-tight sm:text-4xl">
            {t("looks.homeTitle")}
          </h2>
        </div>
        <Button asChild variant="link" className="hidden sm:inline-flex">
          <Link to="/looks">
            {t("looks.all")}
            <ArrowRight />
          </Link>
        </Button>
      </div>
      <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
        {LOOKS.map((look) => (
          <li key={look.id}>
            <Link to="/looks" className="group block">
              <div className="overflow-hidden rounded-xl">
                <img
                  src={look.image}
                  alt={t("looks.paintAlt", { name: look.name })}
                  className="aspect-[3/4] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <p className="mt-2 font-display text-lg tracking-tight">{look.name}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function BalloonsStrip() {
  const { t, locale } = useT();
  return (
    <section className="bg-card">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium tracking-eyebrow text-primary uppercase">
              {t("balloons.kicker")}
            </p>
            <h2 className="mt-2 font-display text-3xl tracking-tight sm:text-4xl">
              {t("balloons.homeTitle")}
            </h2>
            <p className="mt-3 max-w-lg text-sm text-muted-foreground">{t("balloons.homeBody")}</p>
          </div>
          <Button asChild variant="link" className="hidden sm:inline-flex">
            <Link to="/looks" hash="globos">
              {t("balloons.see")}
              <ArrowRight />
            </Link>
          </Button>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {BALLOONS.map((item) => (
            <li key={item.id}>
              <div className="overflow-hidden rounded-xl">
                <img
                  src={item.image}
                  alt={balloonBlurb(locale, item.id)}
                  className="aspect-[3/4] w-full object-cover lg:aspect-square"
                />
              </div>
              <p className="mt-2 font-display text-lg tracking-tight">{item.name}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Packages() {
  const { t, locale } = useT();
  return (
    <section className="bg-ink text-ink-foreground">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <p className="text-xs font-medium tracking-eyebrow text-cream/70 uppercase">
          {t("packages.kicker")}
        </p>
        <h2 className="mt-2 max-w-lg font-display text-3xl tracking-tight text-cream sm:text-4xl">
          {t("packages.title")}
        </h2>
        <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {PACKAGES.map((item) => (
            <li
              key={item.id}
              className="flex flex-col rounded-2xl bg-ink-foreground/6 p-5 ring-1 ring-ink-foreground/10"
            >
              <p className="font-display text-2xl tracking-tight text-cream">
                {pkgName(locale, item.id)}
              </p>
              <p className="mt-1 text-sm text-ink-foreground/70">
                {t("packages.kids", { count: item.faces })} · {pkgDuration(locale, item.id)}
                {item.balloons ? ` · ${t("packages.balloons")}` : ""}
              </p>
              <p className="mt-4 font-display text-3xl tabular-nums text-cream">
                {item.price ? `$${item.price}` : t("packages.quote")}
              </p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-foreground/75">
                {pkgNote(locale, item.id)}
              </p>
              <Button asChild variant="secondary" className="mt-6">
                <Link to="/book" search={{ package: item.id }}>
                  {t("packages.hold")}
                </Link>
              </Button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function HowItWorks() {
  const { t } = useT();
  const steps = [
    { n: "01", title: t("how.1.t"), d: t("how.1.d") },
    { n: "02", title: t("how.2.t"), d: t("how.2.d") },
    { n: "03", title: t("how.3.t"), d: t("how.3.d", { email: STUDIO_EMAIL }) },
    { n: "04", title: t("how.4.t"), d: t("how.4.d") },
  ];
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <p className="text-xs font-medium tracking-eyebrow text-primary uppercase">
        {t("how.kicker")}
      </p>
      <h2 className="mt-2 font-display text-3xl tracking-tight sm:text-4xl">{t("how.title")}</h2>
      <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step) => (
          <li key={step.n}>
            <p className="font-display text-sm text-accent">{step.n}</p>
            <h3 className="mt-2 text-xl tracking-tight">{step.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{step.d}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function ServiceArea() {
  const { t, locale } = useT();
  const areas: [string, AreaId][] = [
    ["Bávaro", "bavaro"],
    ["Cap Cana", "cap-cana"],
    ["Punta Cana Village", "punta-cana"],
    ["Cabeza de Toro", "cabeza-de-toro"],
    ["Uvero Alto", "uvero-alto"],
    ["Bayahíbe", "bayahibe"],
  ];
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-8 sm:px-6 lg:grid-cols-2 lg:py-16">
      <div className="overflow-hidden rounded-2xl">
        <img
          src="/images/balloon-figures.jpg"
          alt={t("area.photoAlt")}
          className="aspect-[16/10] w-full object-cover"
        />
      </div>
      <div>
        <p className="text-xs font-medium tracking-eyebrow text-primary uppercase">
          {t("area.kicker")}
        </p>
        <h2 className="mt-2 font-display text-3xl tracking-tight sm:text-4xl">{t("area.title")}</h2>
        <p className="mt-4 text-muted-foreground">{t("area.body")}</p>
        <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
          {areas.map(([name, id]) => (
            <li
              key={name}
              className="flex items-baseline justify-between gap-3 border-b border-border py-2"
            >
              <span className="font-medium">{name}</span>
              <span className="text-muted-foreground">{areaTravel(locale, id)}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Words() {
  const { t } = useT();
  const quotes = [
    { q: t("quotes.1.q"), a: "Elena M.", r: t("quotes.1.r") },
    { q: t("quotes.2.q"), a: "Andrés P.", r: t("quotes.2.r") },
    { q: t("quotes.3.q"), a: "Sofía R.", r: t("quotes.3.r") },
  ];
  return (
    <section className="bg-card">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <p className="text-xs font-medium tracking-eyebrow text-primary uppercase">
          {t("quotes.kicker")}
        </p>
        <h2 className="mt-2 font-display text-3xl tracking-tight sm:text-4xl">
          {t("quotes.title")}
        </h2>
        <ul className="mt-10 grid gap-6 lg:grid-cols-3">
          {quotes.map((item) => (
            <li key={item.a} className="flex flex-col rounded-2xl bg-background p-6 shadow-border">
              <p className="flex-1 font-display text-xl leading-snug tracking-tight">“{item.q}”</p>
              <p className="mt-6 text-sm font-medium">{item.a}</p>
              <p className="text-xs text-muted-foreground">{item.r}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Faq() {
  const { t } = useT();
  const items = [
    { q: t("faq.1.q"), a: t("faq.1.a") },
    { q: t("faq.2.q"), a: t("faq.2.a") },
    { q: t("faq.3.q"), a: t("faq.3.a") },
    { q: t("faq.4.q"), a: t("faq.4.a") },
  ];
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h2 className="font-display text-3xl tracking-tight sm:text-4xl">{t("faq.title")}</h2>
      <dl className="mt-8 divide-y divide-border">
        {items.map((item) => (
          <div key={item.q} className="py-5">
            <dt className="font-medium">{item.q}</dt>
            <dd className="mt-2 text-sm text-muted-foreground">{item.a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Closing() {
  const { t } = useT();
  return (
    <section className="px-4 pb-16 sm:px-6">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-2xl">
        <img
          src="/images/kit.jpg"
          alt={t("closing.alt")}
          className="aspect-[16/7] w-full object-cover max-sm:aspect-[4/5]"
        />
        <div className="absolute inset-0 bg-ink/55" />
        <div className="absolute inset-0 flex flex-col items-start justify-end p-6 sm:p-10">
          <h2 className="max-w-lg font-display text-3xl tracking-tight text-cream sm:text-5xl">
            {t("closing.title")}
          </h2>
          <Button asChild size="lg" variant="secondary" className="mt-6">
            <Link to="/book">
              {t("nav.book")}
              <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
