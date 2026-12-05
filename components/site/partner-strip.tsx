"use client";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { CompanyLogo } from "./company-logo";
import { clients, partners } from "@/lib/company-profile";
import { clientSites, manufacturers } from "@/lib/official-sites";

type Logo = { name: string; id: string; href?: string };

function LogoStrip({
  logos,
  label,
  slow = false,
}: {
  logos: Logo[];
  label: string;
  slow?: boolean;
}) {
  const [paused, setPaused] = useState(false);
  return (
    <div className={cn("partner-strip", paused && "is-paused")}>
      <div
        className={cn(
          "partner-strip-track",
          slow && "[animation-duration:256s]!",
        )}
        onBlur={(event) => {
          // Focusing an off-screen logo scrolls the strip; undo that on leaving.
          if (!event.currentTarget.contains(event.relatedTarget)) {
            event.currentTarget.parentElement!.scrollLeft = 0;
          }
        }}
      >
        {[0, 1].map((copy) => (
          <div
            className="partner-strip-group"
            key={copy}
            aria-hidden={copy === 1 ? true : undefined}
          >
            {logos.map(({ name, id, href }) => {
              const logo = (
                <CompanyLogo
                  key={id}
                  name={id}
                  alt={copy ? "" : name}
                  width={150}
                  height={78}
                />
              );
              if (!href) return logo;
              return (
                <a
                  key={id}
                  className="block shrink-0"
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  // The repeated copy is clickable but not a second tab stop.
                  tabIndex={copy ? -1 : undefined}
                >
                  {logo}
                </a>
              );
            })}
          </div>
        ))}
      </div>
      <button
        type="button"
        className="partner-motion-control sr-only"
        onClick={() => setPaused((value) => !value)}
        aria-label={`${paused ? "Resume" : "Pause"} ${label} logos`}
      >
        {paused ? `Resume ${label} logos` : `Pause ${label} logos`}
      </button>
    </div>
  );
}

export function PartnerStrip() {
  return (
    <LogoStrip
      label="partner"
      logos={partners.map(({ name, logo }) => ({
        name,
        id: `partner-${logo}`,
        href: manufacturers[logo].href,
      }))}
    />
  );
}

export function ClientStrip() {
  return (
    <LogoStrip
      label="client"
      slow
      logos={Array.from({ length: 64 }, (_, index) => {
        const id = `client-${String(index + 1).padStart(2, "0")}`;
        return {
          name: clients[index] ?? "Client reference from Company Profile",
          id,
          href: clientSites[id],
        };
      })}
    />
  );
}
