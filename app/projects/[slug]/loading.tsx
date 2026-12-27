import Link from "next/link";
import { Breadcrumbs } from "@/components/site/page-parts";
import { Block, Lines, LoadingScreen } from "@/components/site/route-loading";
import {
  container,
  projectActions,
  projectColumns,
  projectFacts,
  projectTitle,
  textLink,
} from "@/components/site/styles";
import { brochure } from "@/lib/company-profile";
import { cn } from "@/lib/utils";

export default function Loading() {
  return (
    <LoadingScreen label="Loading project…">
      <div className={cn(container, projectColumns)}>
        <div>
          <Breadcrumbs items={[{ label: "Projects", href: "/projects" }]} />
          <div
            aria-hidden="true"
            className={cn("mb-6", projectTitle, "leading-[1]")}
          >
            <Lines widths={["w-4/5", "w-2/5"]} phoneExtra={1} />
          </div>
          <p aria-hidden="true">
            <Lines widths={["w-3/5"]} />
          </p>
          <dl className={projectFacts}>
            <dt>Sector</dt>
            <dd aria-hidden="true">
              <Lines widths={["w-32"]} />
            </dd>
          </dl>
          <div className={projectActions}>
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
          <Block className="aspect-[3/2] w-full" />
        </div>
      </div>
    </LoadingScreen>
  );
}
