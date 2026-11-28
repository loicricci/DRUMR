import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/legal/legal-page";
import { COMPANY, CONTACT_EMAIL } from "@/lib/content";

export const metadata: Metadata = {
  title: "Terms of use",
  description:
    "The terms for using the DrumR website, an informational site published by Perceptron Labs.",
  alternates: { canonical: "/terms" },
};

const mail = (
  <a
    href={`mailto:${CONTACT_EMAIL}`}
    className="rounded-sm font-semibold text-accent underline-offset-4 hover:underline"
  >
    {CONTACT_EMAIL}
  </a>
);

// Rewritten for an informational static site (FR-039, D-014).
const sections: LegalSection[] = [
  {
    heading: "About these terms",
    body: (
      <p>
        These terms cover your use of the DrumR website, published by {COMPANY}{" "}
        (&ldquo;we&rdquo;). By using the site, you agree to them. If you do not
        agree, please do not use the site.
      </p>
    ),
  },
  {
    heading: "What the site is",
    body: (
      <p>
        The site explains the DrumR method and links to the DrumR kits on
        GitHub. It is informational only. It has no accounts, does not store
        anything you write and does not sell anything.
      </p>
    ),
  },
  {
    heading: "The kits and their licences",
    body: (
      <>
        <p>
          The kits are separate open source projects hosted on GitHub. Each kit
          is licensed under the licence in its own repository, and that licence
          governs how you may use, copy, change and share it. These terms do not
          change or replace it.
        </p>
        <p>
          The kits run on your machine inside Claude Code. You are responsible
          for how you use them, for your own Claude Code account and usage, and
          for checking what they produce before you rely on it.
        </p>
      </>
    ),
  },
  {
    heading: "AI-generated output",
    body: (
      <p>
        The kits use AI models to research, score and write. Their output can be
        incomplete or wrong. It is a starting point for your own judgement, not
        professional, financial or legal advice.
      </p>
    ),
  },
  {
    heading: "Site content and brand",
    body: (
      <p>
        The text, design and the DrumR name and logo on this site belong to{" "}
        {COMPANY}. You may link to the site and quote it with a credit. The
        kits&apos; code is covered by their own licences, as described above.
      </p>
    ),
  },
  {
    heading: "Links to other sites",
    body: (
      <p>
        The site links to GitHub and to other websites. We do not control them,
        and their own terms and policies apply when you visit them.
      </p>
    ),
  },
  {
    heading: "No warranty",
    body: (
      <p>
        The site is provided &ldquo;as is&rdquo;. We try to keep it accurate and
        available, but we do not guarantee that it is complete, current or
        always online.
      </p>
    ),
  },
  {
    heading: "Limitation of liability",
    body: (
      <p>
        To the extent the law allows, {COMPANY} is not liable for any indirect
        or consequential loss arising from your use of the site or from
        decisions you make based on it.
      </p>
    ),
  },
  {
    heading: "Changes",
    body: (
      <p>
        We may update these terms. When we do, the &ldquo;Last updated&rdquo;
        date at the top changes too.
      </p>
    ),
  },
  {
    heading: "Contact",
    body: <p>Questions about these terms: {mail}.</p>,
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of use"
      summary={
        <p>
          This is an informational site with no accounts and no stored content.
          Each kit is licensed under the licence in its own repository.
        </p>
      }
      sections={sections}
    />
  );
}
