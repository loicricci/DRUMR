"use client";

import { useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";

// Mobile menu (FR-003, UXD-09). It is a native <details> disclosure, so it
// opens and closes without JavaScript. With JavaScript, Escape closes it and
// returns focus to the button, and picking a link closes it.
export function MobileMenu({ children }: { children: React.ReactNode }) {
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const summaryRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const details = detailsRef.current;
    if (!details) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && details?.open) {
        details.open = false;
        summaryRef.current?.focus();
      }
    }
    function onClick(event: MouseEvent) {
      const target = event.target as HTMLElement | null;
      if (target?.closest("a")) details!.open = false;
    }

    document.addEventListener("keydown", onKeyDown);
    details.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      details.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <details ref={detailsRef} className="group md:hidden">
      <summary
        ref={summaryRef}
        aria-label="Menu"
        className="flex size-11 items-center justify-center rounded-md text-foreground"
      >
        <Menu className="size-6 group-open:hidden" aria-hidden="true" />
        <X className="hidden size-6 group-open:block" aria-hidden="true" />
      </summary>
      <div className="absolute inset-x-0 top-header max-h-[calc(100dvh-var(--spacing-header))] overflow-y-auto border-b border-border bg-background px-5 pt-2 pb-8 shadow-raise">
        {children}
      </div>
    </details>
  );
}
