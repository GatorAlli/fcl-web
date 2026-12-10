import { AnimatedCopy } from "@/components/site/animated-copy";
import { sitePageMetadata } from "@/lib/site-metadata";
import { pageCopy } from "@/lib/seo-copy";
import { PageCanvas } from "@/components/site/page-canvas";
import { PageIntro } from "@/components/site/page-parts";
import { brochure, profilePages } from "@/lib/company-profile";
import { titleCase } from "@/lib/title-case";
import { buttonVariants, container } from "@/components/site/styles";
import { cn } from "@/lib/utils";
export const metadata = sitePageMetadata(
  "/resources",
  pageCopy.resources.title,
  pageCopy.resources.description,
);
export default function Resources() {
  return (
    <PageCanvas id="main">
      <PageIntro
        label="Resources"
        title="Company Profile 2025"
        text="The original twenty-page profile, including company information, technical illustrations, client references and actual project photographs."
      />
      <section className={cn(container, "py-16 max-desktop:py-10")}>
        <a
          className={buttonVariants({ variant: "primary" })}
          href={brochure}
          download
          data-analytics-event="brochure_download_click"
        >
          Download Company Profile 2025 (PDF)
        </a>
        <ol className="m-0 list-none p-0">
          {profilePages.map((page, index) => (
            <li
              key={page.title + "-" + index}
              className="grid grid-cols-[minmax(160px,_0.7fr)_minmax(0,_2fr)] gap-8 border-t border-rule py-5 max-desktop:grid-cols-[minmax(0,_1fr)] max-desktop:gap-6"
            >
              <AnimatedCopy>
                <h2 className="m-0 text-[21.6px] max-phone:text-[20.7px]">
                  <a
                    href={brochure + "#page=" + (index + 1)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {titleCase(page.title)}
                  </a>
                </h2>
                <p>{page.summary}</p>
              </AnimatedCopy>
            </li>
          ))}
        </ol>
      </section>
    </PageCanvas>
  );
}
