import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/site/logo";
import {
  COMPANY,
  COMPANY_URL,
  CONTACT_EMAIL,
  SITE_NAME,
  SITE_TAGLINE,
} from "@/lib/content";

const columns: { heading: string; links: { href: string; label: string }[] }[] = [
  {
    heading: "Product",
    links: [
      { href: "/", label: "Home" },
      { href: "/#kits", label: "Get the kits" },
      { href: "/glossary", label: "The three gates" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { href: "/privacy", label: "Privacy" },
      { href: "/terms", label: "Terms" },
    ],
  },
];

const linkClass =
  "inline-flex min-h-6 items-center rounded-sm text-sm text-muted-foreground hover:text-foreground";

// Shared footer on every page and state (FR-001, FR-004). Dark on every page (UXD-15).
export function SiteFooter() {
  return (
    <footer className="on-dark border-t border-border">
      <div className="mx-auto max-w-page px-5 py-16">
        <div className="flex flex-col gap-12 md:flex-row md:justify-between">
          <div className="max-w-xs">
            <Logo />
            <p className="mt-4 text-sm text-muted-foreground">{SITE_TAGLINE}</p>
          </div>

          <div className="flex flex-wrap gap-x-16 gap-y-10">
            {columns.map((column) => (
              <nav key={column.heading} aria-label={column.heading}>
                <p className="text-xs font-semibold text-foreground">
                  {column.heading}
                </p>
                <ul className="mt-3 space-y-2">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className={linkClass}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
            <div>
              <p className="text-xs font-semibold text-foreground">Contact</p>
              <p className="mt-3">
                <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
                  {CONTACT_EMAIL}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} {SITE_NAME}
          </p>
          <a
            href={COMPANY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-6 items-center gap-1 rounded-sm text-xs text-foreground hover:text-accent"
          >
            A {COMPANY} solution
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
