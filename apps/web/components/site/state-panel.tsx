import { BrandImage } from "@/components/site/brand-image";

// Dark, centred panel shared by the 404 and error states (FR-041, FR-042, UXD-15).
export function StatePanel({
  eyebrow,
  title,
  message,
  children,
}: {
  eyebrow?: string;
  title: string;
  message: string;
  children: React.ReactNode;
}) {
  return (
    <section
      aria-labelledby="state-title"
      className="on-dark panel-glow flex min-h-[70dvh] items-center"
    >
      <div className="mx-auto flex max-w-page flex-col items-center px-5 py-20 text-center">
        <BrandImage
          name="hero-orbit"
          sizes="288px"
          priority
          className="h-32 w-72 max-w-full rounded-xl"
        />
        {eyebrow && (
          <p
            className="mt-6 text-stat font-semibold tracking-[-0.03em] text-accent md:text-[7.5rem]"
            aria-hidden="true"
          >
            {eyebrow}
          </p>
        )}
        <h1
          id="state-title"
          className="mt-4 text-2xl tracking-[-0.025em] md:text-3xl"
        >
          {title}
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">{message}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">{children}</div>
      </div>
    </section>
  );
}
