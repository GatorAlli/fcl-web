import Image from "next/image";
import { profileSolutions } from "@/lib/profile-content";
import { manufacturers } from "@/lib/official-sites";
import { solutionPhotography } from "@/lib/solution-photography";
import media from "@/public/assets/photography/solution-media.json";
import { container, textLink } from "@/components/site/styles";
import { cn } from "@/lib/utils";

export function ProductGallery({
  slug,
  className,
}: {
  slug: string;
  className?: string;
}) {
  const photo = solutionPhotography[slug];
  if (!photo) return null;
  const primary = manufacturers[profileSolutions[slug].brands[0]];
  const dimensions = media.find((item) => item.name === photo.file)!;
  return (
    <section
      className={cn(container, "py-8 max-phone:py-6", className)}
      aria-label={`${primary.name} technology photography`}
    >
      <figure
        className="mx-auto aspect-auto h-auto min-h-0 w-full overflow-visible bg-transparent"
        style={{
          maxWidth: Math.min(
            dimensions.deliveredWidth,
            dimensions.deliveredWidth < dimensions.deliveredHeight ? 560 : 960,
          ),
        }}
      >
        <a
          href={primary.href}
          target="_blank"
          rel="noopener noreferrer"
          className="block"
          aria-label={`Learn more about ${primary.name}`}
        >
          <Image
            src={`/assets/photography/${photo.file}.webp`}
            alt={photo.alt}
            width={dimensions.deliveredWidth}
            height={dimensions.deliveredHeight}
            unoptimized
            className="block h-auto w-full bg-transparent object-contain"
          />
        </a>
        <figcaption className="mt-0 flex flex-wrap items-baseline justify-between gap-4 pt-4 text-[16px] leading-[1.5]">
          <span>{primary.name}</span>
          <a
            href={primary.href}
            target="_blank"
            rel="noopener noreferrer"
            className={textLink}
          >
            Learn More
          </a>
        </figcaption>
      </figure>
    </section>
  );
}
