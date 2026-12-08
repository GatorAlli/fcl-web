import Image from "next/image";
import { PageCanvas } from "@/components/site/page-canvas";
import { sitePageMetadata } from "@/lib/site-metadata";
import { pageCopy } from "@/lib/seo-copy";
import Link from "next/link";
import { asset, solutions } from "@/lib/company-profile";
import { Breadcrumbs, PageIntro } from "@/components/site/page-parts";
import { titleCase } from "@/lib/title-case";
export const metadata = sitePageMetadata(
  "/solutions",
  pageCopy.solutions.title,
  pageCopy.solutions.description,
);
const groupOrder = [
  "Building & industrial systems",
  "Connected spaces",
  "Safety & security",
  "HVAC & field products",
];
const orderedSolutions = groupOrder.flatMap((group) =>
  solutions.filter((s) => s.group === group),
);
export default function Solutions() {
  return (
    <PageCanvas id="main">
      <Breadcrumbs items={[{ label: "Solutions" }]} />
      <PageIntro label="OUR EXPERTISE" title="Solutions & systems." />
      <div className="fcl-container">
        <ul className="solution-slice-grid">
          {orderedSolutions.map((s) => (
            <li key={s.slug}>
              <Link href={`/solutions/${s.slug}`} className="solution-slice">
                <Image
                  src={asset(s.cardImage ?? s.image)}
                  alt=""
                  fill
                  sizes="(max-width: 700px) 50vw, 17vw"
                  unoptimized
                />
                <span className="solution-slice-shade" aria-hidden="true" />
                <span className="solution-slice-title">
                  {titleCase(s.title)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </PageCanvas>
  );
}
