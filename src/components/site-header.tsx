import { Link } from "@/lib/link";
import { Logo } from "@/components/mark";
import { LanguageSwitch } from "@/components/language-switch";
import { Button } from "@/components/ui/button";
import { useT } from "@/lib/i18n";

export function SiteHeader() {
  const { t } = useT();
  const nav = [
    { to: "/looks" as const, label: t("nav.looks") },
    { to: "/looks" as const, hash: "globos", label: t("nav.balloons") },
    { to: "/book" as const, label: t("nav.dates") },
    { to: "/requests" as const, label: t("nav.requests") },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex min-h-24 max-w-6xl items-center justify-between gap-3 px-3 py-1.5 sm:px-6">
        <Link
          to="/"
          className="flex size-[5.5rem] shrink-0 overflow-hidden rounded-full sm:size-24"
        >
          <Logo className="size-full object-cover" />
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-semibold text-muted-foreground md:flex">
          {nav.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              hash={"hash" in item ? item.hash : undefined}
              className="transition-colors duration-150 hover:text-primary"
              activeProps={{ className: "text-primary" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <LanguageSwitch />
          <Button asChild size="sm">
            <Link to="/book">{t("nav.book")}</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
