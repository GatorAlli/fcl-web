import { AnimatedCopy } from "@/components/site/animated-copy";
import { PageCanvas } from "@/components/site/page-canvas";
import { sitePageMetadata } from "@/lib/site-metadata";
import { pageCopy } from "@/lib/seo-copy";
import Link from "next/link";
import { solutions } from "@/lib/company-profile";
import { Breadcrumbs, PageIntro, Photo } from "@/components/site/page-parts";
import { titleCase } from "@/lib/title-case";
export const metadata = sitePageMetadata(
  "/solutions",
  pageCopy.solutions.title,
  pageCopy.solutions.description,
);
export default function Solutions() {
  return (
    <PageCanvas id="main">
      <Breadcrumbs items={[{ label: "Solutions" }]} />
      <PageIntro label="OUR EXPERTISE" title="Solutions & systems." />
      <div className="fcl-container solution-index">
        {[
          "Building & industrial systems",
          "Connected spaces",
          "Safety & security",
          "HVAC & field products",
        ].map((group) => (
          <section key={group} className="solution-group">
            <h2>
              <AnimatedCopy>{titleCase(group)}</AnimatedCopy>
            </h2>
            <div className="solution-editorial-grid">
              {solutions
                .filter((s) => s.group === group)
                .map((s) => (
                  <Link
                    href={`/solutions/${s.slug}`}
                    className="solution-editorial"
                    key={s.slug}
                  >
                    <Photo
                      name={s.image}
                      alt={`${s.partner} systems pictured in the Felix Company Profile`}
                    />
                    <span className="fcl-label">{s.partner}</span>
                    <h3>
                      <AnimatedCopy>{titleCase(s.title)}</AnimatedCopy>
                    </h3>
                    <p>
                      <AnimatedCopy>{s.intro}</AnimatedCopy>
                    </p>
                  </Link>
                ))}
            </div>
          </section>
        ))}
      </div>
    </PageCanvas>
  );
}
