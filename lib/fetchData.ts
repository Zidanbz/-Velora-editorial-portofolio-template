import { Project } from "@/types/project";
import { CopyMap } from "@/types/copy";

// Update these with your own sheet id / tab name. The example uses the default "Sheet1" tab.
const SHEET_ID = "1GbRugCJAkxtvRl2G9KXMBX9FbSXe51wnvoSIKAY6tQk";
const SHEET_PROJECTS_TAB = "projects";
const SHEET_COPY_TAB = "copy";

export const SHEET_URL = `https://opensheet.elk.sh/${SHEET_ID}/${SHEET_PROJECTS_TAB}`;
export const SHEET_COPY_URL = `https://opensheet.elk.sh/${SHEET_ID}/${SHEET_COPY_TAB}`;

export async function fetchProjects(): Promise<Project[]> {
  try {
    const response = await fetch(SHEET_URL);
    if (!response.ok) {
      console.warn("Google Sheets responded with", response.status, response.statusText);
      return [];
    }

    const data = await response.json();

    const mapped = (data as Record<string, string>[]).map((item) => ({
      title: item.title?.trim() || "Untitled Project",
      description: item.description?.trim() || "Description coming soon.",
      image:
        item.image?.trim() ||
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
      tags:
        typeof item.tags === "string"
          ? item.tags
              .split(",")
              .map((tag) => tag.trim())
              .filter(Boolean)
          : [],
    }));

    return mapped;
  } catch (error) {
    console.warn("Failed to load Google Sheets data", error);
    return [];
  }
}

export async function fetchCopy(): Promise<CopyMap> {
  try {
    const response = await fetch(SHEET_COPY_URL);
    if (!response.ok) {
      console.warn("Copy sheet responded with", response.status, response.statusText);
      return {};
    }

    const rows = (await response.json()) as Record<string, string>[];
    return rows.reduce<CopyMap>((acc, row) => {
      if (row.key && row.value !== undefined) {
        acc[row.key.trim()] = row.value;
      }
      return acc;
    }, {});
  } catch (error) {
    console.warn("Failed to load copy sheet", error);
    return {};
  }
}
