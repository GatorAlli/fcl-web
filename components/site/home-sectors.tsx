"use client";
import { AnimatedCopy } from "@/components/site/animated-copy";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { asset, referenceProjects } from "@/lib/company-profile";
import { Photo, EditorialSection } from "./page-parts";
import { BrandSelect } from "./brand-select";
import { WideChevronIcon } from "./direction-icon";
import { cropScale } from "@/lib/project-photography";
import { titleCase } from "@/lib/title-case";

const sectors = [
  {
    slug: "pharmaceuticals",
    title: "Pharmaceuticals",
    image: "project-square",
    text: "Tightly controlled temperature, humidity and pressure keep production compliant and product safe. We deliver building management, monitoring and fire protection systems for pharmaceutical plants.",
  },
  {
    slug: "commercial",
    title: "Commercial",
    image: "project-shanta-pinnacle",
    text: "Offices, bank head offices and mixed-use towers run better when HVAC, lighting, access and security work as one. We integrate them into a single, efficient system that is simple to operate.",
  },
  {
    slug: "institutional",
    title: "Institutions",
    image: "project-liberation-war-museum",
    text: "Museums, universities and public buildings need reliable systems that protect people and collections for the long term. We design controls that stay dependable and easy to maintain.",
  },
  {
    slug: "healthcare",
    title: "Healthcare",
    image: "project-evercare",
    text: "Hospitals cannot afford downtime. We keep air quality, comfort, fire detection and security dependable around the clock, so clinical teams can focus on patients.",
  },
  {
    slug: "transport",
    title: "Transport",
    image: "project-mrt-line-6",
    text: "Stations and transit hubs serve thousands of passengers every day. We deliver station building management and safety systems that keep large public spaces running safely and on schedule.",
  },
];

const DEFAULT_SECTOR = "commercial";

// Up to two further projects per sector (the featured photo's own project is skipped).
function sectorProjects(sector: (typeof sectors)[number]) {
  return referenceProjects
    .filter(
      (project) =>
        project.category === sector.slug && project.image !== sector.image,
    )
    .slice(0, 2);
}

const sectorOptions = sectors.map((item) => ({
  value: item.slug,
  label: item.title,
}));

export function HomeSectors() {
  const [selected, setSelected] = useState(DEFAULT_SECTOR);
  const sector =
    sectors.find((item) => item.slug === selected) ??
    sectors.find((item) => item.slug === DEFAULT_SECTOR)!;
  const projects = sectorProjects(sector);
  return (
    <EditorialSection
      title="Sectors"
      headingId="markets-heading"
      className="bg-surface py-10 text-paper max-desktop:py-10 max-phone:py-7"
      titleClassName="font-impact font-normal text-brand text-[clamp(43.2px,6.03vw,97.2px)] phone:text-[clamp(36.72px,5.13vw,82.62px)] tracking-[-0.045em] max-phone:text-[40.5px]"
      actionClassName="text-brand"
      action={{ href: "/sectors", label: "All sectors" }}
    >
      <div className="grid grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] pt-0 max-desktop:grid-cols-[minmax(0,1fr)] max-desktop:gap-6">
        <Photo
          href={`/projects?category=${sector.slug}`}
          name={sector.image}
          className="aspect-[16/10] self-start overflow-hidden desktop:self-stretch"
          imgClassName="h-full object-cover desktop:absolute desktop:inset-0"
          alt={sector.title}
          sizes="(max-width: 1024px) 100vw, 60vw"
        />
        <div className="bg-surface px-8 max-desktop:p-6">
          <BrandSelect
            id="home-sector-select"
            label="Choose your sector"
            items={sectorOptions}
            value={selected}
            onValueChange={setSelected}
            triggerClassName="bg-surface text-paper"
          />
          <div className="mt-7" aria-live="polite" aria-atomic="true">
            <h3>
              <AnimatedCopy>{titleCase(sector.title)}</AnimatedCopy>
            </h3>
            <p>
              <AnimatedCopy>{sector.text}</AnimatedCopy>
            </p>
            {projects.length > 0 && (
              <ul className="mt-8 grid grid-cols-2 gap-4 max-phone:grid-cols-[minmax(0,1fr)]">
                {projects.map((project) => (
                  <li key={project.slug}>
                    <Link
                      href={`/projects/${project.slug}`}
                      className="group relative flex aspect-[4/3] items-end overflow-hidden rounded-[14px] border border-white/15 text-white no-underline before:pointer-events-none before:absolute before:inset-0 before:z-[1] before:bg-[linear-gradient(to_top,rgba(0,0,0,0.88)_0%,rgba(0,0,0,0.55)_38%,rgba(0,0,0,0)_75%)] before:content-['']"
                    >
                      <Image
                        src={asset(project.image)}
                        alt=""
                        fill
                        sizes={`(max-width: 650px) ${Math.round(100 * cropScale(project.image, 4 / 3))}vw, ${Math.round(320 * cropScale(project.image, 4 / 3))}px`}
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                      <span className="relative z-[2] flex w-full items-end justify-between gap-3 p-4">
                        <span className="relative inline-block pb-1 text-left text-[18px] leading-[1] font-medium hyphens-none transition-colors duration-300 group-hover:text-accent group-focus-visible:text-accent after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[2px] after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 after:ease-[cubic-bezier(0.22,1,0.36,1)] after:content-[''] group-hover:after:scale-x-100 group-focus-visible:after:scale-x-100 motion-reduce:transition-none motion-reduce:after:transition-none max-phone:text-[17px]">
                          {project.title}
                        </span>
                        <WideChevronIcon className="mb-1 h-5 w-5 shrink-0" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </EditorialSection>
  );
}
