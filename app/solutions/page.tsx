import { PageCanvas } from "@/components/site/page-canvas";
import { sitePageMetadata } from "@/lib/site-metadata";
import { pageCopy } from "@/lib/seo-copy";
import {
  orderedSolutions,
  SolutionCard,
} from "@/components/site/solution-card";
import { Breadcrumbs, PageIntro } from "@/components/site/page-parts";
import { container } from "@/components/site/styles";
export const metadata = sitePageMetadata(
  "/solutions",
  pageCopy.solutions.title,
  pageCopy.solutions.description,
);
export default function Solutions() {
  return (
    <PageCanvas id="main">
      <Breadcrumbs items={[{ label: "Solutions" }]} />
      <PageIntro
        label="OUR EXPERTISE"
        title="Solutions & systems."
        className="pb-0"
      />
      <div className={container}>
        <ul className="mb-[1em] grid list-none grid-cols-[repeat(12,_minmax(0,_1fr))] gap-4 p-0 pb-12 max-[901px]:grid-cols-[repeat(3,_minmax(0,_1fr))] max-[561px]:grid-cols-[repeat(2,_minmax(0,_1fr))]">
          {orderedSolutions.map((s) => (
            <li
              key={s.slug}
              className="col-span-2 nth-[7]:col-start-2 max-[901px]:col-span-1 max-[901px]:nth-[7]:col-start-auto"
            >
              <SolutionCard solution={s} />
            </li>
          ))}
        </ul>
      </div>
    </PageCanvas>
  );
}
