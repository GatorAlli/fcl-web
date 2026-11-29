// Cross-links between solution, sector and project pages, derived from shared
// data (docs/seo-plan.md, section 6.4).
import { referenceProjects, sectors, solutions } from "./company-profile";

// Transport and institutional projects have no matching sector page.
const categorySectors: Record<string, string> = {
  pharmaceuticals: "life-sciences",
  healthcare: "healthcare",
  commercial: "commercial",
};

// Add a system only where the project record names one, or the owner confirms it.
const projectSystems: Record<string, string[]> = {
  "mrt-line-6": ["building-management"],
};

export const projectSector = (category: string) =>
  sectors.find((sector) => sector.slug === categorySectors[category]);

export const sectorProjects = (sectorSlug: string) =>
  referenceProjects.filter(
    (project) => categorySectors[project.category] === sectorSlug,
  );

export const projectSolutions = (projectSlug: string) =>
  solutions.filter((solution) =>
    projectSystems[projectSlug]?.includes(solution.slug),
  );

export const solutionProjects = (solutionSlug: string) =>
  referenceProjects.filter((project) =>
    projectSystems[project.slug]?.includes(solutionSlug),
  );

export const solutionSectors = (solutionSlug: string) =>
  sectors.filter((sector) => sector.solutions.includes(solutionSlug));

/** The solutions that most often share a sector with this one. */
export function relatedSolutions(solutionSlug: string, limit = 3) {
  const shared = solutionSectors(solutionSlug);
  return solutions
    .filter((solution) => solution.slug !== solutionSlug)
    .map((solution) => ({
      solution,
      count: shared.filter((sector) => sector.solutions.includes(solution.slug))
        .length,
    }))
    .filter(({ count }) => count > 0)
    .sort((a, b) => b.count - a.count)
    .slice(0, limit)
    .map(({ solution }) => solution);
}
