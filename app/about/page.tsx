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
  "m-0 max-w-[12ch] font-display font-bold tracking-[-0.025em] text-ink !text-[23px] phone:!text-[clamp(20.4px,1.87vw,28.9px)] !leading-[1]";
const dataText = "m-0 text-[17px] phone:text-[14px] leading-[1.4] text-ink";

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
          <p className="mb-5 font-data text-[16px] leading-[1.2] tracking-[0.12em] text-accent uppercase max-phone:text-[15px]">
            <AnimatedCopy>Who we are</AnimatedCopy>
          </p>
          <h1
            id="who-we-are"
            className="m-0 !mb-0 !pb-0 font-display !text-[clamp(30px,3.2vw,48px)] !leading-[1] tracking-[-0.04em] text-ink max-phone:!text-[calc(clamp(26px,7.4vw,30px)-1px)] phone:!text-[clamp(25.5px,2.72vw,40.8px)]"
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
              className="border-b border-rule py-4 text-[19px] text-ink first:pt-0 last:border-b-0 phone:text-[14px]"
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
                className="max-w-none [&_p]:m-0 [&_p]:max-w-none [&_p]:text-[17px] [&_p]:leading-[1.4] phone:[&_p]:text-[14px]"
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
          <blockquote className="mb-5 font-display text-[clamp(28px,3vw,42px)] leading-[1] font-bold tracking-[-0.025em] text-link max-phone:text-[27px]">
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
