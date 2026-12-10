import { AnimatedCopy } from "@/components/site/animated-copy";
import { PageCanvas } from "@/components/site/page-canvas";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { referenceProjects, brochure } from "@/lib/company-profile";
import { Breadcrumbs, Photo } from "@/components/site/page-parts";
import { projectPhotography } from "@/lib/project-photography";
import { sitePageMetadata } from "@/lib/site-metadata";
import { projectCopy } from "@/lib/seo-copy";
import { JsonLd } from "@/components/site/json-ld";
import { breadcrumbJsonLd } from "@/lib/structured-data";
import { RelatedLinks } from "@/components/site/related-links";
import { projectSector, projectSolutions } from "@/lib/related-links";
import { titleCase } from "@/lib/title-case";
import { container, dataLabel, textLink } from "@/components/site/styles";
import { cn } from "@/lib/utils";
export function generateStaticParams() {
  return referenceProjects.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = referenceProjects.find((p) => p.slug === slug);
  if (!p) notFound();
  const seo = projectCopy[slug];
  return sitePageMetadata(`/projects/${slug}`, seo.title, seo.description);
}
export default async function Project({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = referenceProjects.find((p) => p.slug === slug);
  if (!project) notFound();
  const next =
    referenceProjects[
      (referenceProjects.indexOf(project) + 1) % referenceProjects.length
    ];
  const related = referenceProjects.filter(
    (item) => item.category === project.category && item.slug !== slug,
  );
  const sector = projectSector(project.category);
  const systems = projectSolutions(slug);
  return (
    <PageCanvas id="main" className="project-reference-page">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Projects", path: "/projects" },
          { name: project.title, path: `/projects/${slug}` },
        ])}
      />
      <article
        className={cn(
          container,
          "grid grid-cols-[minmax(0,_1.2fr)_minmax(0,_0.8fr)] gap-12 py-12 max-desktop:grid-cols-[minmax(0,_1fr)] max-desktop:gap-6",
        )}
      >
        <div>
          <Breadcrumbs
            items={[
              { label: "Projects", href: "/projects" },
              { label: project.title },
            ]}
          />
          <h1 className="text-[clamp(36px,4vw,64px)] phone:text-[clamp(30.6px,3.4vw,54.4px)]">
            <AnimatedCopy>{titleCase(project.title)}</AnimatedCopy>
          </h1>
          <p>
            <AnimatedCopy>{project.description}</AnimatedCopy>
          </p>
          <dl className="grid grid-cols-[100px_minmax(0,_1fr)] gap-4 font-data">
            <dt>
              <AnimatedCopy>Sector</AnimatedCopy>
            </dt>
            <dd>
              {sector ? (
                <Link href={`/sectors/${sector.slug}`} className="text-link">
                  {sector.title}
                </Link>
              ) : (
                <AnimatedCopy>{project.category}</AnimatedCopy>
              )}
            </dd>
            {systems.length > 0 && (
              <>
                <dt>
                  <AnimatedCopy>System</AnimatedCopy>
                </dt>
                <dd>
                  {systems.map((system) => (
                    <Link
                      key={system.slug}
                      href={`/solutions/${system.slug}`}
                      className="block text-link"
                    >
                      {system.title}
                    </Link>
                  ))}
                </dd>
              </>
            )}
          </dl>
          <div className="mt-6 flex flex-wrap gap-6">
            <Link href="/services" className={textLink}>
              Engineering Services
            </Link>
            <a
              className={textLink}
              href={`${brochure}#page=19`}
              target="_blank"
              rel="noopener noreferrer"
            >
              View Original Reference
            </a>
          </div>
        </div>
        <div>
          <figure>
            <Photo name={project.image} alt={project.title} priority />
            <figcaption>
              <AnimatedCopy>
                {projectPhotography[project.image] ? (
                  <>
                    {projectPhotography[project.image].enhanced
                      ? "Enhanced original from "
                      : "Project photograph from "}
                    <a
                      href={projectPhotography[project.image].source}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {projectPhotography[project.image].credit}
                    </a>
                    {projectPhotography[project.image].licenseUrl && (
                      <>
                        {" under "}
                        <a
                          href={projectPhotography[project.image].licenseUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {projectPhotography[project.image].license}
                        </a>
                        {"; resized and converted to WebP"}
                      </>
                    )}
                    .
                  </>
                ) : (
                  "Original project image from the Felix Company Profile."
                )}
              </AnimatedCopy>
            </figcaption>
          </figure>
        </div>
      </article>
      <div className={container}>
        <RelatedLinks
          title="Related projects"
          items={related.map((item) => ({
            href: `/projects/${item.slug}`,
            label: item.title,
          }))}
        />
      </div>
      <div
        className={cn(
          container,
          "flex justify-between gap-12 border-t border-rule pt-8 pb-16 max-desktop:block",
        )}
      >
        <Link href="/projects" className={textLink}>
          All Projects
        </Link>
        <Link href={`/projects/${next.slug}`}>
          <span className={dataLabel}>Next reference</span>
          <h2 className="max-w-[24ch] text-[30px] phone:text-[25.5px]">
            <AnimatedCopy>{titleCase(next.title)}</AnimatedCopy>
          </h2>
        </Link>
      </div>
    </PageCanvas>
  );
}
