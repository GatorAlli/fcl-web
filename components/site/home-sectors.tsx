"use client";
import { AnimatedCopy } from "@/components/site/animated-copy";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { asset, referenceProjects } from "@/lib/company-profile";
import { Photo, EditorialSection } from "./page-parts";
import { BrandSelect } from "./brand-select";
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
      className="home-markets"
      action={{ href: "/sectors", label: "All sectors" }}
    >
      <div className="market-feature">
        <Photo
          href={`/projects?category=${sector.slug}`}
          name={sector.image}
          className="home-sector-photo"
          alt={sector.title}
        />
        <div className="market-feature-copy">
          <BrandSelect
            id="home-sector-select"
            label="Choose your sector"
            items={sectorOptions}
            value={selected}
            onValueChange={setSelected}
            tone="dark"
          />
          <div
            className="market-feature-detail"
            aria-live="polite"
            aria-atomic="true"
          >
            <h3>
              <AnimatedCopy>{titleCase(sector.title)}</AnimatedCopy>
            </h3>
            <p>
              <AnimatedCopy>{sector.text}</AnimatedCopy>
            </p>
            {projects.length > 0 && (
              <ul className="sector-project-cards">
                {projects.map((project) => (
                  <li key={project.slug}>
                    <Link
                      href={`/projects/${project.slug}`}
                      className="sector-project-card"
                    >
                      <Image
                        src={asset(project.image)}
                        alt=""
                        fill
                        sizes="(max-width: 650px) 100vw, 400px"
                        unoptimized
                      />
                      <span className="sector-project-card-label">
                        <span className="sector-project-card-title">
                          {project.title}
                        </span>
                        <ArrowUpRight aria-hidden="true" />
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
