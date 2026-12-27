import Link from "next/link";
import { AnimatedCopy } from "./animated-copy";
import { titleCase } from "@/lib/title-case";
import { labelledRow, textLink } from "@/components/site/styles";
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
    <section className={cn(labelledRow, className)}>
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
