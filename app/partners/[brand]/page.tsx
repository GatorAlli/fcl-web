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
    <PageCanvas id="main" className="profile-article">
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
        className="fcl-container profile-content-section"
        aria-label={`About ${page.name}`}
      >
        <ProfileProse paragraphs={page.about} />
        <div className="manufacturer-links">
          <Link
            href={`/contact?solution=${solution.slug}`}
            className="fcl-button"
          >
            Send an Enquiry
          </Link>
          <a
            href={manufacturer.href}
            target="_blank"
            rel="noopener noreferrer"
            className="section-action"
          >
            Visit {manufacturer.name}
          </a>
        </div>
      </section>
      <div className="fcl-container fcl-section">
        <section className="detail-explanation">
          <div>
            <h2>
              <AnimatedCopy>Product Lines</AnimatedCopy>
            </h2>
            <Link href={`/solutions/${solution.slug}`} className="fcl-link">
              {solution.title}
            </Link>
          </div>
          <ul className="capability-list">
            {page.products.map((item) => (
              <li key={item}>
                <AnimatedCopy>{item}</AnimatedCopy>
              </li>
            ))}
          </ul>
        </section>
        <section className="detail-explanation">
          <div>
            <h2>
              <AnimatedCopy>Relevant Sectors</AnimatedCopy>
            </h2>
          </div>
          <ul className="capability-list">
            {sectors
              .filter((sector) => sector.solutions.includes(page.solution))
              .map((sector) => (
                <li key={sector.slug}>
                  <Link href={`/sectors/${sector.slug}`} className="fcl-link">
                    {sector.title}
                  </Link>
                </li>
              ))}
          </ul>
        </section>
        <section className="detail-explanation">
          <div>
            <h2>
              <AnimatedCopy>Support From Felix</AnimatedCopy>
            </h2>
          </div>
          <ul className="capability-list">
            {profileResources.map((item) => (
              <li key={item}>
                <AnimatedCopy>{item}</AnimatedCopy>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </PageCanvas>
  );
}
