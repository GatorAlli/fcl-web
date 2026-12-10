import { serviceStages } from "@/lib/company-profile";
import { AnimatedCopy } from "@/components/site/animated-copy";
import { Hero } from "@/components/site/hero";
import { Company } from "@/components/site/company";
import { HomeExpertise } from "@/components/site/home-expertise";
import { HomeSectors } from "@/components/site/home-sectors";
import { Photo, EditorialSection } from "@/components/site/page-parts";
import { HomeProjectShowcase } from "@/components/site/project-showcase";
import { ClientStrip, PartnerStrip } from "@/components/site/partner-strip";
import Link from "next/link";
import { DisplayText } from "@/components/site/display-text";
import {
  homeDescription,
  sitePageMetadata,
  siteName,
} from "@/lib/site-metadata";
import { titleCase } from "@/lib/title-case";
import { cn } from "@/lib/utils";
import { container, sectionAction } from "@/components/site/styles";

export const metadata = sitePageMetadata("/", siteName, homeDescription);

// Light band used by the partner and client strips on the home page.
const stripSection = cn(container, "bg-surface py-9 text-paper max-phone:py-7");

const stripHeading =
  "mb-4 flex items-center justify-between gap-8 max-desktop:block";

const stripTitle =
  "m-0 text-[clamp(36px,4.2vw,68px)] phone:text-[clamp(30.6px,3.57vw,57.8px)] leading-[1.08] tracking-[-0.045em]";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <div className="bg-paper text-ink">
        <Company />
        <section
          className={stripSection}
          aria-labelledby="home-partners-heading"
        >
          <div className={stripHeading}>
            <h2 id="home-partners-heading" className={stripTitle}>
              <DisplayText text="Technology partners" />
            </h2>
            <Link
              href="/partners"
              className={cn(sectionAction, "text-brand max-desktop:mt-4")}
            >
              Meet Our Partners
            </Link>
          </div>
          <PartnerStrip />
        </section>

        <HomeExpertise />

        <HomeSectors />

        <EditorialSection
          title="Reference projects"
          headingId="selected-work-title"
          id="projects"
          titleClassName="font-impact font-normal text-link tracking-[-0.035em]"
          action={{ href: "/projects", label: "All Projects" }}
        >
          <p>
            <AnimatedCopy>
              From Dhaka Metro Rail to hospitals and pharmaceutical facilities.
            </AnimatedCopy>
          </p>
          <HomeProjectShowcase />
        </EditorialSection>

        <section
          className={stripSection}
          aria-labelledby="home-clients-heading"
        >
          <div className={stripHeading}>
            <h2 id="home-clients-heading" className={stripTitle}>
              <DisplayText text="Our clients" />
            </h2>
            <Link
              href="/clients"
              className={cn(sectionAction, "text-brand max-desktop:mt-4")}
            >
              Meet Our Clients
            </Link>
          </div>
          <ClientStrip />
        </section>

        <div className="bg-brand text-surface">
          <EditorialSection
            title="Engineering services"
            headingId="delivery-heading"
            titleClassName="text-surface"
            actionClassName="border-surface text-surface hover:bg-surface hover:text-brand"
            bodyClassName="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-12 max-desktop:grid-cols-[minmax(0,1fr)] max-desktop:gap-6"
            action={{ href: "/services", label: "Our Services" }}
          >
            <Photo
              name="engineering-design"
              href="/services"
              alt="Engineering drawings and project plans"
              className="aspect-[4/3] desktop:aspect-auto"
              imgClassName="desktop:absolute desktop:inset-0 desktop:h-full desktop:object-cover"
            />
            <div>
              <ol className="grid gap-7">
                {serviceStages.map((step) => (
                  <li key={step.title} className="block">
                    <AnimatedCopy>
                      <h3 className="m-0 mb-3">{titleCase(step.title)}</h3>
                      <p className="m-0 max-w-[65ch]">{step.text}</p>
                    </AnimatedCopy>
                  </li>
                ))}
              </ol>
            </div>
          </EditorialSection>
        </div>
      </div>
    </main>
  );
}
