import Link from "next/link";
import type { ReactNode } from "react";
import { PageCanvas } from "./page-canvas";
import { PageIntro } from "./page-parts";
import { titleCase } from "@/lib/title-case";
import { container } from "./styles";
import { cn } from "@/lib/utils";

const policies = [
  { href: "/privacy/", title: "Privacy Policy" },
  { href: "/terms/", title: "Terms of Service" },
];

export type PolicySection = {
  id: string;
  title: string;
  body: ReactNode;
};

export function PolicyPage({
  title,
  intro,
  sections,
  summary,
}: {
  title: string;
  intro: string;
  sections: PolicySection[];
  summary: string[];
}) {
  return (
    <PageCanvas id="main">
      <PageIntro
        label={title}
        title={title}
        text={intro}
        tone="charcoal"
        navigation={
          <nav
            className="mb-5 flex flex-wrap gap-x-6 print:hidden"
            aria-label="Policy pages"
          >
            {policies.map((policy) => (
              <Link
                key={policy.href}
                href={policy.href}
                aria-current={policy.title === title ? "page" : undefined}
                className="inline-flex min-h-11 items-center border-b-2 border-transparent text-muted hover:text-ink aria-[current=page]:border-link aria-[current=page]:text-ink"
              >
                {policy.title}
              </Link>
            ))}
          </nav>
        }
      />
      <div
        className={cn(
          container,
          "grid grid-cols-[minmax(0,_1fr)] items-start gap-10 pb-16 min-[900px]:grid-cols-[11rem_minmax(0,_1fr)_clamp(15rem,25vw,24rem)] min-[900px]:gap-[clamp(32px,4vw,72px)]",
        )}
      >
        <nav
          className="hidden min-[900px]:sticky min-[900px]:top-24 min-[900px]:block min-[900px]:max-h-[calc(100dvh-112px)] min-[900px]:overflow-y-auto print:hidden"
          aria-labelledby="policy-contents"
        >
          <p
            id="policy-contents"
            className="mb-3 text-[13px] tracking-[0.1em] text-muted uppercase max-phone:text-[12px]"
          >
            On this page
          </p>
          <ul className="m-0 list-none border-s border-rule p-0">
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="block py-[7px] pl-[14px] text-[15px] leading-[1.2] text-muted hover:text-ink hover:underline hover:underline-offset-[3px] max-phone:text-[14px]"
                >
                  {section.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <article className="max-w-none text-[19.8px] leading-[1.4] max-phone:text-[16.5px] phone:text-[15.4px] [&_p:last-child]:mb-0 [&>section+section]:mt-8 [&>section+section]:border-t [&>section+section]:border-rule [&>section+section]:pt-8">
          {sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              aria-labelledby={`${section.id}-heading`}
            >
              <h2
                id={`${section.id}-heading`}
                className="mb-3.5 text-[clamp(19.8px,1.98vw,25.2px)] leading-[1] tracking-[-0.02em] max-phone:text-[18.9px]"
              >
                {titleCase(section.title)}
              </h2>
              {section.body}
            </section>
          ))}
        </article>
        <aside
          className="border border-t-[3px] border-rule border-t-link p-6 text-[16.5px] leading-[1.32] max-phone:text-[15.4px] min-[900px]:sticky min-[900px]:top-24 min-[900px]:max-h-[calc(100dvh-112px)] min-[900px]:overflow-y-auto"
          aria-labelledby="policy-summary"
        >
          <h2
            id="policy-summary"
            className="mb-3.5 text-[18px] leading-[1] tracking-[-0.02em] max-phone:text-[17.1px]"
          >
            The Short Version
          </h2>
          <ul className="mb-4 list-disc ps-[18px] [&>li+li]:mt-2">
            {summary.map((point) => (
              <li key={point} className="marker:text-link">
                {point}
              </li>
            ))}
          </ul>
          <p className="m-0 border-b border-rule pb-4 text-[14.3px] text-muted max-phone:text-[13.2px]">
            A summary only. The full text applies.
          </p>
          <p className="mt-4 mb-0">
            Questions? Email{" "}
            <a
              href="mailto:info@felixbd.com"
              className="underline underline-offset-[3px]"
            >
              info@felixbd.com
            </a>
          </p>
        </aside>
      </div>
    </PageCanvas>
  );
}
