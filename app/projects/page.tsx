import { AnimatedCopy } from "@/components/site/animated-copy";
import { Suspense } from "react";
import { sitePageMetadata } from "@/lib/site-metadata";
import { pageCopy } from "@/lib/seo-copy";
import { ProjectGallery } from "@/components/site/project-gallery";
import Link from "next/link";
import { DisplayText } from "@/components/site/display-text";
export const metadata = sitePageMetadata(
  "/projects",
  pageCopy.projects.title,
  pageCopy.projects.description,
);
export default function Projects() {
  return (
    <main id="main" className="project-index-page">
      <header className="fcl-container project-index-intro">
        <h1>
          <DisplayText text="Reference of Major Projects" />
        </h1>
        <div className="project-index-description">
          <p>
            <AnimatedCopy>
              Transport, pharmaceuticals, healthcare, commercial developments
              and institutions.
            </AnimatedCopy>
          </p>
          <Link href="/clients" className="section-action">
            Our Clients
          </Link>
        </div>
      </header>
      <Suspense
        fallback={
          <div className="fcl-container gallery-loading" role="status">
            Loading reference projects…
          </div>
        }
      >
        <ProjectGallery />
      </Suspense>
    </main>
  );
}
