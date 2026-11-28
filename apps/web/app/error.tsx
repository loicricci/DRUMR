"use client";

import { useEffect } from "react";
import Link from "next/link";
import { House, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatePanel } from "@/components/site/state-panel";

// Branded error state (FR-042). The raw error message is not shown.
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <StatePanel
      title="Something went wrong"
      message="This page could not load. Try again, or go back to the home page."
    >
      <Button type="button" onClick={reset}>
        <RotateCcw aria-hidden="true" />
        Try again
      </Button>
      <Button asChild variant="outline">
        <Link href="/">
          <House aria-hidden="true" />
          Back to home
        </Link>
      </Button>
    </StatePanel>
  );
}
