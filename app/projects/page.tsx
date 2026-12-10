import { AnimatedCopy } from "@/components/site/animated-copy";
import { Suspense } from "react";
import { sitePageMetadata } from "@/lib/site-metadata";
import { pageCopy } from "@/lib/seo-copy";
import { ProjectGallery } from "@/components/site/project-gallery";
import Link from "next/link";
import { DisplayText } from "@/components/site/display-text";
import { cn } from "@/lib/utils";
import { container, sectionAction } from "@/components/site/styles";
export const metadata = sitePageMetadata(
  "/projects",
  pageCopy.projects.title,
  pageCopy.projects.description,
);
export default function Projects() {
  return (
    <main id="main" className="pt-[var(--reference-menu-height,0px)]">
      <header className={cn(container, "py-[48px_32px]")}>
        <h1 className="mb-5">
          <DisplayText text="Reference of Major Projects" />
        </h1>
        <div className="flex items-end justify-between gap-8 max-desktop:grid max-desktop:gap-6">
          <p className="m-0 max-w-[65ch] text-[22px] max-phone:text-[18.7px] phone:text-[15.4px]">
            <AnimatedCopy>
              Transport, pharmaceuticals, healthcare, commercial developments
              and institutions.
            </AnimatedCopy>
          </p>
          <Link
            href="/clients"
            className={cn(sectionAction, "max-desktop:justify-self-start")}
          >
            Our Clients
          </Link>
        </div>
      </header>
      <Suspense
        fallback={
          <div className={cn(container, "py-10 text-muted")} role="status">
            Loading reference projects…
          </div>
        }
      >
        <ProjectGallery />
      </Suspense>
    </main>
  );
}
