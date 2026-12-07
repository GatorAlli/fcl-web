import { AnimatedCopy } from "@/components/site/animated-copy";
import { PageCanvas } from "@/components/site/page-canvas";
import type { Metadata } from "next";
import Link from "next/link";
import { brandPages } from "@/lib/partners";
import { notFound } from "next/navigation";
import { solutions } from "@/lib/company-profile";
import { profileSolutions } from "@/lib/profile-content";
import { manufacturers } from "@/lib/official-sites";
import { Breadcrumbs, Photo } from "@/components/site/page-parts";
import { ProductGallery } from "@/components/site/product-gallery";
import { ProfileProse } from "@/components/site/profile-prose";
import { ManufacturerLinks } from "@/components/site/manufacturer-links";
import { technologyContext } from "@/lib/technology-context";
import { sitePageMetadata } from "@/lib/site-metadata";
import { solutionCopy } from "@/lib/seo-copy";
import { JsonLd } from "@/components/site/json-ld";
import { breadcrumbJsonLd, serviceJsonLd } from "@/lib/structured-data";
import { RelatedLinks } from "@/components/site/related-links";
import {
  relatedSolutions,
  solutionProjects,
  solutionSectors,
} from "@/lib/related-links";
import { titleCase } from "@/lib/title-case";

export function generateStaticParams() {
  return solutions.map((solution) => ({ slug: solution.slug }));
}
export async function generateMetadata({
  params,
}: PageProps<"/solutions/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const seo = solutionCopy[slug];
  if (!seo) notFound();
  return sitePageMetadata(`/solutions/${slug}`, seo.title, seo.description);
}
export default async function SolutionPage({
  params,
}: PageProps<"/solutions/[slug]">) {
  const { slug } = await params;
  const solution = solutions.find((item) => item.slug === slug);
  if (!solution) notFound();
  const copy = profileSolutions[slug];
  const primary = manufacturers[copy.brands[0]];
  const context = technologyContext[slug];
  return (
    <PageCanvas id="main" className="solution-article profile-article">
      <JsonLd
        data={serviceJsonLd({
          path: `/solutions/${slug}`,
          name: copy.title,
          description: solutionCopy[slug].description,
          brands: copy.brands.map((id) => manufacturers[id].name),
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Solutions", path: "/solutions" },
          { name: solution.short, path: `/solutions/${slug}` },
        ])}
      />
      <header className="solution-detail-intro fcl-container">
        <div className="solution-meta-row">
          <Breadcrumbs
            items={[
              { label: "Solutions", href: "/solutions" },
              { label: solution.short },
            ]}
          />
          <div className="solution-technology manufacturer-names">
            {copy.brands.map((id) => (
              <a
                key={id}
                href={manufacturers[id].href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {manufacturers[id].name}
              </a>
            ))}
          </div>
        </div>
        <h1>
          <AnimatedCopy>{titleCase(copy.title)}</AnimatedCopy>
        </h1>
        <div className="solution-hero-media">
          <Photo
            name={solution.heroImage ?? solution.image}
            alt={`${solution.short} — learn more from ${primary.name}`}
            href={primary.href}
            priority
          />
        </div>
      </header>
      <section
        className="fcl-container profile-content-section solution-overview-layout"
        aria-label={copy.title}
      >
        <div className="solution-overview-copy">
          <ProfileProse
            paragraphs={[solutionCopy[slug].lead, ...copy.paragraphs]}
            bullets={copy.bullets}
          />
          <ManufacturerLinks
            brands={
              slug === "building-management"
                ? [...copy.brands, "trane"]
                : copy.brands
            }
          />
          {brandPages.some((page) => page.solution === slug) && (
            <div className="manufacturer-links">
              {brandPages
                .filter((page) => page.solution === slug)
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
        {context && (
          <Photo
            name={
              slug === "security"
                ? "solution-entry"
                : slug === "building-management"
                  ? "solution-bms"
                  : context.image
            }
            alt={
              slug === "security"
                ? "An access-controlled office entrance, shown as an illustrative application"
                : context.caption
            }
            className="solution-overview-photo"
          />
        )}
      </section>
      <ProductGallery slug={slug} />
      <div className="fcl-container fcl-section">
        <RelatedLinks
          title="Relevant sectors"
          items={solutionSectors(slug).map((item) => ({
            href: `/sectors/${item.slug}`,
            label: item.title,
          }))}
        />
        <RelatedLinks
          title="Reference projects"
          items={solutionProjects(slug).map((item) => ({
            href: `/projects/${item.slug}`,
            label: `${item.title}: ${item.description}`,
          }))}
        />
        <RelatedLinks
          title="Related solutions"
          items={relatedSolutions(slug).map((item) => ({
            href: `/solutions/${item.slug}`,
            label: item.title,
          }))}
        />
      </div>
    </PageCanvas>
  );
}
