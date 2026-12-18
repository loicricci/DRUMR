import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ExternalLink } from "@/components/site/external-link";
import { Logo } from "@/components/site/logo";
import {
  COMPANY,
  COMPANY_URL,
  CONTACT_EMAIL,
  GLOSSARY_LINK,
  KIT_LINK,
  SITE_BRAND_LINE,
  SITE_NAME,
  SITE_TAGLINE,
} from "@/lib/content";

const columns: {
  heading: string;
  links: { href: string; label: string; external?: boolean }[];
}[] = [
  {
    heading: "Product",
    links: [
      { href: "/", label: "Home" },
      { ...KIT_LINK, external: true },
      GLOSSARY_LINK,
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
  "inline-flex min-h-6 items-center rounded-sm text-sm text-muted-foreground hover:text-accent";

// Shared footer on every page and state (FR-001, FR-004; 005 FR-019). Dark on every page (UXD-15).
export function SiteFooter() {
  return (
    <footer className="on-dark border-t border-border">
      <div className="mx-auto max-w-page px-5 pt-16 pb-8">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <Logo />
            <p className="mt-3 text-sm font-semibold">{SITE_BRAND_LINE}</p>
            <p className="mt-2 max-w-[300px] text-sm text-muted-foreground">{SITE_TAGLINE}</p>
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:flex sm:justify-between sm:gap-6">
            {columns.map((column) => (
              <nav key={column.heading} aria-label={column.heading}>
                <p className="text-xs leading-7 font-semibold text-foreground">{column.heading}</p>
                <ul className="mt-3 space-y-2">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      {link.external ? (
                        <ExternalLink href={link.href} className={linkClass}>
                          {link.label}
                        </ExternalLink>
                      ) : (
                        <Link href={link.href} className={linkClass}>
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
            <div className="col-span-2">
              <p className="text-xs leading-7 font-semibold text-foreground">Contact</p>
              <p className="mt-3">
                <a href={`mailto:${CONTACT_EMAIL}`} className={`${linkClass} break-all`}>
                  {CONTACT_EMAIL}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} {SITE_NAME}
          </p>
          <a
            href={COMPANY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-6 items-center gap-1 rounded-sm text-xs text-muted-foreground hover:text-accent"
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
