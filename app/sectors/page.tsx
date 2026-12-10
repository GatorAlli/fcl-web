import { AnimatedCopy } from "@/components/site/animated-copy";
import { PageCanvas } from "@/components/site/page-canvas";
import { sitePageMetadata } from "@/lib/site-metadata";
import { pageCopy } from "@/lib/seo-copy";
import Link from "next/link";
import { profileSectorIntro } from "@/lib/profile-content";
import { sectors } from "@/lib/company-profile";
import { Breadcrumbs, PageIntro, Photo } from "@/components/site/page-parts";
import { titleCase } from "@/lib/title-case";
import { container } from "@/components/site/styles";
import { cn } from "@/lib/utils";
export const metadata = sitePageMetadata(
  "/sectors",
  pageCopy.sectors.title,
  pageCopy.sectors.description,
);
export default function Sectors() {
  return (
    <PageCanvas id="main">
      <Breadcrumbs items={[{ label: "Sectors" }]} />
      <PageIntro
        label="UNDERSTANDING YOUR BUSINESS"
        title="Sectors we serve"
        image="sector-commercial"
        imageHref="/sectors/commercial"
        text={profileSectorIntro}
      />
      <div
        className={cn(
          container,
          "grid grid-cols-[repeat(2,_minmax(0,_1fr))] gap-12 py-16 max-desktop:grid-cols-[minmax(0,_1fr)] max-desktop:gap-8 max-desktop:py-10",
        )}
      >
        {sectors.map((s) => (
          <Link
            href={`/sectors/${s.slug}`}
            className="block text-ink hover:text-surface"
            key={s.slug}
          >
            <Photo
              name={s.image}
              alt={`${s.title} illustration from the Company Profile`}
              className="mb-6"
            />
            <h2 className="mb-4 text-[27.9px] phone:text-[24.48px]">
              <AnimatedCopy>{titleCase(s.title)}</AnimatedCopy>
            </h2>
          </Link>
        ))}
      </div>
    </PageCanvas>
  );
}
