"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { fetchProjects, SHEET_URL } from "@/lib/fetchData";
import { Project } from "@/types/project";

const Projects = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading"
  );

  useEffect(() => {
    const load = async () => {
      try {
        const data = await fetchProjects();
        setProjects(data);
        setStatus("ready");
      } catch (error) {
        console.error("Failed to fetch projects", error);
        setStatus("error");
      }
    };

    load();
  }, []);

  return (
    <section id="projects" className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-wideish text-ink/60">
            Projects
          </p>
          <h2 className="font-display text-3xl sm:text-4xl">Recent Work</h2>
        </div>
      </div>

      {status === "loading" && (
        <p className="text-sm text-ink/60">Loading projects from Google Sheets…</p>
      )}

      {status === "error" && (
        <p className="text-sm text-red-600">
          Google Sheets fetch failed. Periksa koneksi atau izin akses sheet publik.
        </p>
      )}

      {status === "ready" && projects.length === 0 && (
        <p className="text-sm text-ink/60">Belum ada project di sheet.</p>
      )}

      {projects.length > 0 && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, idx) => (
            <article
              key={`${project.title}-${idx}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-stroke bg-white shadow-card transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative h-52 w-full overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-accent px-3 py-1 text-xs font-semibold uppercase tracking-wideish text-black">
                  {project.tags[0] ?? "Featured"}
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-3 p-5">
                <h3 className="font-display text-xl leading-tight">{project.title}</h3>
                <p className="flex-1 text-sm text-ink/80">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-stroke px-3 py-1 text-xs font-semibold uppercase tracking-wideish text-ink/70"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};

export default Projects;
