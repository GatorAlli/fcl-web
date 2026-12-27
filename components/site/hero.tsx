"use client";
import { useEffect, useState } from "react";
import { preload } from "react-dom";
import { getImageProps } from "next/image";
import Link from "next/link";
import { DisplayText } from "./display-text";
import { cn } from "@/lib/utils";
import { buttonVariants, container } from "./styles";
const slides = [
  {
    name: "architecture",
    label: "Glass office towers around a courtyard",
  },
  {
    name: "industry",
    label: "Automated production line with machinery and yellow safety rails",
  },
  {
    name: "living",
    label: "Living room with a sectional sofa and a glass-railed staircase",
  },
];
// A 24px copy of the first photo, shown blurred until the photo arrives. Remake
// it with sharp (`resize(24).webp({ quality: 40 })`) if that photo changes.
const preview =
  "data:image/webp;base64,UklGRpYAAABXRUJQVlA4IIoAAADwAwCdASoYABAAPu1iqU2ppaOiMAgBMB2JZwC+SYv+PHxL0Fc1uMgAAPaYUeg94zL8lM35/2DvSvztWZ/QPgaLVXt1JTssWt42vIV7RfWnzFDdBHFk5+oWjMc09lMOMHJuUITC5BkE9EsSFKd0gw0JOkT8eaWQ0nzdlCvAVlzXNf4mij0Yjs/AAAA=";
// The 3:2 photo covers the hero, so its height can set its width. Phones show a
// narrow, darkened slice and get a lighter copy.
const sizes =
  "(max-width: 600px) 480px, max(100vw, 930px, min(1200px, 150vh - 108px))";

function photo(name: string, alt: string, format: "avif" | "webp") {
  return getImageProps({
    src: `/assets/hero/${name}.${format}`,
    alt,
    fill: true,
    sizes,
    loading: "eager",
  }).props;
}

export function Hero() {
  const [current, setCurrent] = useState(0);
  const [loaded, setLoaded] = useState<readonly number[]>([]);
  const markLoaded = (index: number) =>
    setLoaded((all) => (all.includes(index) ? all : [...all, index]));
  const next = (current + 1) % slides.length;
  const nextReady = loaded.includes(next);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let timer: ReturnType<typeof setInterval> | undefined;
    function update() {
      clearInterval(timer);
      if (nextReady && !paused && !motion.matches && !document.hidden)
        timer = setInterval(() => setCurrent(next), 3000);
    }
    update();
    motion.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      clearInterval(timer);
      motion.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, [paused, next, nextReady]);

  const first = photo(slides[0].name, slides[0].label, "avif");
  preload(first.src, {
    as: "image",
    type: "image/avif",
    fetchPriority: "high",
    imageSrcSet: first.srcSet,
    imageSizes: first.sizes,
  });

  return (
    <section
      className="relative h-[min(800px,calc(100svh_-_72px))] min-h-[620px] overflow-hidden bg-paper text-surface after:pointer-events-none after:absolute after:inset-0 after:z-[1] after:bg-[color-mix(in_srgb,var(--color-paper)_58%,transparent)] after:content-[''] max-narrow:h-[calc(100svh_-_72px)]"
      aria-label="Felix building automation imagery"
    >
      <div className="absolute inset-0">
        {slides.map((slide, index) => {
          // The other photos wait, so they do not slow the first one down.
          if (index > 0 && !loaded.includes(0)) return null;
          const { alt, ...webp } = photo(slide.name, slide.label, "webp");
          return (
            <div
              key={slide.name}
              className={cn(
                "absolute inset-0 bg-cover bg-center opacity-0 transition-opacity duration-[900ms]",
                index === current && "opacity-100",
              )}
              style={
                index === 0 ? { backgroundImage: `url(${preview})` } : undefined
              }
              aria-hidden={index !== current}
            >
              <picture>
                <source
                  type="image/avif"
                  srcSet={photo(slide.name, slide.label, "avif").srcSet}
                  sizes={sizes}
                />
                <img
                  {...webp}
                  alt={alt}
                  fetchPriority={index === 0 ? "high" : "low"}
                  // It can finish before React starts, when onLoad would be missed.
                  ref={(image) => {
                    if (image?.complete && image.naturalWidth)
                      markLoaded(index);
                  }}
                  onLoad={() => markLoaded(index)}
                  className="object-cover"
                />
              </picture>
            </div>
          );
        })}
      </div>
      <button
        type="button"
        className="absolute inset-0 z-[2] h-full w-full print:hidden"
        aria-label={paused ? "Resume image slideshow" : "Pause image slideshow"}
        onClick={() => setPaused((value) => !value)}
      />
      <div
        className={cn(
          container,
          "absolute inset-x-0 top-[50%] bottom-auto z-[3] flex -translate-y-1/2 flex-col items-center gap-4 text-center max-phone:gap-5",
        )}
      >
        <h1 className="m-0 max-w-[1200px] text-center font-impact text-[clamp(36px,4.9vw,78px)] leading-[1] font-normal tracking-[-0.035em] text-surface max-desktop:text-[clamp(36px,6vw,64px)] max-phone:text-[calc(clamp(32px,9vw,48px)-1px)]">
          <DisplayText text="Intelligent Building" />
          <br />
          <DisplayText text="Automation Engineering." />
        </h1>
        <p className="m-0 max-w-[65ch] text-[22px] text-surface max-phone:text-[17.6px] max-phone:leading-[1.28]">
          Building management, automation, energy controls and safety systems.
        </p>
        <Link
          className={cn(buttonVariants(), "mt-2 phone:text-[18px]")}
          href="/solutions"
        >
          Explore Solutions
        </Link>
      </div>
    </section>
  );
}
