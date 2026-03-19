"use client";

import Image from "next/image";

type Metric = { label: string; value: string };

type CaseStudyProps = {
  badge?: string;
  sectionLabel?: string;
  title?: string;
  body?: string;
  metrics?: Metric[];
  bullets?: string[];
  image?: string;
};

const CaseStudy = ({
  badge = "Case Study",
  sectionLabel = "Featured",
  title = "Redesigning an analytics platform for clarity.",
  body =
    "We repositioned a dense SaaS dashboard into a narrative flow: key metrics first, guided story blocks, and decisive calls-to-action. The result is a calmer, more confident reading experience.",
  metrics = [
    { label: "Engagement", value: "25.7%" },
    { label: "Bounce Rate", value: "-18%" },
    { label: "Ship Time", value: "4 weeks" },
  ],
  bullets = [
    "Problem: Overflowing data made the story unclear.",
    "Solution: Editorial grid with clear hierarchy and accent dividers.",
    "Result: Faster decisions, with engagement up 25.7%.",
  ],
  image =
    "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1400&q=80",
}: CaseStudyProps) => {
  return (
    <section className="grid gap-6 rounded-2xl border border-stroke bg-white p-6 sm:p-10 shadow-card md:grid-cols-[1.15fr_1fr] md:items-center">
      <div className="relative h-80 w-full overflow-hidden rounded-xl border border-stroke bg-muted md:h-[420px]">
        <Image
          src={image}
          alt="Case study visual"
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 55vw"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />
        <div className="absolute left-5 top-5 rounded-full bg-accent px-4 py-2 text-xs font-semibold uppercase tracking-wideish text-black">
          {badge}
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <p className="text-xs uppercase tracking-wideish text-ink/60">{sectionLabel}</p>
        <h2 className="font-display text-3xl sm:text-4xl">{title}</h2>
        <p className="text-ink/80">{body}</p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-lg border border-stroke bg-muted px-4 py-3"
            >
              <p className="text-xs uppercase tracking-wideish text-ink/60">
                {metric.label}
              </p>
              <p className="font-display text-2xl">{metric.value}</p>
            </div>
          ))}
        </div>
        <div className="grid gap-2">
          {bullets.map((line) => (
            <p key={line} className="text-sm text-ink/70">
              {line}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudy;
