import { Link } from "@/lib/link";
import { ArrowRight } from "lucide-react";
import { SiteShell } from "@/components/site-shell";
import { Button } from "@/components/ui/button";
import { BALLOONS, LOOKS } from "@/lib/catalog";
import { balloonBlurb, lookBlurb, useT } from "@/lib/i18n";

export default function LooksPage() {
  const { t, locale } = useT();
  return (
    <SiteShell>
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <p className="text-xs font-medium tracking-eyebrow text-primary uppercase">
          {t("looks.kicker")}
        </p>
        <h1 className="mt-2 max-w-xl font-display text-4xl tracking-tight sm:text-5xl">
          {t("looks.pageTitle")}
        </h1>
        <p className="mt-4 max-w-xl text-muted-foreground">{t("looks.pageBody")}</p>
        <ul className="mt-12 grid gap-8 sm:grid-cols-2">
          {LOOKS.map((look) => (
            <li key={look.id} className="group">
              <div className="overflow-hidden rounded-2xl">
                <img
                  src={look.image}
                  alt={`${look.name}: ${lookBlurb(locale, look.id)}`}
                  className="aspect-[3/4] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02] sm:aspect-[4/5]"
                />
              </div>
              <h2 className="mt-4 font-display text-3xl tracking-tight">{look.name}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{lookBlurb(locale, look.id)}</p>
            </li>
          ))}
        </ul>

        <section id="globos" className="scroll-mt-24 mt-20">
          <p className="text-xs font-medium tracking-eyebrow text-primary uppercase">
            {t("balloons.kicker")}
          </p>
          <h2 className="mt-2 max-w-xl font-display text-4xl tracking-tight">
            {t("balloons.pageTitle")}
          </h2>
          <p className="mt-4 max-w-xl text-muted-foreground">{t("balloons.pageBody")}</p>
          <ul className="mt-10 grid gap-8 sm:grid-cols-2">
            {BALLOONS.map((item) => (
              <li key={item.id}>
                <div className="overflow-hidden rounded-2xl">
                  <img
                    src={item.image}
                    alt={`${item.name}: ${balloonBlurb(locale, item.id)}`}
                    className="aspect-[4/5] w-full object-cover sm:aspect-[4/3]"
                  />
                </div>
                <h3 className="mt-4 font-display text-3xl tracking-tight">{item.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {balloonBlurb(locale, item.id)}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-14 rounded-2xl bg-card p-6 shadow-border sm:flex sm:items-center sm:justify-between sm:p-8">
          <div>
            <h2 className="font-display text-2xl tracking-tight">{t("looks.ctaTitle")}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{t("looks.ctaBody")}</p>
          </div>
          <Button asChild className="mt-4 sm:mt-0">
            <Link to="/book">
              {t("nav.book")}
              <ArrowRight />
            </Link>
          </Button>
        </div>
      </main>
    </SiteShell>
  );
}
