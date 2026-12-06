import Link from "next/link";
import { AnimatedCopy } from "./animated-copy";
import { titleCase } from "@/lib/title-case";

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
    <section className={`detail-explanation ${className}`.trim()}>
      <div>
        <h2>
          <AnimatedCopy>{titleCase(title)}</AnimatedCopy>
        </h2>
      </div>
      <ul className="capability-list">
        {items.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="fcl-link">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
