import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, House } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatePanel } from "@/components/site/state-panel";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page does not exist or has moved.",
};

// Branded 404 (FR-041).
export default function NotFound() {
  return (
    <StatePanel
      eyebrow="404"
      title="Page not found"
      message="This page does not exist or has moved."
    >
      <Button asChild>
        <Link href="/">
          Back to home
          <House aria-hidden="true" />
        </Link>
      </Button>
      <Button asChild variant="outline">
        <Link href="/#kits">
          <ArrowRight aria-hidden="true" />
          Get the kits
        </Link>
      </Button>
    </StatePanel>
  );
}
