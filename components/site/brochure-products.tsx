import Image from "next/image";
import imageManifest from "@/public/assets/brochure/manifest.json";
import { brochureProducts } from "@/lib/brochure-products";
import { AnimatedCopy } from "./animated-copy";

/** The solution's product range, as pictured in the company profile. */
export function BrochureProducts({
  slug,
  className,
}: {
  slug: string;
  className?: string;
}) {
  const items = (brochureProducts[slug] ?? []).flatMap((item) => {
    const entry = imageManifest.find((e) => e.file === `${item.file}.webp`);
    return entry ? [{ ...item, width: entry.width, height: entry.height }] : [];
  });
  if (items.length === 0) return null;
  return (
    <section className={className} aria-labelledby="product-range-heading">
      <div className="mb-6 flex items-end justify-between gap-6 max-phone:block">
        <h2 id="product-range-heading" className="m-0">
          <AnimatedCopy>Product Range</AnimatedCopy>
        </h2>
        <p className="m-0 text-[16.5px] text-muted max-phone:mt-2 max-phone:text-[15.4px]">
          From the Felix company profile
        </p>
      </div>
      {/* Justified rows: each panel grows in proportion to its image's aspect ratio,
          so images in a row share one height. */}
      <div className="flex flex-wrap gap-4">
        {items.map((item) => {
          const ratio = item.width / item.height;
          return (
            <figure
              key={item.file}
              className="m-0 flex min-w-0 items-center justify-center bg-surface p-[clamp(16px,2.5vw,32px)]"
              style={{ flex: `${ratio} 1 ${Math.round(ratio * 200)}px` }}
            >
              <Image
                src={`/assets/brochure/${item.file}.webp`}
                alt={item.alt}
                width={item.width}
                height={item.height}
                sizes={`(max-width: ${item.width}px) 100vw, ${item.width}px`}
                className="h-auto w-full object-contain"
                style={{ maxWidth: item.width }}
              />
            </figure>
          );
        })}
      </div>
    </section>
  );
}
