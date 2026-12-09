import { AnimatedCopy } from "@/components/site/animated-copy";
import { PageCanvas } from "@/components/site/page-canvas";
import { sitePageMetadata } from "@/lib/site-metadata";
import { pageCopy } from "@/lib/seo-copy";
import Link from "next/link";
import { Breadcrumbs, PageIntro, Photo } from "@/components/site/page-parts";
import { buttonVariants, container, textLink } from "@/components/site/styles";
import { cn } from "@/lib/utils";
export const metadata = sitePageMetadata(
  "/careers",
  pageCopy.careers.title,
  pageCopy.careers.description,
);
export default function Careers() {
  return (
    <PageCanvas id="main">
      <Breadcrumbs items={[{ label: "Careers" }]} />
      <PageIntro
        label="CAREERS AT FELIX"
        title="Careers at Felix."
        text="Work across building systems, industrial automation and engineering services."
        image="engineering-team"
        imageHref="/services"
        tone="charcoal"
      />
      <section
        className={cn(
          container,
          "grid grid-cols-[minmax(0,_0.8fr)_minmax(0,_1.2fr)] gap-12 py-12 max-desktop:grid-cols-[minmax(0,_1fr)] max-desktop:gap-6 max-desktop:py-10",
        )}
      >
        <div>
          <Photo
            name="engineering-design"
            href="/services"
            alt="Architectural drawings and technical plans"
          />
        </div>
        <div>
          <h2>
            <AnimatedCopy>Engineering Across Disciplines</AnimatedCopy>
          </h2>
          <p>
            <AnimatedCopy>
              Our work spans building management, automation, HVAC controls,
              fire protection, security, lighting and parking systems. Projects
              call for technical understanding, collaboration and care in
              delivery.
            </AnimatedCopy>
          </p>
          <Link href="/services" className={textLink}>
            Explore How We Work
          </Link>
          <div>
            <h3>
              <AnimatedCopy>Interested in Working With Us?</AnimatedCopy>
            </h3>
            <p>
              <AnimatedCopy>
                No specific vacancies are listed here. Contact our team to ask
                about current opportunities and how to apply.
              </AnimatedCopy>
            </p>
            <a
              className={buttonVariants()}
              href="mailto:info@felixbd.com?subject=Career%20enquiry"
            >
              Ask About Opportunities
            </a>
          </div>
        </div>
      </section>
    </PageCanvas>
  );
}
