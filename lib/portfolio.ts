import { projects, type Project } from "@/data/projects";

export type { Project };

export function getProjects(): Project[] {
  return projects;
}

export function getProject(slug: string): Project | null {
  return projects.find((p) => p.slug === slug) ?? null;
}

export function getAllCategories(): string[] {
  const cats = projects.map((p) => p.category);
  return ["All", ...Array.from(new Set(cats))];
}

export function getRelatedProjects(slug: string, limit = 3): Project[] {
  const current = getProject(slug);
  if (!current) return [];
  return projects
    .filter((p) => p.slug !== slug)
    .filter((p) => p.category === current.category || p.tags.some((t) => current.tags.includes(t)))
    .slice(0, limit);
}