import { AnimatedCopy } from "@/components/site/animated-copy";
import { PageCanvas } from "@/components/site/page-canvas";
import type { Metadata } from "next";
import Link from "next/link";
import { brandPages } from "@/lib/partners";
import { notFound } from "next/navigation";
import { photoAlt, solutionGroups, solutions } from "@/lib/company-profile";
import { profileSolutions } from "@/lib/profile-content";
import { manufacturers } from "@/lib/official-sites";
import { Breadcrumbs, Photo } from "@/components/site/page-parts";
import { BrochureProducts } from "@/components/site/brochure-products";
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
  const contextImage =
    slug === "security"
      ? "solution-entry"
      : slug === "building-management"
        ? "solution-bms"
        : context?.image;
  const group = solutionGroups.find(([key]) => key === solution.group)?.[1];
  const brands =
    slug === "building-management" ? [...copy.brands, "trane"] : copy.brands;
  const partnerPages = brandPages.filter((page) => page.solution === slug);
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
      <div
        className={cn(container, "max-w-[1480px] pt-8 pb-12 max-phone:pb-8")}
      >
        <div className="mb-6 flex items-start justify-between gap-8 max-desktop:flex-wrap max-desktop:gap-4">
          <Breadcrumbs
            items={[
              { label: "Solutions", href: "/solutions" },
              { label: solution.short },
            ]}
            className="m-0"
          />
          <div className="flex flex-wrap items-center gap-4 font-data text-[15px] leading-[1.6] text-link">
            {copy.brands.map((id) => (
              <a
                key={id}
                href={manufacturers[id].href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center hover:text-surface"
              >
                {manufacturers[id].name}
              </a>
            ))}
          </div>
        </div>
        {/* Two independent columns, so the body copy follows the lead instead of
            waiting for the hero photo to end. Stacked, the wrappers dissolve and
            the order is intro, hero, body, figure. */}
        <div className="grid grid-cols-[minmax(0,_1.1fr)_minmax(0,_0.9fr)] items-start gap-[clamp(32px,4vw,64px)] max-desktop:flex max-desktop:flex-col max-desktop:items-stretch max-desktop:gap-8">
          <div className="min-w-0 max-desktop:contents">
            <header className="max-desktop:order-1">
              {group && <p className="m-0 mb-4 text-link">{group}</p>}
              <h1 className="mb-6">
                <AnimatedCopy>{titleCase(copy.title)}</AnimatedCopy>
              </h1>
              <p className="m-0 max-w-[52ch] text-[clamp(18px,1.6vw,21px)] leading-[1.6] text-muted phone:text-[14px]">
                <AnimatedCopy>{solutionCopy[slug].lead}</AnimatedCopy>
              </p>
            </header>
            <section
              className="mt-6 min-w-0 max-desktop:order-3 max-desktop:mt-0"
              aria-label={copy.title}
            >
              <ProfileProse
                paragraphs={copy.paragraphs}
                bullets={copy.bullets}
                className="!text-[clamp(17px,1.4vw,19px)] !leading-[1.7] phone:!text-[14px]"
              />
              {copy.sections?.map((section) => (
                <section key={section.heading} className="mt-10 max-phone:mt-8">
                  <h2 className="mb-4 max-w-[36ch] text-[clamp(22px,2vw,28px)] max-phone:text-[22px]">
                    <AnimatedCopy>{section.heading}</AnimatedCopy>
                  </h2>
                  <ProfileProse
                    paragraphs={section.paragraphs}
                    bullets={section.bullets}
                    className="!text-[clamp(17px,1.4vw,19px)] !leading-[1.7] phone:!text-[14px] [&>ul+p]:mt-6"
                  />
                </section>
              ))}
              <ManufacturerLinks brands={brands} />
              {partnerPages.length > 0 && (
                <div className="mt-4 flex flex-wrap items-center gap-x-6">
                  {partnerPages.map((page) => (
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
            </section>
          </div>
          <div className="flex min-w-0 flex-col gap-8 max-desktop:contents">
            <Photo
              name={solution.heroImage ?? solution.image}
              alt={`${solution.short} — learn more from ${primary.name}`}
              href={primary.href}
              priority
              className="aspect-[3/2] bg-transparent max-desktop:order-2"
            />
            {context && contextImage && (
              <figure className="m-0 min-w-0 max-desktop:order-4">
                <Photo
                  name={contextImage}
                  alt={
                    slug === "security"
                      ? "An access-controlled office entrance, shown as an illustrative application"
                      : context.caption
                  }
                  className="aspect-auto h-auto min-h-0 w-full overflow-visible bg-transparent"
                  imgClassName="h-auto object-contain desktop:max-h-[470px]"
                />
                <figcaption className="pt-3 text-[15px] leading-[1.5] text-muted">
                  {photoAlt(contextImage) ?? context.caption}
                </figcaption>
              </figure>
            )}
          </div>
        </div>
      </div>
      <BrochureProducts
        slug={slug}
        className={cn(container, "max-w-[1480px] py-12 max-phone:py-8")}
      />
      <ProductGallery
        slug={slug}
        className={cn(container, "max-w-[1480px] py-12 max-phone:py-8")}
      />
      <div className={cn(container, "max-w-[1480px] pb-16 max-desktop:pb-10")}>
        <RelatedLinks
          title="Relevant sectors"
          items={solutionSectors(slug).map((item) => ({
            href: `/sectors/${item.slug}`,
            label: titleCase(item.title),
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
