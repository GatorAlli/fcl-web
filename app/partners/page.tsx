import { AnimatedCopy } from "@/components/site/animated-copy";
import { PageCanvas } from "@/components/site/page-canvas";
import { sitePageMetadata } from "@/lib/site-metadata";
import Link from "next/link";
import { brandPages } from "@/lib/partners";
import { pageCopy } from "@/lib/seo-copy";
import { manufacturers } from "@/lib/official-sites";
import { profilePartnerCopy, profilePartnerIntro } from "@/lib/profile-content";
import { CompanyLogo } from "@/components/site/company-logo";
import { partners } from "@/lib/company-profile";
import { Breadcrumbs, PageIntro } from "@/components/site/page-parts";
import { titleCase } from "@/lib/title-case";
export const metadata = sitePageMetadata(
  "/partners",
  pageCopy.partners.title,
  pageCopy.partners.description,
);
export default function Partners() {
  return (
    <PageCanvas id="main" className="profile-article">
      <Breadcrumbs items={[{ label: "Partners" }]} />
      <PageIntro
        label="TECHNOLOGY"
        title="Our Partners"
        text={profilePartnerIntro}
        image="control-room"
        tone="charcoal"
      />
      <div className="partner-directory fcl-container fcl-section">
        {partners.map((p) => (
          <article key={p.logo}>
            <a
              className="partner-logo-well"
              href={manufacturers[p.logo].href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Learn more about ${p.name}`}
            >
              <CompanyLogo
                name={"partner-" + p.logo}
                width={220}
                height={114}
                alt={p.name}
              />
            </a>
            <div>
              <h2>
                <AnimatedCopy>{titleCase(p.name)}</AnimatedCopy>
              </h2>
              <p>
                <AnimatedCopy>{profilePartnerCopy[p.logo]}</AnimatedCopy>
              </p>
              {brandPages.some((page) => page.partner === p.logo) && (
                <div className="manufacturer-links">
                  {brandPages
                    .filter((page) => page.partner === p.logo)
                    .map((page) => (
                      <Link
                        key={page.slug}
                        href={`/partners/${page.slug}`}
                        className="fcl-link"
                      >
                        {page.title}
                      </Link>
                    ))}
                </div>
              )}
            </div>
            <a
              className="section-action"
              href={manufacturers[p.logo].href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Learn more about ${p.name}`}
            >
              Learn More
            </a>
          </article>
        ))}
      </div>
    </PageCanvas>
  );
}
