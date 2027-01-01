import { asset } from "@/lib/company-profile";
import { titleCase } from "@/lib/title-case";
import { HomeSolutionsCarousel } from "./home-solutions-carousel";
import { EditorialSection } from "./page-parts";
import { orderedSolutions } from "./solution-card";

// Photographs that suit the carousel better than the solution's menu card.
const carouselPhotos: Record<string, string> = {
  security: "/assets/photography/surveillance.webp",
  "hvac-controls": "/assets/photography/technology-hvac.webp",
  sensors: "/assets/photography/technology-sensors.webp",
  "manual-valves": "/assets/photography/solution-valves.webp",
};

export function HomeExpertise() {
  return (
    <EditorialSection
      title="Solutions & services"
      headingId="expertise-heading"
      id="solutions"
      titleClassName="font-impact font-normal tracking-[-0.035em] text-link"
      action={{ href: "/solutions", label: "All Solutions" }}
    >
      <HomeSolutionsCarousel
        slides={orderedSolutions.map((solution) => ({
          href: `/solutions/${solution.slug}`,
          title: titleCase(solution.title),
          src:
            carouselPhotos[solution.slug] ??
            asset(solution.cardImage ?? solution.image),
        }))}
      />
    </EditorialSection>
  );
}
