import { AnimatedCopy } from "@/components/site/animated-copy";
import Link from "next/link";
import { solutions, solutionGroups } from "@/lib/company-profile";
import { Photo, EditorialSection } from "./page-parts";
import { titleCase } from "@/lib/title-case";

export function HomeExpertise() {
  return (
    <EditorialSection
      title="Solutions & services"
      headingId="expertise-heading"
      id="solutions"
      titleClassName="font-impact font-normal tracking-[-0.035em] text-link"
      bodyClassName="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-x-12 gap-y-8 max-desktop:grid-cols-[minmax(0,1fr)] max-desktop:gap-6"
      action={{ href: "/solutions", label: "All Solutions" }}
    >
      <figure className="relative m-0 min-h-[320px] max-desktop:min-h-0">
        <Photo
          href="https://www.control4.com/"
          name="home-automation"
          alt="Contemporary residential interior"
          className="absolute inset-0 aspect-auto max-desktop:static max-desktop:aspect-[4/3]"
        />
      </figure>
      <ul className="grid auto-cols-[minmax(0,1fr)] grid-flow-col grid-rows-[repeat(4,auto)] content-start gap-x-8 max-desktop:grid-flow-row max-desktop:grid-rows-none">
        {solutionGroups.flatMap(([key]) =>
          solutions
            .filter((s) => s.group === key)
            .map((s) => (
              <li
                key={s.slug}
                className="flex items-center border-b border-rule py-3 nth-[4n+1]:border-t max-desktop:nth-[4n+1]:border-t-0"
              >
                <AnimatedCopy>
                  <Link
                    href={`/solutions/${s.slug}`}
                    className="inline-flex min-h-11 py-2 text-ink hover:text-link"
                  >
                    {titleCase(s.title)}
                  </Link>
                </AnimatedCopy>
              </li>
            )),
        )}
      </ul>
    </EditorialSection>
  );
}
