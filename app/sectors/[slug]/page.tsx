import { AnimatedCopy } from "@/components/site/animated-copy";
import { PageCanvas } from "@/components/site/page-canvas";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { brandPages } from "@/lib/partners";
import { ProfileProse } from "@/components/site/profile-prose";
import { profileSectorFocus } from "@/lib/profile-content";
import { sectors, solutions } from "@/lib/company-profile";
import { sitePageMetadata } from "@/lib/site-metadata";
import { sectorCopy } from "@/lib/seo-copy";
import { JsonLd } from "@/components/site/json-ld";
import { breadcrumbJsonLd } from "@/lib/structured-data";
import { RelatedLinks } from "@/components/site/related-links";
import { sectorProjects } from "@/lib/related-links";
import {
  Breadcrumbs,
  PageIntro,
  SolutionLinks,
} from "@/components/site/page-parts";
export function generateStaticParams() {
  return sectors.map((s) => ({ slug: s.slug }));
}
export async function generateMetadata({
  params,
}: PageProps<"/sectors/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = sectors.find((s) => s.slug === slug);
  if (!s) notFound();
  const seo = sectorCopy[slug];
  return sitePageMetadata(`/sectors/${slug}`, seo.title, seo.description);
}
export default async function SectorPage({
  params,
}: PageProps<"/sectors/[slug]">) {
  const { slug } = await params;
  const s = sectors.find((s) => s.slug === slug);
  if (!s) notFound();
  const brands = brandPages.filter((page) =>
    s.solutions.includes(page.solution),
  );
  return (
    <PageCanvas id="main" className="sector-article profile-article">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Sectors", path: "/sectors" },
          { name: s.title, path: `/sectors/${slug}` },
        ])}
      />
      <PageIntro
        label="Sectors"
        title={s.title}
        text={s.text}
        image={s.image}
        imageHref={`/solutions/${s.solutions[0]}`}

        navigation={
          <Breadcrumbs
            items={[{ label: "Sectors", href: "/sectors" }, { label: s.title }]}
          />
        }
      />
      <section
        className="fcl-container profile-content-section"
        aria-label="Our approach"
      >
        <ProfileProse
          paragraphs={[
            "Whether it concerns a system upgrade, renovation or new construction, we always focus on:",
          ]}
          bullets={profileSectorFocus}
        />
      </section>
      <section className="fcl-container fcl-section">
        <div className="fcl-section-top">
          <h2>
            <AnimatedCopy>Relevant Solutions</AnimatedCopy>
          </h2>
        </div>
        <SolutionLinks
          items={solutions.filter((solution) =>
            s.solutions.includes(solution.slug),
          )}
        />
        {brands.length > 0 && (
          <div className="manufacturer-links">
            {brands.map((page) => (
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
      </section>
      <div className="fcl-container">
        <RelatedLinks
          title="Reference projects"
          items={sectorProjects(slug).map((item) => ({
            href: `/projects/${item.slug}`,
            label: item.title,
          }))}
        />
      </div>
    </PageCanvas>
  );
}
