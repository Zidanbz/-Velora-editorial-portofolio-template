"use client";

import Image from "next/image";

type AboutProps = {
  sectionLabel?: string;
  title?: string;
  body?: string;
  pills?: string[];
  image?: string;
};

const About = ({
  sectionLabel = "About",
  title = "Blending design systems with editorial clarity.",
  body = "I specialize in crafting responsive, performant interfaces for modern product teams. Every layout is built mobile-first, with measured spacing, crisp typography, and accessible patterns that mirror a magazine spread.",
  pills = ["Design Systems", "Web Animation", "CMS Ready", "Accessibility"],
  image = "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1000&q=80",
}: AboutProps) => {
  return (
    <section
      id="about"
      className="grid gap-8 rounded-2xl border border-stroke bg-white p-6 sm:p-10 shadow-card md:grid-cols-2 md:items-center"
    >
      <div className="space-y-4">
        <p className="text-xs uppercase tracking-wideish text-ink/60">
          {sectionLabel}
        </p>
        <h2 className="font-display text-3xl leading-tight sm:text-4xl">
          {title}
        </h2>
        <p className="text-ink/80">{body}</p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {pills.map((item) => (
            <div
              key={item}
              className="flex items-center gap-2 rounded-lg bg-muted px-3 py-2 text-sm font-medium text-ink/80"
            >
              <span className="h-2 w-2 rounded-full bg-accent" />
              {item}
            </div>
          ))}
        </div>
      </div>
      <div className="relative h-80 w-full overflow-hidden rounded-2xl border border-stroke bg-muted">
        <Image
          src={image}
          alt="Portrait placeholder"
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
          priority
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
      </div>
    </section>
  );
};

export default About;
