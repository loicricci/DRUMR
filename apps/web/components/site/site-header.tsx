import Link from "next/link";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "@/components/site/external-link";
import { Logo } from "@/components/site/logo";
import { MobileMenu } from "@/components/site/mobile-menu";
import { ThemeSwitch } from "@/components/site/theme-switch";
import { GLOSSARY_LINK, KIT_LINK } from "@/lib/content";

// Shared header on every page and state (FR-001, FR-002). Dark on every page (UXD-15).
// Since specs/005-landing the links are the three gates and the Ideation Kit repository.
export function SiteHeader() {
  return (
    <header className="on-dark sticky top-0 z-50 border-b border-border/60">
      <div className="relative mx-auto flex h-header max-w-page items-center justify-between gap-4 px-5">
        <Link href="/" aria-label="DrumR home" className="rounded-sm">
          <Logo />
        </Link>

        <div className="flex items-center gap-7">
          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex items-center gap-7 text-sm text-muted-foreground">
              <li>
                <Link href={GLOSSARY_LINK.href} className="rounded-sm py-2 hover:text-foreground">
                  {GLOSSARY_LINK.label}
                </Link>
              </li>
              <li>
                <ExternalLink
                  href={KIT_LINK.href}
                  className="inline-flex items-center gap-1 rounded-sm py-2 hover:text-foreground"
                >
                  {KIT_LINK.label}
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </ExternalLink>
              </li>
            </ul>
          </nav>
          <div className="hidden md:block">
            <ThemeSwitch />
          </div>

          <MobileMenu>
            <nav aria-label="Main">
              <ul>
                <li className="border-b border-border">
                  <Link
                    href={GLOSSARY_LINK.href}
                    className="flex items-center justify-between py-4 text-lg font-semibold text-foreground"
                  >
                    {GLOSSARY_LINK.label}
                    <ChevronRight className="size-5 text-muted-foreground" aria-hidden="true" />
                  </Link>
                </li>
              </ul>
            </nav>
            <div className="flex items-center justify-between py-6">
              <span className="text-sm text-muted-foreground">Theme</span>
              <ThemeSwitch labels />
            </div>
            <Button asChild className="w-full">
              <ExternalLink href={KIT_LINK.href}>
                {KIT_LINK.label}
                <ArrowUpRight aria-hidden="true" />
              </ExternalLink>
            </Button>
          </MobileMenu>
        </div>
      </div>
    </header>
  );
}
