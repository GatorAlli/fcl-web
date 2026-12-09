import Image from "next/image";
import { PageCanvas } from "@/components/site/page-canvas";
import { sitePageMetadata } from "@/lib/site-metadata";
import { pageCopy } from "@/lib/seo-copy";
import Link from "next/link";
import { asset, solutions } from "@/lib/company-profile";
import { Breadcrumbs, PageIntro } from "@/components/site/page-parts";
import { titleCase } from "@/lib/title-case";
import { container } from "@/components/site/styles";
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
      <div className={container}>
        <ul className="my-[1em] grid list-none grid-cols-[repeat(12,_minmax(0,_1fr))] gap-4 p-0 pt-4 pb-12 max-[901px]:grid-cols-[repeat(3,_minmax(0,_1fr))] max-[561px]:grid-cols-[repeat(2,_minmax(0,_1fr))]">
          {orderedSolutions.map((s) => (
            <li
              key={s.slug}
              className="col-span-2 nth-[7]:col-start-2 max-[901px]:col-span-1 max-[901px]:nth-[7]:col-start-auto"
            >
              <Link
                href={`/solutions/${s.slug}`}
                className="group relative block aspect-[3/4] overflow-hidden bg-brand-wash text-surface"
              >
                <Image
                  src={asset(s.cardImage ?? s.image)}
                  alt=""
                  fill
                  sizes="(max-width: 700px) 50vw, 17vw"
                  unoptimized
                  className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05] group-focus-visible:scale-[1.05] motion-reduce:transition-none"
                />
                <span
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgb(0_0_0/0.65),transparent_50%)]"
                  aria-hidden="true"
                />
                <span className="absolute right-[18px] bottom-[18px] left-[18px] text-[19px] leading-[1.25] font-medium">
                  <span className="bg-[linear-gradient(currentColor,currentColor)] box-decoration-clone bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-1 [transition:background-size_300ms_cubic-bezier(0.22,1,0.36,1),color_300ms] group-hover:bg-[length:100%_2px] group-hover:text-link group-focus-visible:bg-[length:100%_2px] group-focus-visible:text-link motion-reduce:transition-none">
                    {titleCase(s.title)}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </PageCanvas>
  );
}
