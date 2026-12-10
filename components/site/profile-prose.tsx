import { AnimatedCopy } from "./animated-copy";
import { cn } from "@/lib/utils";

export function ProfileProse({
  paragraphs,
  bullets,
  className,
}: {
  paragraphs: string[];
  bullets?: string[];
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-[72ch] text-[18px] leading-[1.75] max-phone:text-[16px]",
        className,
      )}
    >
      {paragraphs.map((paragraph) => (
        <p key={paragraph} className="last:mb-0">
          <AnimatedCopy>{paragraph}</AnimatedCopy>
        </p>
      ))}
      {bullets && (
        <ul className="mt-6 list-disc pl-6 [&>li+li]:mt-2">
          {bullets.map((item) => (
            <li key={item}>
              <AnimatedCopy>{item}</AnimatedCopy>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
