import { Breadcrumbs } from "@/components/site/page-parts";
import { Block, Lines, LoadingScreen } from "@/components/site/route-loading";
import {
  container,
  profileArticle,
  profileTitlePlaceholder,
  solutionBody,
  solutionBodyText,
  solutionColumns,
  solutionFrame,
  solutionLead,
  solutionMediaColumn,
  solutionTextColumn,
  solutionTopRow,
} from "@/components/site/styles";
import { cn } from "@/lib/utils";

const paragraphs = [
  ["w-full", "w-[96%]", "w-[98%]", "w-3/5"],
  ["w-[97%]", "w-full", "w-[94%]", "w-[98%]", "w-2/5"],
];

export default function Loading() {
  return (
    <LoadingScreen label="Loading solution…" className={profileArticle}>
      <div className={cn(container, solutionFrame)}>
        <div className={solutionTopRow}>
          <Breadcrumbs
            items={[{ label: "Solutions", href: "/solutions" }]}
            className="m-0"
          />
          <Block className="my-3 h-5 w-28" />
        </div>
        <div className={solutionColumns}>
          <div className={solutionTextColumn}>
            <header className="max-desktop:order-1">
              <div aria-hidden="true" className={profileTitlePlaceholder}>
                <Lines widths={["w-11/12", "w-3/5"]} />
              </div>
              <p aria-hidden="true" className={solutionLead}>
                <Lines widths={["w-full", "w-4/5", "w-1/2"]} phoneExtra={1} />
              </p>
            </header>
            <div aria-hidden="true" className={solutionBody}>
              {paragraphs.map((widths, index) => (
                <p key={index} className={cn("max-w-[72ch]", solutionBodyText)}>
                  <Lines widths={widths} />
                </p>
              ))}
            </div>
          </div>
          <div className={solutionMediaColumn}>
            <Block className="aspect-[3/2] w-full max-desktop:order-2" />
            <Block className="aspect-[3/2] w-full max-desktop:order-4" />
          </div>
        </div>
      </div>
    </LoadingScreen>
  );
}
