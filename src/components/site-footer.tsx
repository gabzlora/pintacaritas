import { Link } from "@/lib/link";
import { Logo } from "@/components/mark";
import {
  SITE_DOMAIN,
  SITE_TAGLINE,
  STUDIO_EMAIL,
  WHATSAPP_DISPLAY,
  WHATSAPP_HREF,
} from "@/lib/catalog";
import { useT } from "@/lib/i18n";

export function SiteFooter() {
  const { t } = useT();
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="space-y-4">
          <div className="inline-flex rounded-full bg-cream p-2">
            <Logo className="h-40" />
          </div>
          <p className="font-display text-lg tracking-tight text-sun">{SITE_TAGLINE}</p>
          <p className="max-w-sm text-sm leading-relaxed text-ink-foreground/80">
            {t("footer.body")}
          </p>
          <p className="text-sm text-ink-foreground/60">{SITE_DOMAIN}</p>
        </div>
        <div className="space-y-3 text-sm">
          <p className="text-xs font-bold tracking-eyebrow text-ink-foreground/55 uppercase">
            {t("footer.visit")}
          </p>
          <Link to="/looks" className="block hover:text-sun">
            {t("nav.looks")}
          </Link>
          <Link to="/looks" hash="globos" className="block hover:text-sun">
            {t("nav.balloons")}
          </Link>
          <Link to="/book" className="block hover:text-sun">
            {t("nav.book")}
          </Link>
          <Link to="/requests" className="block hover:text-sun">
            {t("nav.requests")}
          </Link>
        </div>
        <div className="space-y-3 text-sm">
          <p className="text-xs font-bold tracking-eyebrow text-ink-foreground/55 uppercase">
            {t("footer.studio")}
          </p>
          <p>Bávaro, Punta Cana</p>
          <a href={`mailto:${STUDIO_EMAIL}`} className="block hover:text-sun">
            {STUDIO_EMAIL}
          </a>
          <a href={WHATSAPP_HREF} className="block hover:text-sun">
            WhatsApp {WHATSAPP_DISPLAY}
          </a>
          <p className="text-ink-foreground/70">{t("footer.closed")}</p>
        </div>
      </div>
      <div className="border-t border-ink-foreground/10">
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs text-ink-foreground/50 sm:px-6">
          {t("footer.legal", { email: STUDIO_EMAIL })}
        </p>
      </div>
    </footer>
  );
}
