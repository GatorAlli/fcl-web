import Link from "next/link";
import type { ReactNode } from "react";
import { AnimatedCopy } from "./animated-copy";
import { inlineLinkPattern } from "@/lib/profile-content";
import { proseLink } from "./styles";
import { cn } from "@/lib/utils";

/** Renders `[label](href)` as links: internal paths via next/link, others in a new tab. */
export function InlineLinks({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(inlineLinkPattern)) {
    const [whole, label, href] = match;
    const index = match.index ?? 0;
    if (index > last) parts.push(text.slice(last, index));
    parts.push(
      href.startsWith("/") ? (
        <Link key={index} href={href} className={proseLink}>
          {label}
        </Link>
      ) : (
        <a
          key={index}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={proseLink}
        >
          {label}
        </a>
      ),
    );
    last = index + whole.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

export function ProfileProse({
  paragraphs = [],
  bullets,
  className,
}: {
  paragraphs?: string[];
  bullets?: string[];
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-[72ch] text-[19.8px] leading-[1.4] max-phone:text-[16.5px] phone:text-[15.4px]",
        className,
      )}
    >
      {paragraphs.map((paragraph) => (
        <p key={paragraph} className="last:mb-0">
          <AnimatedCopy>
            <InlineLinks text={paragraph} />
          </AnimatedCopy>
        </p>
      ))}
      {bullets && (
        <ul className="mt-6 list-disc pl-6 first:mt-0 [&>li+li]:mt-2">
          {bullets.map((item) => (
            <li key={item}>
              <AnimatedCopy>
                <InlineLinks text={item} />
              </AnimatedCopy>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
