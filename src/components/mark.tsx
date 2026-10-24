import { cn } from "@/lib/utils";
import { SITE_NAME } from "@/lib/catalog";

export function Logo({
  className,
  alt = SITE_NAME,
}: {
  className?: string;
  alt?: string;
}) {
  return (
    <img
      src="/images/logo.png"
      alt={alt}
      className={cn("logo h-16 w-auto object-contain", className)}
    />
  );
}

/** Compact circular crop of the lockup for tight chrome. */
export function Mark({ className }: { className?: string }) {
  return <Logo className={cn("h-12", className)} />;
}
