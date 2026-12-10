import { AnimatedCopy } from "@/components/site/animated-copy";
import { PageCanvas } from "@/components/site/page-canvas";
import { sitePageMetadata } from "@/lib/site-metadata";
import { pageCopy } from "@/lib/seo-copy";
import Link from "next/link";
import { profileResources } from "@/lib/profile-content";
import { serviceStages } from "@/lib/company-profile";
import { Breadcrumbs, PageIntro, Photo } from "@/components/site/page-parts";
import { titleCase } from "@/lib/title-case";
import {
  container,
  profileArticle,
  profileText,
  textLink,
} from "@/components/site/styles";
import { cn } from "@/lib/utils";
export const metadata = sitePageMetadata(
  "/services",
  pageCopy.services.title,
  pageCopy.services.description,
);
export default function Services() {
  return (
    <PageCanvas id="main" className={profileArticle}>
      <Breadcrumbs items={[{ label: "Services" }]} />
      <PageIntro
        label="ENGINEERING, IMPLEMENTATION & SUPPORT"
        title="Engineering services and support"
        image="sector-industry"
        imageHref="/contact"

        tone="charcoal"
      />
      <div className={container}>
        {serviceStages.map((stage, i) => (
          <section
            key={stage.title}
            className="grid grid-cols-[repeat(2,_minmax(0,_1fr))] gap-8 border-t border-rule py-8 max-desktop:grid-cols-[minmax(0,_1fr)] max-desktop:gap-6"
          >
            <div>
              <h2>
                <AnimatedCopy>{titleCase(stage.title)}</AnimatedCopy>
              </h2>
              <p className={profileText}>
                <AnimatedCopy>{stage.text}</AnimatedCopy>
              </p>
              {i === 0 && (
                <Link className={textLink} href="/solutions">
                  Explore Our Technical Expertise
                </Link>
              )}
            </div>
            <Photo
              href="/contact"
              name={
                ["engineering-design", "control-room", "valve-installation"][i]
              }
              alt={
                [
                  "Engineering design shown in the Company Profile",
                  "Control room shown in the Company Profile",
                  "Valve installation shown in the Company Profile",
                ][i]
              }
            />
          </section>
        ))}
      </div>
      <section>
        <div
          className={cn(
            container,
            "grid grid-cols-[minmax(180px,_0.7fr)_minmax(0,_2fr)] gap-10 border-t border-rule py-8 max-desktop:grid-cols-[minmax(0,_1fr)] max-desktop:gap-6 max-desktop:py-10",
          )}
        >
          <div>
            <h2>
              <AnimatedCopy>Resources & Capabilities</AnimatedCopy>
            </h2>
          </div>
          <ul className="m-0 list-none p-0">
            {profileResources.map((item) => (
              <li key={item} className="border-b border-rule py-3">
                <AnimatedCopy>{item}</AnimatedCopy>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </PageCanvas>
  );
}
