import {
  PROJECTS,
  getProjectBySlug as findProjectBySlug,
  type ProjectItem,
} from "@/data/projects";

export type { ProjectItem };

export function getAllProjects(): ProjectItem[] {
  return PROJECTS;
}

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return findProjectBySlug(slug);
}

export function getProjectsBySlugs(slugs: string[]): ProjectItem[] {
  return PROJECTS.filter((p) => slugs.includes(p.slug));
}

export function getRelatedProjects(
  excludeSlug: string,
  limit = 3
): ProjectItem[] {
  return PROJECTS.filter((p) => p.slug !== excludeSlug).slice(0, limit);
}
