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
    <div className="group relative overflow-hidden pt-2 pb-6">
      <div
        className={cn(
          "flex w-max animate-partner-pass group-hover:[animation-play-state:paused] group-has-[:focus-visible]:[animation-play-state:paused] has-[:focus-visible]:animate-none motion-reduce:w-full motion-reduce:animate-none",
          slow && "[animation-duration:256s]!",
          paused && "[animation-play-state:paused]",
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
            className="flex shrink-0 items-center gap-[57.6px] pr-[57.6px] motion-reduce:flex-wrap motion-reduce:gap-[21.6px] motion-reduce:p-0 motion-reduce:aria-[hidden=true]:hidden max-phone:gap-9 max-phone:pr-9"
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
                  className="w-[150px] shrink-0 max-phone:w-[120px]"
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
        className="sr-only focus-visible:absolute focus-visible:right-0 focus-visible:bottom-0 focus-visible:h-auto focus-visible:w-auto focus-visible:border focus-visible:border-brand focus-visible:bg-surface focus-visible:px-3 focus-visible:py-2 focus-visible:text-ink focus-visible:[clip-path:none] motion-reduce:hidden"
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
