import { useT, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const OPTIONS: { id: Locale; label: string }[] = [
  { id: "es", label: "ES" },
  { id: "en", label: "EN" },
];

export function LanguageSwitch() {
  const { locale, setLocale, t } = useT();
  return (
    <div
      role="group"
      aria-label={t("lang.label")}
      className="flex overflow-hidden rounded-full border border-border bg-card"
    >
      {OPTIONS.map((option) => (
        <button
          key={option.id}
          type="button"
          onClick={() => setLocale(option.id)}
          aria-pressed={locale === option.id}
          className={cn(
            "h-9 min-w-11 px-2.5 text-xs font-bold tracking-wide transition-colors duration-150",
            locale === option.id
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
