import { AnimatedCopy } from "@/components/site/animated-copy";
import { PageCanvas } from "@/components/site/page-canvas";
import { sitePageMetadata } from "@/lib/site-metadata";
import { pageCopy } from "@/lib/seo-copy";
import Link from "next/link";
import { profileResources } from "@/lib/profile-content";
import { Breadcrumbs, Photo } from "@/components/site/page-parts";
import { DisplayText } from "@/components/site/display-text";
import { photoAlt, serviceStages } from "@/lib/company-profile";
import { titleCase } from "@/lib/title-case";
import {
  container,
  profileArticle,
  profileText,
  textLink,
} from "@/components/site/styles";
import { cn } from "@/lib/utils";
export const metadata = sitePageMetadata(
  "/services",
  pageCopy.services.title,
  pageCopy.services.description,
);
const stagePhotos = [
  {
    name: "engineering-design",
    alt: "Engineering design shown in the Company Profile",
  },
  { name: "control-room", alt: "Control room shown in the Company Profile" },
  {
    name: "valve-installation",
    alt: "Valve installation shown in the Company Profile",
  },
];
function StageCopy({ title, text }: { title: string; text: string }) {
  return (
    <>
      <h2>
        <AnimatedCopy>{titleCase(title)}</AnimatedCopy>
      </h2>
      <p className={profileText}>
        <AnimatedCopy>{text}</AnimatedCopy>
      </p>
    </>
  );
}
export default function Services() {
  const [first, ...rest] = serviceStages;
  return (
    <PageCanvas id="main" className={profileArticle}>
      <Breadcrumbs items={[{ label: "Services" }]} />
      {/* Two independent columns, so each stage follows the one before instead of
          waiting for a photo to end. Stacked, the wrappers dissolve and the
          order utilities pair each stage with its photo. */}
      <div
        className={cn(
          container,
          "grid grid-cols-[repeat(2,_minmax(0,_1fr))] items-start gap-8 py-12 max-desktop:flex max-desktop:flex-col max-desktop:items-stretch max-desktop:gap-6",
        )}
      >
        <div className="min-w-0 max-desktop:contents">
          <h1 className="max-desktop:order-1 max-desktop:mb-0">
            <DisplayText text="Engineering services and support" />
          </h1>
          <section className="mt-10 max-desktop:order-3 max-desktop:mt-0">
            <StageCopy {...first} />
            <Link className={textLink} href="/solutions">
              Explore Our Technical Expertise
            </Link>
          </section>
          {rest.map((stage, i) => (
            <section
              key={stage.title}
              className={cn(
                "mt-8 border-t border-rule pt-8 max-desktop:mt-0",
                ["max-desktop:order-5", "max-desktop:order-7"][i],
              )}
            >
              <StageCopy {...stage} />
            </section>
          ))}
        </div>
        <div className="flex min-w-0 flex-col gap-8 max-desktop:contents">
          <Photo
            name="sector-industry"
            href="/contact"
            alt={photoAlt("sector-industry") ?? "Engineering systems"}
            priority
            className="max-desktop:order-2"
          />
          <Photo
            href="/contact"
            name={stagePhotos[0].name}
            alt={stagePhotos[0].alt}
            className="max-desktop:order-4"
          />
          <div className="grid grid-cols-2 items-start gap-8 max-desktop:contents">
            <Photo
              href="/contact"
              name={stagePhotos[1].name}
              alt={stagePhotos[1].alt}
              className="max-desktop:order-6"
              sizes="(max-width: 1024px) 100vw, 25vw"
            />
            <Photo
              href="/contact"
              name={stagePhotos[2].name}
              alt={stagePhotos[2].alt}
              className="max-desktop:order-8"
              sizes="(max-width: 1024px) 100vw, 25vw"
            />
          </div>
        </div>
      </div>
      <section>
        <div
          className={cn(
            container,
            "grid grid-cols-[minmax(180px,_0.7fr)_minmax(0,_2fr)] gap-10 border-t border-rule py-8 max-desktop:grid-cols-[minmax(0,_1fr)] max-desktop:gap-6 max-desktop:py-10",
          )}
        >
          <div>
            <h2>
              <AnimatedCopy>Resources & Capabilities</AnimatedCopy>
            </h2>
          </div>
          <ul className="m-0 list-none p-0">
            {profileResources.map((item) => (
              <li key={item} className="border-b border-rule py-3">
                <AnimatedCopy>{item}</AnimatedCopy>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </PageCanvas>
  );
}
