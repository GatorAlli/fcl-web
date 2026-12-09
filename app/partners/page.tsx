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
import {
  container,
  profileArticle,
  profileText,
  section,
  sectionAction,
  textLink,
} from "@/components/site/styles";
import { cn } from "@/lib/utils";
export const metadata = sitePageMetadata(
  "/partners",
  pageCopy.partners.title,
  pageCopy.partners.description,
);
export default function Partners() {
  return (
    <PageCanvas id="main" className={profileArticle}>
      <Breadcrumbs items={[{ label: "Partners" }]} />
      <PageIntro
        label="TECHNOLOGY"
        title="Our Partners"
        text={profilePartnerIntro}
        image="control-room"
        tone="charcoal"
        leadClassName={profileText}
      />
      <div className={cn(container, section)}>
        {partners.map((p) => (
          <article
            key={p.logo}
            className="grid grid-cols-[minmax(160px,0.7fr)_minmax(0,2fr)] gap-x-12 gap-y-6 border-t border-rule py-7 max-desktop:grid-cols-[minmax(0,1fr)] max-desktop:gap-6"
          >
            <a
              className="row-span-2 bg-surface p-4 max-desktop:row-auto max-desktop:max-w-[260px]"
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
                className="mx-auto w-full max-w-[220px]"
              />
            </a>
            <div>
              <h2 className="mb-3">
                <AnimatedCopy>{titleCase(p.name)}</AnimatedCopy>
              </h2>
              <p className={cn(profileText, "m-0 max-w-[65ch]")}>
                <AnimatedCopy>{profilePartnerCopy[p.logo]}</AnimatedCopy>
              </p>
              {brandPages.some((page) => page.partner === p.logo) && (
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  {brandPages
                    .filter((page) => page.partner === p.logo)
                    .map((page) => (
                      <Link
                        key={page.slug}
                        href={`/partners/${page.slug}`}
                        className={textLink}
                      >
                        {page.title}
                      </Link>
                    ))}
                </div>
              )}
            </div>
            <a
              className={cn(sectionAction, "col-start-2 max-desktop:col-auto")}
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
