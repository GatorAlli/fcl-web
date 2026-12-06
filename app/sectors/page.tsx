import { AnimatedCopy } from "@/components/site/animated-copy";
import { PageCanvas } from "@/components/site/page-canvas";
import { sitePageMetadata } from "@/lib/site-metadata";
import { pageCopy } from "@/lib/seo-copy";
import Link from "next/link";
import { profileSectorIntro } from "@/lib/profile-content";
import { sectors } from "@/lib/company-profile";
import { Breadcrumbs, PageIntro, Photo } from "@/components/site/page-parts";
import { titleCase } from "@/lib/title-case";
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
      <div className="sector-index fcl-container fcl-section">
        {sectors.map((s) => (
          <Link
            href={`/sectors/${s.slug}`}
            className="sector-tile"
            key={s.slug}
          >
            <Photo
              name={s.image}
              alt={`${s.title} illustration from the Company Profile`}
            />
            <h2>
              <AnimatedCopy>{titleCase(s.title)}</AnimatedCopy>
            </h2>
          </Link>
        ))}
      </div>
    </PageCanvas>
  );
}
