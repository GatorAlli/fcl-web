import { AnimatedCopy } from "@/components/site/animated-copy";
import { PageCanvas } from "@/components/site/page-canvas";
import { sitePageMetadata } from "@/lib/site-metadata";
import { pageCopy } from "@/lib/seo-copy";
import Link from "next/link";
import { profileResources } from "@/lib/profile-content";
import { serviceStages } from "@/lib/company-profile";
import { Breadcrumbs, PageIntro, Photo } from "@/components/site/page-parts";
import { titleCase } from "@/lib/title-case";
export const metadata = sitePageMetadata(
  "/services",
  pageCopy.services.title,
  pageCopy.services.description,
);
export default function Services() {
  return (
    <PageCanvas id="main" className="profile-article">
      <Breadcrumbs items={[{ label: "Services" }]} />
      <PageIntro
        label="ENGINEERING, IMPLEMENTATION & SUPPORT"
        title="Engineering services and support"
        image="sector-industry"
        imageHref="/contact"

        tone="charcoal"
      />
      <div className="fcl-container service-process">
        {serviceStages.map((stage, i) => (
          <section key={stage.title} className="process-stage">
            <div>
              <h2>
                <AnimatedCopy>{titleCase(stage.title)}</AnimatedCopy>
              </h2>
              <p>
                <AnimatedCopy>{stage.text}</AnimatedCopy>
              </p>
              {i === 0 && (
                <Link className="fcl-link" href="/solutions">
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
      <section className="detail-capability-band">
        <div className="fcl-container fcl-section detail-explanation">
          <div>
            <h2>
              <AnimatedCopy>Resources & Capabilities</AnimatedCopy>
            </h2>
          </div>
          <ul className="capability-list">
            {profileResources.map((item) => (
              <li key={item}>
                <AnimatedCopy>{item}</AnimatedCopy>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </PageCanvas>
  );
}
