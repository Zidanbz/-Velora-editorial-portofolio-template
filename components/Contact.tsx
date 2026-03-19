"use client";

type ContactProps = {
  sectionLabel?: string;
  title?: string;
  body?: string;
  whatsappUrl?: string;
  emailUrl?: string;
  whatsappText?: string;
  emailText?: string;
};

const Contact = ({
  sectionLabel = "Contact",
  title = "Let's build your next launch.",
  body = "Reach out with a brief, a Loom, or a draft. I reply within 24 hours on weekdays.",
  whatsappUrl = "https://wa.me/6281234567890",
  emailUrl = "mailto:hello@example.com",
  whatsappText = "WhatsApp",
  emailText = "Email Me",
}: ContactProps) => {
  return (
    <section
      id="contact"
      className="rounded-2xl border border-stroke bg-ink px-6 py-8 text-white shadow-card sm:px-10"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-wideish text-white/70">
            {sectionLabel}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl">{title}</h2>
          <p className="max-w-xl text-sm text-white/80">{body}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href={whatsappUrl}
            className="inline-flex h-11 items-center justify-center rounded-full bg-accent px-6 text-sm font-semibold uppercase tracking-wideish text-black transition hover:-translate-y-0.5 hover:shadow-card"
          >
            {whatsappText}
          </a>
          <a
            href={emailUrl}
            className="inline-flex h-11 items-center justify-center rounded-full border border-white/30 px-6 text-sm font-semibold uppercase tracking-wideish text-white transition hover:-translate-y-0.5 hover:bg-white hover:text-black"
          >
            {emailText}
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
