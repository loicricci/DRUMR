import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/site/logo";
import { MobileMenu } from "@/components/site/mobile-menu";
import { ThemeSwitch } from "@/components/site/theme-switch";
import { homeSections } from "@/lib/content";

// Shared header on every page and state (FR-001, FR-002). Dark on every page (UXD-15).
export function SiteHeader() {
  return (
    <header className="on-dark sticky top-0 z-50 border-b border-border/60">
      <div className="relative mx-auto flex h-header max-w-page items-center justify-between gap-4 px-5">
        <Link href="/" aria-label="DrumR home" className="rounded-sm">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-7 text-sm text-muted-foreground">
            {homeSections.map((section) => (
              <li key={section.id}>
                <Link
                  href={`/#${section.id}`}
                  className="rounded-sm py-2 hover:text-foreground"
                >
                  {section.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden md:block">
            <ThemeSwitch />
          </div>
          <Button asChild size="sm" className="hidden md:inline-flex">
            <Link href="/#kits">Get the kits</Link>
          </Button>

          <MobileMenu>
            <nav aria-label="Main">
              <ul>
                {[
                  ...homeSections.map((section) => ({
                    href: `/#${section.id}`,
                    label: section.label,
                  })),
                  { href: "/glossary", label: "The three gates" },
                ].map((item) => (
                  <li key={item.href} className="border-b border-border">
                    <Link
                      href={item.href}
                      className="flex items-center justify-between py-4 text-lg font-semibold text-foreground"
                    >
                      {item.label}
                      <ChevronRight
                        className="size-5 text-muted-foreground"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="flex items-center justify-between py-6">
              <span className="text-sm text-muted-foreground">Theme</span>
              <ThemeSwitch labels />
            </div>
            <Button asChild className="w-full">
              <Link href="/#kits">
                Get the kits
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </MobileMenu>
        </div>
      </div>
    </header>
  );
}
