"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter } from "next/navigation";
import imageLoader from "@/lib/image-loader";
import { cn } from "@/lib/utils";

// WebGL runs in the browser only, and its code loads when the section comes near.
const FlexCarousel = dynamic(() => import("./flex-carousel"), { ssr: false });

type SolutionSlide = { href: string; title: string; src: string };

function supportsWebGL2() {
  const gl = document.createElement("canvas").getContext("webgl2");
  gl?.getExtension("WEBGL_lose_context")?.loseContext();
  return Boolean(gl);
}

/** Carousel of solution photographs; clicking one opens that solution's page. */
export function HomeSolutionsCarousel({ slides }: { slides: SolutionSlide[] }) {
  const router = useRouter();
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"waiting" | "ready" | "unsupported">(
    "waiting",
  );
  // Fixed when the carousel first loads: a new image address would reload the whole carousel.
  const [imageWidth, setImageWidth] = useState(1440);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setImageWidth(window.innerWidth > 650 ? 1440 : 1080);
        setState(supportsWebGL2() ? "ready" : "unsupported");
      },
      { rootMargin: "600px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const unsupported = state === "unsupported";

  return (
    <div ref={ref}>
      {!unsupported && (
        <div className="relative -mx-gutter h-[430px] max-phone:h-[310px]">
          {state === "ready" && (
            <FlexCarousel
              label="Solutions"
              items={slides.map(({ src, title }) => ({
                src: imageLoader({ src, width: imageWidth }),
                title,
              }))}
              preset="liquid"
              intro="rise"
              cardHeight={0.93}
              gap={45}
              radius={2}
              squeeze={0.2}
              focusOnClick={false}
              captureWheel={false}
              fit="portrait"
              bend={0}
              onChange={setActive}
              onSelect={(index, _item, event) => {
                const { href } = slides[index];
                if (event.metaKey || event.ctrlKey) window.open(href, "_blank");
                else router.push(href);
              }}
            />
          )}
        </div>
      )}
      {/* Which solution is centred. The carousel already announces this to screen readers. */}
      {!unsupported && (
        <div
          className="mx-auto mt-5 flex max-w-[560px] items-center gap-5"
          aria-hidden="true"
        >
          <div className="flex h-1 flex-1 items-center gap-1.5">
            {slides.map(({ href }, index) => (
              <span
                key={href}
                className={cn(
                  "h-0.5 flex-1 bg-rule transition-[height,background-color] duration-300 motion-reduce:transition-none",
                  index === active && "h-1 bg-link",
                )}
              />
            ))}
          </div>
          <span className="font-data text-[15px] text-muted tabular-nums max-phone:text-[14px]">
            {String(active + 1).padStart(2, "0")} /{" "}
            {String(slides.length).padStart(2, "0")}
          </span>
        </div>
      )}
      {/* The carousel is a canvas, so these are the links that search engines and screen readers
          follow. They are shown when the browser cannot draw it. */}
      <ul
        className={cn(
          unsupported
            ? "grid grid-cols-3 gap-x-8 max-desktop:grid-cols-2 max-phone:grid-cols-1"
            : "sr-only",
        )}
      >
        {slides.map(({ href, title }) => (
          <li key={href} className="border-b border-rule py-3">
            <Link
              href={href}
              tabIndex={unsupported ? undefined : -1}
              className="inline-flex min-h-11 items-center text-left text-ink hover:text-link"
            >
              {title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
