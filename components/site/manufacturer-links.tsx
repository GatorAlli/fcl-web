import { manufacturers } from "@/lib/official-sites";
import { sectionAction } from "@/components/site/styles";

export function ManufacturerLinks({ brands }: { brands: string[] }) {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-4">
      {brands.map((id) => {
        const brand = manufacturers[id];
        return (
          <a
            key={id}
            href={brand.href}
            target="_blank"
            rel="noopener noreferrer"
            className={sectionAction}
            aria-label={
              brands.length > 1 ? undefined : `Learn more about ${brand.name}`
            }
          >
            Learn More{brands.length > 1 ? ` — ${brand.name}` : ""}
          </a>
        );
      })}
    </div>
  );
}
