import { useSearchParams } from "react-router-dom";
import { BookingWizard } from "@/components/booking-wizard";
import { SiteShell } from "@/components/site-shell";
import { STUDIO_EMAIL } from "@/lib/catalog";
import { useT } from "@/lib/i18n";

export default function BookPage() {
  const [params] = useSearchParams();
  const packageId = params.get("package") ?? undefined;
  const date = params.get("date") ?? undefined;
  const { t } = useT();
  return (
    <SiteShell>
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <p className="text-xs font-medium tracking-eyebrow text-primary uppercase">
          {t("book.kicker")}
        </p>
        <h1 className="mt-2 max-w-xl font-display text-4xl tracking-tight sm:text-5xl">
          {t("book.title")}
        </h1>
        <p className="mt-4 max-w-xl text-muted-foreground">
          {t("book.body", { email: STUDIO_EMAIL })}
        </p>
        <div className="mt-10">
          <BookingWizard initialDate={date} initialPackage={packageId} />
        </div>
      </main>
    </SiteShell>
  );
}
