import Link from "next/link";
import { AnimatedCopy } from "./animated-copy";
import { titleCase } from "@/lib/title-case";
import { textLink } from "@/components/site/styles";
import { cn } from "@/lib/utils";

export function RelatedLinks({
  title,
  items,
  className = "",
}: {
  title: string;
  items: { href: string; label: string }[];
  className?: string;
}) {
  if (items.length === 0) return null;
  return (
    <section
      className={cn(
        "grid grid-cols-[minmax(180px,_0.7fr)_minmax(0,_2fr)] gap-10 border-t border-rule py-8 max-desktop:grid-cols-[minmax(0,_1fr)] max-desktop:gap-6",
        className,
      )}
    >
      <div>
        <h2>
          <AnimatedCopy>{titleCase(title)}</AnimatedCopy>
        </h2>
      </div>
      <ul className="m-0 list-none p-0">
        {items.map((item) => (
          <li key={item.href} className="border-b border-rule py-3">
            <Link href={item.href} className={textLink}>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
