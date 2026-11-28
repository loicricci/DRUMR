import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/legal/legal-page";
import { COMPANY, CONTACT_EMAIL } from "@/lib/content";

export const metadata: Metadata = {
  title: "Privacy policy",
  description:
    "The DrumR website collects no personal data. It sets no cookies, runs no analytics and has no accounts or forms.",
  alternates: { canonical: "/privacy" },
};

const mail = (
  <a
    href={`mailto:${CONTACT_EMAIL}`}
    className="rounded-sm font-semibold text-accent underline-offset-4 hover:underline"
  >
    {CONTACT_EMAIL}
  </a>
);

// Rewritten for a static site with no data collection (FR-038, D-014).
const sections: LegalSection[] = [
  {
    heading: "Who we are",
    body: (
      <p>
        DrumR is published by {COMPANY}. This policy covers this website only,
        not the kits you run on your own machine.
      </p>
    ),
  },
  {
    heading: "What we collect",
    body: (
      <p>
        Nothing. The site has no forms, no accounts and no sign-up, and it does
        not ask for your name or email address.
      </p>
    ),
  },
  {
    heading: "Cookies and local storage",
    body: (
      <p>
        The site sets no cookies. If you pick a Light or Night theme, that
        choice is kept in your browser&apos;s local storage and never leaves
        your device. You can clear it at any time from your browser settings.
      </p>
    ),
  },
  {
    heading: "Analytics",
    body: (
      <p>
        The site runs no analytics and loads nothing from third-party domains.
        Fonts and images are served from this site.
      </p>
    ),
  },
  {
    heading: "Links to GitHub",
    body: (
      <p>
        The kit links open GitHub. GitHub&apos;s own privacy policy covers what
        happens there. The kits themselves run on your machine, inside Claude
        Code, and this site never sees what you do with them.
      </p>
    ),
  },
  {
    heading: "Changes",
    body: (
      <p>
        If this policy changes, the &ldquo;Last updated&rdquo; date at the top
        changes too.
      </p>
    ),
  },
  {
    heading: "Contact",
    body: <p>Questions about this policy: {mail}.</p>,
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      summary={
        <p>
          This site collects no personal data. It sets no cookies, runs no
          analytics and has no accounts or forms.
        </p>
      }
      sections={sections}
    />
  );
}
