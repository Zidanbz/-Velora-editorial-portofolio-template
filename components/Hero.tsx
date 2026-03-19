"use client";

type HeroProps = {
  kicker?: string;
  name?: string;
  role?: string;
  pitch?: string;
  location?: string;
  ctaPrimaryText?: string;
  ctaPrimaryHref?: string;
  ctaSecondaryText?: string;
  ctaSecondaryHref?: string;
};

const Hero = ({
  kicker = "",
  name = "Alex Rivera",
  role = "Frontend Developer",
  pitch = "Frontend developer crafting responsive, editorial-inspired digital experiences with clarity, performance, and modern design systems.",
  location = "Based in Anywhere",
  ctaPrimaryText = "View Projects",
  ctaPrimaryHref = "#projects",
  ctaSecondaryText = "Book a Call",
  ctaSecondaryHref = "#contact",
}: HeroProps) => {
  return (
    <section className="relative overflow-hidden rounded-2xl border border-stroke bg-white p-6 sm:p-8 shadow-card">
      {/* Accent corner block for editorial feel */}
      <span className="pointer-events-none absolute -right-10 top-8 h-16 w-32 rotate-6 bg-accent/50 blur-xl" />
      <div className="flex flex-col gap-6">
        {kicker && (
          <p className="text-xs uppercase tracking-wideish text-ink/60">
            {kicker}
          </p>
        )}
        <div className="grid gap-4">
          <h1 className="font-display text-4xl leading-tight sm:text-5xl">
            {name}
          </h1>
          <p className="max-w-2xl text-lg text-ink/80 sm:text-xl">{pitch}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-white">
            {role}
          </span>
          <span className="rounded-full border border-stroke px-4 py-2 text-sm font-medium text-ink/80">
            {location}
          </span>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href={ctaPrimaryHref}
            className="inline-flex h-11 items-center justify-center rounded-full bg-accent px-6 text-sm font-semibold uppercase tracking-wideish text-black transition hover:-translate-y-0.5 hover:shadow-card"
          >
            {ctaPrimaryText}
          </a>
          <a
            href={ctaSecondaryHref}
            className="inline-flex h-11 items-center justify-center rounded-full border border-ink px-6 text-sm font-semibold uppercase tracking-wideish text-ink transition hover:-translate-y-0.5 hover:bg-ink hover:text-white"
          >
            {ctaSecondaryText}
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
