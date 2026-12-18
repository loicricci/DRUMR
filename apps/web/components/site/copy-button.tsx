"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

// Copy button (FR-014, UXD-04). Copies exactly `text`, shows "Copied" with a
// check for 2 seconds and announces it in a polite live region.
export function CopyButton({
  text,
  label,
  className,
  bare,
}: {
  text: string;
  /** What is being copied, for the accessible name: "Copy <label>". */
  label: string;
  className?: string;
  /** Text-only button styled by its className alone, with the idle and done labels given here. */
  bare?: { idle: string; done: string };
}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      return;
    }
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  }

  if (bare) {
    return (
      <>
        <button
          type="button"
          onClick={copy}
          aria-label={copied ? undefined : `${bare.idle} ${label}`}
          className={cn(className, copied && "is-done")}
        >
          {copied ? bare.done : bare.idle}
        </button>
        <span role="status" aria-live="polite" className="sr-only">
          {copied ? `Copied ${text} to the clipboard` : ""}
        </span>
      </>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? undefined : `Copy ${label}`}
        className={cn(
          "inline-flex h-9 shrink-0 cursor-pointer items-center gap-2 rounded-pill border border-border bg-background px-3 text-sm text-foreground hover:border-accent",
          copied && "border-accent text-accent",
          className
        )}
      >
        {copied ? (
          <Check className="size-4 animate-pop" aria-hidden="true" />
        ) : (
          <Copy className="size-4" aria-hidden="true" />
        )}
        {copied ? "Copied" : "Copy"}
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? `Copied ${text} to the clipboard` : ""}
      </span>
    </>
  );
}
