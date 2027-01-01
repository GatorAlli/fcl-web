"use client";
import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import strips from "@/lib/logo-strips.json";
import { clients, partners } from "@/lib/company-profile";
import { clientSites, manufacturers } from "@/lib/official-sites";

type Logo = { name: string; id: string; href?: string };

const pitch = strips.width + strips.gap;

/**
 * One SVG from `npm run logos` holds every logo, in the order of
 * lib/logo-strips.json. The links are laid over it.
 */
function LogoStrip({
  src,
  logos,
  label,
}: {
  src: string;
  logos: Logo[];
  label: "client" | "partner";
}) {
  const [paused, setPaused] = useState(false);
  const isClient = label === "client";
  return (
    <div className="group relative overflow-hidden pt-2 pb-6 motion-reduce:overflow-x-auto">
      <div
        className={cn(
          "relative flex w-max animate-partner-pass group-hover:[animation-play-state:paused] group-has-[:focus-visible]:[animation-play-state:paused] has-[:focus-visible]:animate-none motion-reduce:animate-none",
          isClient && "[animation-duration:60s]!",
          paused && "[animation-play-state:paused]",
        )}
        onBlur={(event) => {
          // Focusing an off-screen logo scrolls the strip; undo that on leaving.
          if (!event.currentTarget.contains(event.relatedTarget)) {
            event.currentTarget.parentElement!.scrollLeft = 0;
          }
        }}
      >
        {(isClient ? [0, 1, 2] : [0, 1]).map((copy) => (
          <div
            className={cn(
              "shrink-0 motion-reduce:aria-[hidden=true]:hidden",
              // Fill wide viewports without changing the two-copy loop width.
              copy === 2 ? "absolute top-0 left-full" : "relative",
            )}
            key={copy}
            aria-hidden={copy > 0 ? true : undefined}
          >
            <Image
              src={src}
              alt=""
              width={Math.round(logos.length * pitch)}
              height={strips.height}
              unoptimized
              className="block h-[78px] w-auto max-w-none! max-phone:h-[62.4px]"
            />
            {logos.map(({ name, id, href }, index) => {
              const place = {
                className: "absolute inset-y-0",
                style: {
                  left: `${(index / logos.length) * 100}%`,
                  width: `${(strips.width / pitch / logos.length) * 100}%`,
                },
              };
              if (!href)
                return (
                  <span key={id} role="img" aria-label={name} {...place} />
                );
              return (
                <a
                  key={id}
                  {...place}
                  href={href}
                  aria-label={name}
                  target="_blank"
                  rel="noopener noreferrer"
                  // The repeated copy is clickable but not a second tab stop.
                  tabIndex={copy ? -1 : undefined}
                />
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
      src="/assets/logo-strips/partners.svg"
      logos={strips.partners.map((id) => {
        const logo = id.replace("partner-", "");
        return {
          name: partners.find((partner) => partner.logo === logo)!.name,
          id,
          href: manufacturers[logo].href,
        };
      })}
    />
  );
}

export function ClientStrip() {
  return (
    <LogoStrip
      label="client"
      src="/assets/logo-strips/clients.svg"
      logos={strips.clients.map((id) => ({
        name:
          clients[Number(id.replace("client-", "")) - 1] ??
          "Client reference from Company Profile",
        id,
        href: clientSites[id],
      }))}
    />
  );
}
