import { AnimatedCopy } from "@/components/site/animated-copy";
import { PageCanvas } from "@/components/site/page-canvas";
import { sitePageMetadata } from "@/lib/site-metadata";
import { pageCopy } from "@/lib/seo-copy";
import Link from "next/link";
import { CompanyLogo } from "@/components/site/company-logo";
import { brochure, clients } from "@/lib/company-profile";
import { clientSites } from "@/lib/official-sites";
import { DisplayText } from "@/components/site/display-text";
import { Photo } from "@/components/site/page-parts";
import { container, sectionAction, textLink } from "@/components/site/styles";
import { cn } from "@/lib/utils";
export const metadata = sitePageMetadata(
  "/clients",
  pageCopy.clients.title,
  pageCopy.clients.description,
);

const logoCell =
  "grid min-h-[100px] place-items-center border border-rule bg-surface px-3 py-5";
export default function Clients() {
  return (
    <PageCanvas id="main">
      <header
        className={cn(
          container,
          "grid grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] items-start gap-12 py-12 max-desktop:grid-cols-[minmax(0,1fr)] max-desktop:gap-8",
        )}
      >
        <div>
          <h1>
            <DisplayText text="Our clients" />
          </h1>
          <div>
            <Link href="/projects" className={sectionAction}>
              Reference Projects
            </Link>
          </div>
        </div>
        <Photo
          name="control-room"
          href="/projects"
          alt="Electrical controls in an industrial environment"
          priority
        />
      </header>
      <div>
        <section
          className={cn(
            container,
            "grid grid-cols-[repeat(8,minmax(0,1fr))] gap-4 py-[24px_48px] max-desktop:grid-cols-[repeat(4,minmax(0,1fr))] max-desktop:gap-3 max-narrow:grid-cols-[repeat(2,minmax(0,1fr))]",
          )}
          aria-label="Complete client reference board from the Company Profile"
        >
          {Array.from({ length: 64 }, (_, i) => {
            const id = `client-${String(i + 1).padStart(2, "0")}`;
            const href = clientSites[id];
            const logo = (
              <CompanyLogo
                name={id}
                width={150}
                height={78}
                alt={clients[i] ?? "Client reference from Company Profile"}
                className="w-full max-w-[150px] min-w-0"
              />
            );
            return href ? (
              <a
                key={id}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(logoCell, "hover:border-link")}
              >
                {logo}
              </a>
            ) : (
              <div key={id} className={logoCell}>
                {logo}
              </div>
            );
          })}
        </section>
      </div>
      <section className={container}>
        <p>
          <AnimatedCopy>
            Client references from the Felix Controls Company Profile.
          </AnimatedCopy>
        </p>
        <a
          href={`${brochure}#page=6`}
          className={textLink}
          target="_blank"
          rel="noopener noreferrer"
        >
          View Original References
        </a>
      </section>
    </PageCanvas>
  );
}
