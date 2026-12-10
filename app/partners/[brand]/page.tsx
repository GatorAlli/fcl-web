import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AnimatedCopy } from "@/components/site/animated-copy";
import { JsonLd } from "@/components/site/json-ld";
import { PageCanvas } from "@/components/site/page-canvas";
import { Breadcrumbs, PageIntro } from "@/components/site/page-parts";
import { ProfileProse } from "@/components/site/profile-prose";
import { sectors, solutions } from "@/lib/company-profile";
import { manufacturers } from "@/lib/official-sites";
import { brandPages } from "@/lib/partners";
import { profileResources } from "@/lib/profile-content";
import { sitePageMetadata } from "@/lib/site-metadata";
import { breadcrumbJsonLd } from "@/lib/structured-data";
import {
  buttonVariants,
  container,
  profileArticle,
  profileText,
  sectionAction,
  textLink,
} from "@/components/site/styles";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return brandPages.map((page) => ({ brand: page.slug }));
}
export async function generateMetadata({
  params,
}: PageProps<"/partners/[brand]">): Promise<Metadata> {
  const { brand } = await params;
  const page = brandPages.find((item) => item.slug === brand);
  if (!page) notFound();
  return sitePageMetadata(`/partners/${brand}`, page.title, page.description);
}
export default async function BrandPage({
  params,
}: PageProps<"/partners/[brand]">) {
  const { brand } = await params;
  const page = brandPages.find((item) => item.slug === brand);
  if (!page) notFound();
  const solution = solutions.find((item) => item.slug === page.solution)!;
  const manufacturer = manufacturers[page.manufacturer];
  return (
    <PageCanvas id="main" className={profileArticle}>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Partners", path: "/partners" },
          { name: page.name, path: `/partners/${brand}` },
        ])}
      />
      <PageIntro
        label="Partners"
        title={page.heading}
        text={page.relationship}
        image={page.image}
        imageHref={`/solutions/${solution.slug}`}
        leadClassName={profileText}
        navigation={
          <Breadcrumbs
            items={[
              { label: "Partners", href: "/partners" },
              { label: page.name },
            ]}
          />
        }
      />
      <section
        className={cn(container, "py-8 max-phone:py-6")}
        aria-label={`About ${page.name}`}
      >
        <ProfileProse paragraphs={page.about} />
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Link
            href={`/contact?solution=${solution.slug}`}
            className={buttonVariants({ variant: "primary" })}
          >
            Send an Enquiry
          </Link>
          <a
            href={manufacturer.href}
            target="_blank"
            rel="noopener noreferrer"
            className={sectionAction}
          >
            Visit {manufacturer.name}
          </a>
        </div>
      </section>
      <div className={cn(container, "py-16 max-desktop:py-10")}>
        <section className="grid grid-cols-[minmax(180px,_0.7fr)_minmax(0,_2fr)] gap-10 border-t border-rule py-8 max-desktop:grid-cols-[minmax(0,_1fr)] max-desktop:gap-6">
          <div>
            <h2>
              <AnimatedCopy>Product Lines</AnimatedCopy>
            </h2>
            <Link href={`/solutions/${solution.slug}`} className={textLink}>
              {solution.title}
            </Link>
          </div>
          <ul className="m-0 list-none p-0">
            {page.products.map((item) => (
              <li key={item} className="border-b border-rule py-3">
                <AnimatedCopy>{item}</AnimatedCopy>
              </li>
            ))}
          </ul>
        </section>
        <section className="grid grid-cols-[minmax(180px,_0.7fr)_minmax(0,_2fr)] gap-10 border-t border-rule py-8 max-desktop:grid-cols-[minmax(0,_1fr)] max-desktop:gap-6">
          <div>
            <h2>
              <AnimatedCopy>Relevant Sectors</AnimatedCopy>
            </h2>
          </div>
          <ul className="m-0 list-none p-0">
            {sectors
              .filter((sector) => sector.solutions.includes(page.solution))
              .map((sector) => (
                <li key={sector.slug} className="border-b border-rule py-3">
                  <Link href={`/sectors/${sector.slug}`} className={textLink}>
                    {sector.title}
                  </Link>
                </li>
              ))}
          </ul>
        </section>
        <section className="grid grid-cols-[minmax(180px,_0.7fr)_minmax(0,_2fr)] gap-10 border-t border-rule py-8 max-desktop:grid-cols-[minmax(0,_1fr)] max-desktop:gap-6">
          <div>
            <h2>
              <AnimatedCopy>Support From Felix</AnimatedCopy>
            </h2>
          </div>
          <ul className="m-0 list-none p-0">
            {profileResources.map((item) => (
              <li key={item} className="border-b border-rule py-3">
                <AnimatedCopy>{item}</AnimatedCopy>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </PageCanvas>
  );
}
