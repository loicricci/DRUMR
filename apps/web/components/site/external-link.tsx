import { cn } from "@/lib/utils";

// Every external link opens in a new tab with rel="noopener noreferrer" (NFR-012)
// and tells screen-reader users so.
export function ExternalLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(className)}
    >
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
