import { AnimatedCopy } from "@/components/site/animated-copy";
import Link from "next/link";
import { foundingStatement } from "@/lib/company-data";
import { DisplayText } from "./display-text";
import { CountUpNumber } from "./count-up-number";
import { cn } from "@/lib/utils";
import { buttonVariants, container } from "./styles";
export function Company() {
  return (
    <section
      className={cn(container, "pt-7 pb-14 max-desktop:pb-12 max-phone:pb-10")}
      id="about"
      aria-labelledby="about-heading"
    >
      <div className="grid grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] items-start gap-12 max-desktop:grid-cols-[minmax(0,1fr)] max-desktop:gap-8">
        <div>
          <h2
            id="about-heading"
            className="font-impact text-[clamp(37.8px,5.4vw,86.4px)] leading-[1] font-normal text-link max-phone:text-[35.1px] phone:text-[clamp(32.13px,4.59vw,73.44px)]"
          >
            <DisplayText text="About Felix" />
          </h2>
          <p className="text-[18.7px] leading-[1.28] phone:text-[15.4px]">
            <AnimatedCopy>{foundingStatement}</AnimatedCopy>
          </p>
          <Link
            href="/about"
            className={buttonVariants({ variant: "secondary" })}
          >
            Read more about Felix
          </Link>
        </div>
        <div className="@container min-w-0">
          <blockquote className="m-0 text-[clamp(12.6px,5.85cqw,43.2px)] leading-[1] font-bold tracking-tight text-white max-phone:text-[calc(clamp(12.6px,5.85cqw,43.2px)-0.9px)]">
            <AnimatedCopy>
              <span className="block whitespace-nowrap">
                We advise, we design,
              </span>{" "}
              <span className="block whitespace-nowrap">
                we assess and we <span className="text-accent">deliver.</span>
              </span>
            </AnimatedCopy>
          </blockquote>
          <dl className="mt-8! mb-0! grid grid-cols-1 gap-6 min-[480px]:grid-cols-3">
            {[
              { value: 400, label: "Projects" },
              { value: 100, label: "Customers" },
              { value: 15, label: "Years" },
            ].map(({ value, label }) => (
              <div
                key={label}
                className="flex min-w-0 flex-col items-center border border-white p-4 text-center text-white"
              >
                <dt className="mt-3 text-xs leading-[1.07] font-bold tracking-[0.14em] uppercase max-phone:text-[11px]">
                  {label}
                </dt>
                <dd className="-order-1 m-0 text-[clamp(36px,3.5vw,56px)] leading-none font-bold tracking-tight max-phone:text-[35px]">
                  <CountUpNumber value={value} />
                  <span className="text-[0.6em]">+</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
