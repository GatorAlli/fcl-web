"use client";
import { AnimatedCopy } from "@/components/site/animated-copy";

import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { cropScale, projectPhotography } from "@/lib/project-photography";
import { cn } from "@/lib/utils";
import {
  asset,
  projectCategories,
  referenceProjects,
} from "@/lib/company-profile";
const options = projectCategories;
/** Image `sizes` for a card photo, which fills a 16:10 box. */
function cardSizes(count: number, image: string) {
  const crop = cropScale(image, 16 / 10);
  const vw = (value: number) => `${Math.round(value * crop)}vw`;
  const px = (value: number) => `${Math.round(value * crop)}px`;
  if (count === 1) return `(max-width: 800px) ${vw(100)}, ${px(760)}`;
  const stacked = `(max-width: 680px) ${vw(100)}, (max-width: 1024px) ${px(640)}`;
  if (count === 2) return `${stacked}, ${vw(50)}`;
  if (count === 4)
    return `${stacked}, (max-width: 1300px) ${vw(50)}, ${vw(25)}`;
  return `${stacked}, ${vw(33)}`;
}

export function ProjectShowcase({
  category,
  onCategoryChange,
  headingLevel = 3,
  preview = false,
}: {
  category: string;
  onCategoryChange: (value: string) => void;
  headingLevel?: 2 | 3;
  preview?: boolean;
}) {
  const id = useId();
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const keyboardFocus = useRef(false);
  const fadeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );
  const [outgoing, setOutgoing] = useState<typeof referenceProjects | null>(
    null,
  );
  const centerIndex = Math.max(
    0,
    options.findIndex(([value]) => value === category),
  );
  const [valid, label] = options[centerIndex];
  const matches = referenceProjects.filter(
    (project) => valid === "all" || project.category === valid,
  );
  const featured = ["mrt-line-6", "beximco", "evercare", "bays-edgewater"];
  const visible = preview
    ? valid === "all"
      ? matches.filter((project) => featured.includes(project.slug))
      : matches.slice(0, 3)
    : matches;
  const Heading = headingLevel === 2 ? "h2" : "h3";
  useEffect(() => () => clearTimeout(fadeTimer.current), []);
  useEffect(() => {
    if (keyboardFocus.current) {
      buttons.current[centerIndex]?.focus({ preventScroll: true });
      keyboardFocus.current = false;
    }
  }, [centerIndex]);
  function select(index: number, keyboard = false) {
    const next = (index + options.length) % options.length;
    if (next === centerIndex) return;
    clearTimeout(fadeTimer.current);
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOutgoing(visible);
      fadeTimer.current = setTimeout(() => setOutgoing(null), 220);
    }
    keyboardFocus.current = keyboard;
    onCategoryChange(options[next][0]);
  }
  function cards(items: typeof referenceProjects) {
    return (
      <ul
        className="group/list flex flex-wrap justify-center gap-[40px_32px] data-[project-count=1]:mx-auto data-[project-count=1]:max-w-[760px]"
        data-project-count={items.length}
      >
        {items.map((project) => (
          <li
            key={project.slug}
            className="min-w-0 [flex:0_1_calc((100%_-_64px)/3)] group-data-[project-count=1]/list:[flex-basis:100%] max-desktop:max-w-[640px] max-desktop:[flex-basis:100%] group-data-[project-count=2]/list:desktop:[flex-basis:calc((100%_-_32px)/2)] group-data-[project-count=4]/list:desktop:[flex-basis:calc((100%_-_32px)/2)] group-data-[project-count=4]/list:wide:[flex-basis:calc((100%_-_96px)/4)]"
          >
            <AnimatedCopy>
              <Link
                className="group/card mx-auto block w-full max-w-none text-ink hover:text-surface max-desktop:max-w-[640px]"
                href={"/projects/" + project.slug}
              >
                <div className="aspect-[16/10] w-full max-w-none overflow-hidden">
                  <Image
                    src={asset(project.image)}
                    width={projectPhotography[project.image]?.width ?? 315}
                    height={projectPhotography[project.image]?.height ?? 154}
                    alt=""
                    sizes={cardSizes(items.length, project.image)}
                    className={cn(
                      "h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:scale-[1.05] group-focus-visible/card:scale-[1.05] motion-reduce:transition-none",
                      asset(project.image).includes("mrt-line-6") &&
                        "object-[left_center]",
                    )}
                  />
                </div>
                <div className="pt-[18px]">
                  <Heading className="mb-3 text-[clamp(22.5px,2.16vw,32.4px)] leading-[1.04] max-phone:text-[21.6px]">
                    <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-1 [transition:background-size_300ms_cubic-bezier(0.22,1,0.36,1),color_300ms] group-hover/card:bg-[length:100%_2px] group-hover/card:text-link group-focus-visible/card:bg-[length:100%_2px] group-focus-visible/card:text-link motion-reduce:transition-none">
                      {project.title}
                    </span>
                  </Heading>
                  <p className="m-0 text-[16.5px] text-muted transition-colors duration-300 group-hover/card:text-link group-focus-visible/card:text-link motion-reduce:transition-none phone:text-[15.4px]">
                    {project.description}
                  </p>
                </div>
              </Link>
            </AnimatedCopy>
          </li>
        ))}
      </ul>
    );
  }
  return (
    <div data-project-category={valid}>
      <div className="mb-[clamp(40px,4vw,48px)] grid grid-cols-[44px_minmax(0,1fr)_44px] items-center gap-4 max-phone:gap-0">
        <button
          type="button"
          className="grid h-11 w-11 flex-[0_0_44px] place-items-center p-2.5 text-link"
          aria-label="Previous project filter"
          aria-controls={id}
          onClick={() => select(centerIndex - 1)}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="h-6 w-6"
          >
            <path d="m14 5-7 7 7 7" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </button>
        <div
          className="@container relative block h-[104px] overflow-clip [--sector-step:20cqw] [perspective:800px] max-phone:h-[94px] max-phone:[--sector-step:75cqw]"
          role="group"
          aria-label="Project filters"
          onKeyDown={(event) => {
            let next: number;
            if (event.key === "ArrowRight") next = centerIndex + 1;
            else if (event.key === "ArrowLeft") next = centerIndex - 1;
            else if (event.key === "Home") next = 0;
            else if (event.key === "End") next = options.length - 1;
            else return;
            event.preventDefault();
            select(next, true);
          }}
        >
          {options.map(([value, name], index) => {
            const half = Math.floor(options.length / 2);
            const offset =
              ((index - centerIndex + options.length + half) % options.length) -
              half;
            const distance = Math.abs(offset);
            const depth = Math.min(distance, 2);
            return (
              <button
                type="button"
                key={value}
                ref={(node) => {
                  buttons.current[index] = node;
                }}
                className="absolute top-1/2 left-1/2 h-16 min-h-16 w-[260px] [transform:translate(-50%,-50%)_translateX(calc(var(--sector-offset)*var(--sector-step)))_translateY(var(--sector-y))_scale(var(--sector-scale))_rotateY(var(--sector-angle))] p-0 text-center font-display text-[28px] leading-[1.04] font-bold whitespace-nowrap text-ink opacity-[max(0.55,var(--sector-opacity,1))] [transition:transform_420ms_cubic-bezier(0.22,1,0.36,1),opacity_300ms,color_180ms,visibility_0s_240ms] hover:opacity-100 focus-visible:opacity-100 aria-[pressed=false]:hover:text-surface aria-[pressed=true]:text-link data-[distance=3]:invisible data-[distance=3]:transition-none max-desktop:text-[21px] max-phone:w-[100cqw] max-phone:text-[20px] max-phone:data-[distance=2]:invisible max-phone:data-[distance=2]:transition-none"
                data-distance={distance}
                tabIndex={index === centerIndex ? 0 : -1}
                style={
                  {
                    "--sector-offset": offset,
                    "--sector-scale": [1, 0.8, 0.6][depth],
                    "--sector-y": `${distance * 6}px`,
                    "--sector-angle": `${offset === 0 ? 0 : offset > 0 ? -16 : 16}deg`,
                    "--sector-opacity": [1, 0.65, 0.4][depth],
                    zIndex: 10 - distance,
                  } as CSSProperties
                }
                aria-pressed={index === centerIndex}
                aria-controls={id}
                onClick={() => select(index)}
              >
                {name}
              </button>
            );
          })}
        </div>
        <button
          type="button"
          className="grid h-11 w-11 flex-[0_0_44px] place-items-center p-2.5 text-link"
          aria-label="Next project filter"
          aria-controls={id}
          onClick={() => select(centerIndex + 1)}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="h-6 w-6"
          >
            <path d="m10 5 7 7-7 7" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </button>
      </div>
      <div id={id} role="region" aria-label={label}>
        <p className="sr-only" role="status">
          {label}: {visible.length} displayed references
        </p>
        <div className="relative overflow-clip">
          {outgoing && (
            <div
              className="pointer-events-none absolute inset-0 animate-projects-out motion-reduce:hidden"
              aria-hidden="true"
              inert
            >
              {cards(outgoing)}
            </div>
          )}
          <div
            className="animate-projects-in motion-reduce:animate-none"
            key={valid}
          >
            {cards(visible)}
          </div>
        </div>
      </div>
    </div>
  );
}
export function HomeProjectShowcase() {
  const [category, setCategory] = useState("all");
  return (
    <ProjectShowcase
      category={category}
      onCategoryChange={setCategory}
      preview
    />
  );
}
