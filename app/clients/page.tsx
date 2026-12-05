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
export const metadata = sitePageMetadata(
  "/clients",
  pageCopy.clients.title,
  pageCopy.clients.description,
);
export default function Clients() {
  return (
    <PageCanvas id="main" className="clients-page">
      <header className="fcl-container clients-masthead with-film">
        <div>
          <h1>
            <DisplayText text="Our clients" />
          </h1>
          <div className="clients-intro-row">
            <Link href="/projects" className="section-action">
              Reference projects
            </Link>
          </div>
        </div>
        <Photo
          name="control-room"
          href="/projects"
          alt="Electrical controls in an industrial environment"
          priority
          className="clients-masthead-film"
        />
      </header>
      <div className="clients-reference-band">
        <section
          className="fcl-container client-logo-board"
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
              />
            );
            return href ? (
              <a key={id} href={href} target="_blank" rel="noopener noreferrer">
                {logo}
              </a>
            ) : (
              <div key={id}>{logo}</div>
            );
          })}
        </section>
      </div>
      <section className="fcl-container profile-download-row">
        <p>
          <AnimatedCopy>
            Client references from the Felix Controls Company Profile.
          </AnimatedCopy>
        </p>
        <a
          href={`${brochure}#page=6`}
          className="fcl-link"
          target="_blank"
          rel="noopener noreferrer"
        >
          View original references
        </a>
      </section>
    </PageCanvas>
  );
}
