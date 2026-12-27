import { RequestList } from "@/components/booking-wizard";
import { SiteShell } from "@/components/site-shell";
import { STUDIO_EMAIL } from "@/lib/catalog";
import { useT } from "@/lib/i18n";

export default function RequestsPage() {
  const { t } = useT();
  return (
    <SiteShell>
      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
        <p className="text-xs font-medium tracking-eyebrow text-primary uppercase">
          {t("requests.kicker")}
        </p>
        <h1 className="mt-2 font-display text-4xl tracking-tight sm:text-5xl">
          {t("requests.title")}
        </h1>
        <p className="mt-4 text-muted-foreground">{t("requests.body", { email: STUDIO_EMAIL })}</p>
        <div className="mt-10">
          <RequestList />
        </div>
      </main>
    </SiteShell>
  );
}
