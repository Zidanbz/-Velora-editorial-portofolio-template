"use client";

type Service = {
  title: string;
  description: string;
};

type ServicesProps = {
  sectionLabel?: string;
  title?: string;
  services?: Service[];
};

const Services = ({
  sectionLabel = "Services",
  title = "What I Deliver",
  services = [
    {
      title: "UI Architecture",
      description: "Design systems, tokens, and reusable patterns.",
    },
    {
      title: "Web Animation",
      description: "Micro-interactions that stay performant.",
    },
    {
      title: "Content Design",
      description: "Editorial tone, UX writing, and clarity.",
    },
    {
      title: "Optimization",
      description: "Core Web Vitals and accessibility-first builds.",
    },
  ],
}: ServicesProps) => {
  return (
    <section className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-wideish text-ink/60">
            {sectionLabel}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl">{title}</h2>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {services.map((service) => (
          <div
            key={service.title}
            className="group flex h-full flex-col gap-2 rounded-2xl border border-stroke bg-white p-4 shadow-card transition hover:-translate-y-1 hover:shadow-lg"
          >
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-ink text-sm font-semibold text-white">
              ●
            </span>
            <h3 className="font-display text-lg leading-tight">{service.title}</h3>
            <p className="text-sm text-ink/70">{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
