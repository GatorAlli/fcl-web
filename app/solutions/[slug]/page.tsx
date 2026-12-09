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
import { container, profileArticle, textLink } from "@/components/site/styles";
import { cn } from "@/lib/utils";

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
    <PageCanvas id="main" className={profileArticle}>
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
      <header className={cn(container, "max-w-[1480px] py-10")}>
        <div className="mb-5 flex items-start justify-between gap-8 max-desktop:flex-wrap max-desktop:gap-4">
          <Breadcrumbs
            items={[
              { label: "Solutions", href: "/solutions" },
              { label: solution.short },
            ]}
            className="m-0"
          />
          <div className="m-0 flex flex-wrap items-center gap-4 font-data text-[15px] leading-[1.6] font-normal text-link">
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
        <h1 className="mb-10 max-w-[1200px]">
          <AnimatedCopy>{titleCase(copy.title)}</AnimatedCopy>
        </h1>
        <div className="block">
          <Photo
            name={solution.image}
            alt={`${solution.short} — learn more from ${primary.name}`}
            href={primary.href}
            priority
            className="aspect-[21/9] bg-transparent max-desktop:aspect-[16/10]"
          />
        </div>
      </header>
      <section
        className={cn(
          container,
          "grid max-w-[1480px] grid-cols-[minmax(0,_1.1fr)_minmax(0,_0.9fr)] items-start gap-[clamp(32px,4vw,64px)] py-8 max-desktop:grid-cols-[minmax(0,_1fr)] max-desktop:gap-6 max-phone:py-6",
        )}
        aria-label={copy.title}
      >
        <div className="min-w-0">
          <ProfileProse
            paragraphs={[solutionCopy[slug].lead, ...copy.paragraphs]}
            bullets={copy.bullets}
            className="!text-[clamp(18px,1.6vw,20px)] !leading-[1.65]"
          />
          <ManufacturerLinks
            brands={
              slug === "building-management"
                ? [...copy.brands, "trane"]
                : copy.brands
            }
          />
          {brandPages.some((page) => page.solution === slug) && (
            <div className="mt-6 flex flex-wrap items-center gap-4">
              {brandPages
                .filter((page) => page.solution === slug)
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
            className="aspect-auto h-auto min-h-0 w-full max-w-[680px] overflow-visible bg-transparent"
            imgClassName="h-auto object-contain"
          />
        )}
      </section>
      <ProductGallery slug={slug} className="max-w-[1480px]" />
      <div className={cn(container, "max-w-[1480px] py-16 max-desktop:py-10")}>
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
