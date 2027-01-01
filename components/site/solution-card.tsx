import Image from "next/image";
import Link from "next/link";
import { asset, solutionGroups, solutions } from "@/lib/company-profile";
import { titleCase } from "@/lib/title-case";

/** Solutions in group order, as the /solutions grid and the home page carousel list them. */
export const orderedSolutions = solutionGroups.flatMap(([group]) =>
  solutions.filter((solution) => solution.group === group),
);

/** Photograph card with the solution name over it. */
export function SolutionCard({
  solution,
}: {
  solution: (typeof solutions)[number];
}) {
  return (
    <Link
      href={`/solutions/${solution.slug}`}
      className="group relative block aspect-[3/4] overflow-hidden bg-brand-wash text-surface"
    >
      <Image
        src={asset(solution.cardImage ?? solution.image)}
        alt=""
        fill
        // Twice the card's width: a landscape photo is cropped to fill a portrait card.
        sizes="(max-width: 650px) 90vw, (max-width: 1024px) 62vw, 31vw"
        className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05] group-focus-visible:scale-[1.05] motion-reduce:transition-none"
      />
      <span
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgb(0_0_0/0.65),transparent_50%)]"
        aria-hidden="true"
      />
      <span className="absolute right-[18px] bottom-[18px] left-[18px] text-left text-[19px] leading-[1] font-medium hyphens-none transition-[color,text-shadow] duration-300 group-hover:text-link group-hover:text-shadow-[0_1px_3px_rgb(0_0_0/0.6),0_2px_10px_rgb(0_0_0/0.5)] group-focus-visible:text-link group-focus-visible:text-shadow-[0_1px_3px_rgb(0_0_0/0.6),0_2px_10px_rgb(0_0_0/0.5)] motion-reduce:transition-none max-phone:text-[18px]">
        {titleCase(solution.title)}
      </span>
    </Link>
  );
}
