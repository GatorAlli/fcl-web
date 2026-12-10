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
      <h2
        id="about-heading"
        className="font-impact text-[clamp(42px,6vw,96px)] leading-[1] font-normal text-link max-phone:text-[39px] phone:text-[clamp(35.7px,5.1vw,81.6px)]"
      >
        <DisplayText text="About Felix" />
      </h2>
      <div className="grid grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] items-start gap-12 max-desktop:grid-cols-[minmax(0,1fr)] max-desktop:gap-8">
        <div>
          <p className="text-[17px] leading-[1.28] phone:text-[14px]">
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
          <blockquote className="m-0 text-[clamp(14px,6.5cqw,48px)] leading-[1] font-bold tracking-tight text-white max-phone:text-[calc(clamp(14px,6.5cqw,48px)-1px)]">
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
