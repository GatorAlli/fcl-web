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
      className="expertise-section"
      action={{ href: "/solutions", label: "All Solutions" }}
    >
      <figure className="expertise-image">
        <Photo
          href="https://www.control4.com/"
          name="home-automation"
          alt="Contemporary residential interior"
        />
      </figure>
      <ul className="expertise-index">
        {solutionGroups.flatMap(([key]) =>
          solutions
            .filter((s) => s.group === key)
            .map((s) => (
              <li key={s.slug}>
                <AnimatedCopy>
                  <Link href={`/solutions/${s.slug}`}>
                    {titleCase(s.short)}
                  </Link>
                </AnimatedCopy>
              </li>
            )),
        )}
      </ul>
    </EditorialSection>
  );
}
