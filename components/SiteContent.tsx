"use client";

import { useEffect, useMemo, useState } from "react";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Services from "@/components/Services";
import CaseStudy from "@/components/CaseStudy";
import Contact from "@/components/Contact";
import { fetchCopy } from "@/lib/fetchData";
import { CopyMap } from "@/types/copy";

const fallbackCopy: CopyMap = {
  "hero.kicker": "",
  "hero.name": "Alex Rivera",
  "hero.role": "Frontend Developer",
  "hero.pitch":
    "Frontend developer crafting responsive, editorial-inspired digital experiences with clarity, performance, and modern design systems.",
  "hero.location": "Based in Anywhere",
  "hero.cta_primary_text": "View Projects",
  "hero.cta_primary_href": "#projects",
  "hero.cta_secondary_text": "Book a Call",
  "hero.cta_secondary_href": "#contact",

  "about.section": "About",
  "about.title": "Blending design systems with editorial clarity.",
  "about.body":
    "I specialize in crafting responsive, performant interfaces for modern product teams. Every layout is built mobile-first, with measured spacing, crisp typography, and accessible patterns that mirror a magazine spread.",
  "about.pills": "Design Systems, Web Animation, CMS Ready, Accessibility",
  "about.image": "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1000&q=80",

  "services.section": "Services",
  "services.title": "What I Deliver",
  "services.items":
    "UI Architecture::Design systems, tokens, and reusable patterns.|Web Animation::Micro-interactions that stay performant.|Content Design::Editorial tone, UX writing, and clarity.|Optimization::Core Web Vitals and accessibility-first builds.",

  "case.badge": "Case Study",
  "case.section": "Featured",
  "case.title": "Redesigning an analytics platform for clarity.",
  "case.body":
    "We repositioned a dense SaaS dashboard into a narrative flow: key metrics first, guided story blocks, and decisive calls-to-action. The result is a calmer, more confident reading experience.",
  "case.metrics": "Engagement::25.7%|Bounce Rate::-18%|Ship Time::4 weeks",
  "case.bullets":
    "Problem: Overflowing data made the story unclear.|Solution: Editorial grid with clear hierarchy and accent dividers.|Result: Faster decisions, with engagement up 25.7%.",
  "case.image": "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1400&q=80",

  "contact.section": "Contact",
  "contact.title": "Let's build your next launch.",
  "contact.body": "Reach out with a brief, a Loom, or a draft. I reply within 24 hours on weekdays.",
  "contact.whatsapp_text": "WhatsApp",
  "contact.email_text": "Email Me",
  "contact.whatsapp_url": "https://wa.me/6281234567890",
  "contact.email_url": "mailto:hello@example.com",
};

const useCopy = () => {
  const [copy, setCopy] = useState<CopyMap>({});
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    const load = async () => {
      const remote = await fetchCopy();
      if (Object.keys(remote).length) {
        setCopy(remote);
        setStatus("ready");
        return;
      }
      setStatus("ready");
    };
    load().catch(() => setStatus("error"));
  }, []);

  return { copy, status };
};

const copyVal = (copy: CopyMap, key: string) => copy[key] ?? fallbackCopy[key] ?? "";

const copyList = (copy: CopyMap, key: string) =>
  (copy[key] ?? fallbackCopy[key] ?? "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

const copyServices = (copy: CopyMap) => {
  const raw = copy["services.items"] ?? fallbackCopy["services.items"] ?? "";
  return raw
    .split("|")
    .map((pair) => {
      const [title, description] = pair.split("::");
      if (!title) return null;
      return { title: title.trim(), description: (description ?? "").trim() };
    })
    .filter(Boolean) as { title: string; description: string }[];
};

const copyMetrics = (copy: CopyMap) => {
  const raw = copy["case.metrics"] ?? fallbackCopy["case.metrics"] ?? "";
  return raw
    .split("|")
    .map((pair) => {
      const [label, value] = pair.split("::");
      if (!label) return null;
      return { label: label.trim(), value: (value ?? "").trim() };
    })
    .filter(Boolean) as { label: string; value: string }[];
};

const copyBullets = (copy: CopyMap) =>
  (copy["case.bullets"] ?? fallbackCopy["case.bullets"] ?? "")
    .split("|")
    .map((item) => item.trim())
    .filter(Boolean);

const SiteContent = () => {
  const { copy, status } = useCopy();

  const services = useMemo(() => copyServices(copy), [copy]);
  const metrics = useMemo(() => copyMetrics(copy), [copy]);
  const bullets = useMemo(() => copyBullets(copy), [copy]);
  const aboutPills = useMemo(() => copyList(copy, "about.pills"), [copy]);

  if (status === "loading") {
    return (
      <main className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 sm:gap-10 sm:px-6 sm:py-16 lg:px-0">
        <p className="text-sm text-ink/60">Memuat konten…</p>
      </main>
    );
  }

  if (status === "error") {
    return (
      <main className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 sm:gap-10 sm:px-6 sm:py-16 lg:px-0">
        <p className="text-sm text-red-600">
          Gagal memuat konten dari Google Sheets. Periksa koneksi atau izin akses sheet publik.
        </p>
      </main>
    );
  }

  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 sm:gap-10 sm:px-6 sm:py-16 lg:px-0">

      <Hero
        kicker={copyVal(copy, "hero.kicker")}
        name={copyVal(copy, "hero.name")}
        role={copyVal(copy, "hero.role")}
        pitch={copyVal(copy, "hero.pitch")}
        location={copyVal(copy, "hero.location")}
        ctaPrimaryText={copyVal(copy, "hero.cta_primary_text")}
        ctaPrimaryHref={copyVal(copy, "hero.cta_primary_href")}
        ctaSecondaryText={copyVal(copy, "hero.cta_secondary_text")}
        ctaSecondaryHref={copyVal(copy, "hero.cta_secondary_href")}
      />

      <About
        sectionLabel={copyVal(copy, "about.section")}
        title={copyVal(copy, "about.title")}
        body={copyVal(copy, "about.body")}
        pills={aboutPills}
        image={copyVal(copy, "about.image")}
      />

      <Projects />

      <Services
        sectionLabel={copyVal(copy, "services.section")}
        title={copyVal(copy, "services.title")}
        services={services}
      />

      <CaseStudy
        badge={copyVal(copy, "case.badge")}
        sectionLabel={copyVal(copy, "case.section")}
        title={copyVal(copy, "case.title")}
        body={copyVal(copy, "case.body")}
        metrics={metrics}
        bullets={bullets}
        image={copyVal(copy, "case.image")}
      />

      <Contact
        sectionLabel={copyVal(copy, "contact.section")}
        title={copyVal(copy, "contact.title")}
        body={copyVal(copy, "contact.body")}
        whatsappText={copyVal(copy, "contact.whatsapp_text")}
        emailText={copyVal(copy, "contact.email_text")}
        whatsappUrl={copyVal(copy, "contact.whatsapp_url")}
        emailUrl={copyVal(copy, "contact.email_url")}
      />
    </main>
  );
};

export default SiteContent;
