import { AnimatedCopy } from "@/components/site/animated-copy";
import { sitePageMetadata } from "@/lib/site-metadata";
import { pageCopy } from "@/lib/seo-copy";
import { PageCanvas } from "@/components/site/page-canvas";
import { ProfileProse } from "@/components/site/profile-prose";
import { profileAbout, profileReasons } from "@/lib/profile-content";
import { DisplayText } from "@/components/site/display-text";
import { LeadershipProfile } from "@/components/site/leadership-profile";
import { director, managingDirector } from "@/lib/leadership";
import { companyPurpose, companyResources } from "@/lib/company-data";
import { brochure } from "@/lib/company-profile";
import { titleCase } from "@/lib/title-case";
import {
  buttonVariants,
  container,
  profileArticle,
} from "@/components/site/styles";
import { cn } from "@/lib/utils";

export const metadata = sitePageMetadata(
  "/about",
  pageCopy.about.title,
  pageCopy.about.description,
);

const dataRow =
  "grid grid-cols-[minmax(180px,_0.6fr)_minmax(0,_2fr)] items-start gap-12 border-t border-rule py-10 max-desktop:grid-cols-[minmax(0,_1fr)] max-desktop:gap-6 max-narrow:py-8";
const dataTitle =
  "m-0 max-w-[12ch] font-display font-bold tracking-[-0.025em] text-ink !text-[20.7px] phone:!text-[clamp(18.36px,1.68vw,26.01px)] !leading-[1]";
const dataText = "m-0 text-[18.7px] phone:text-[15.4px] leading-[1.4] text-ink";

export default function About() {
  return (
    <PageCanvas
      id="main"
      className={cn(
        container,
        profileArticle,
        "bg-paper pt-16 pb-8 text-ink max-desktop:pt-10",
      )}
    >
      {/* Leadership: photo left (Managing Director), photo right (Director) */}
      <section aria-label="Leadership">
        <LeadershipProfile member={managingDirector} photoSide="left" />
        <LeadershipProfile member={director} photoSide="right" />
      </section>

      {/* Who we are: centred heading, full-width copy */}
      <section className="pt-10 pb-6" aria-labelledby="who-we-are">
        <header className="!mb-0 !min-h-0 !pb-0 text-center">
          <p className="mb-5 font-data text-[17.6px] leading-[1.2] tracking-[0.12em] text-accent uppercase max-phone:text-[16.5px]">
            <AnimatedCopy>Who we are</AnimatedCopy>
          </p>
          <h1
            id="who-we-are"
            className="m-0 !mb-0 !pb-0 text-center font-display !text-[clamp(27px,2.88vw,43.2px)] !leading-[1] tracking-[-0.04em] text-ink max-phone:!text-[calc(clamp(23.4px,6.66vw,27px)-0.9px)] phone:!text-[clamp(22.95px,2.45vw,36.72px)]"
          >
            <DisplayText text="About Felix Controls" />
          </h1>
        </header>
        <div className="mx-auto !mt-4 max-w-7xl py-8 !pt-0 max-phone:py-6 [&_p]:!max-w-none [&>div]:!max-w-none">
          <ProfileProse paragraphs={profileAbout} />
        </div>
      </section>

      {/* --- REMAINDER OF ORIGINAL PAGE CONTENT (100% UNTOUCHED) --- */}
      <section aria-label="Mission, vision and objective">
        {companyPurpose.map(([title, text]) => (
          <div className={dataRow} key={title}>
            <h2 className={dataTitle}>
              <AnimatedCopy>{titleCase(title)}</AnimatedCopy>
            </h2>
            <p className={dataText}>
              <AnimatedCopy>{text}</AnimatedCopy>
            </p>
          </div>
        ))}
      </section>
      <section className={dataRow}>
        <h2 className={dataTitle}>
          <AnimatedCopy>Resources and Capabilities</AnimatedCopy>
        </h2>
        <ul className="m-0 list-none p-0">
          {companyResources.map((fact) => (
            <li
              key={fact}
              className="border-b border-rule py-4 text-[20.9px] text-ink first:pt-0 last:border-b-0 phone:text-[15.4px]"
            >
              <AnimatedCopy>{fact}</AnimatedCopy>
            </li>
          ))}
        </ul>
      </section>
      <section className={dataRow}>
        <h2 className={dataTitle}>
          <AnimatedCopy>Reasons to Choose Felix</AnimatedCopy>
        </h2>
        <div className="grid gap-6">
          {profileReasons.map((reason) => (
            <div key={reason.title}>
              <h3 className="m-0 text-link">
                <AnimatedCopy>{titleCase(reason.title)}</AnimatedCopy>
              </h3>
              <ProfileProse
                paragraphs={[reason.text]}
                className="max-w-none [&_p]:m-0 [&_p]:max-w-none [&_p]:text-[18.7px] [&_p]:leading-[1.4] phone:[&_p]:text-[15.4px]"
              />
            </div>
          ))}
        </div>
      </section>
      <section className={dataRow}>
        <h2 className={dataTitle}>
          <AnimatedCopy>Profile Statement</AnimatedCopy>
        </h2>
        <figure>
          <blockquote className="mb-5 font-display text-[clamp(25.2px,2.7vw,37.8px)] leading-[1] font-bold tracking-[-0.025em] text-link max-phone:text-[24.3px]">
            <AnimatedCopy>
              “One of the leading system integrators in Bangladesh”
            </AnimatedCopy>
          </blockquote>
        </figure>
      </section>
      <section className={cn(dataRow, "items-center py-8")}>
        <h2 className={dataTitle}>
          <AnimatedCopy>Download</AnimatedCopy>
        </h2>
        <div>
          <a
            href={brochure}
            download
            className={cn(
              buttonVariants({ variant: "primary" }),
              "py-3.5 font-reading text-[16px] leading-[1.2] max-phone:text-[15px]",
            )}
            data-analytics-event="brochure_download_click"
          >
            Company Profile 2025 (PDF)
          </a>
        </div>
      </section>
    </PageCanvas>
  );
}
