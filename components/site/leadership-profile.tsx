"use client";

import Image from "next/image";
import { Fragment, useId, useMemo, useState } from "react";
import type { CSSProperties } from "react";
import type { LeadershipMember } from "@/lib/leadership";
import { buttonVariants } from "@/components/site/styles";
import { cn } from "@/lib/utils";

const readButton = cn(
  buttonVariants({ variant: "primary" }),
  "mt-6 py-3.5 font-reading text-[16px] leading-[1.2] max-phone:text-[15px]",
);

// Timing for the character-by-character reveal. The stagger budget (last char's
// delay) plus its 200ms fade equals the panel's 600ms slide, so text and button
// finish together. Per-character steps shrink for long messages to keep that.
const REVEAL_MS = 400;
const HIDE_MS = 400;
const MAX_STEP_MS = 25;
const REVEAL_START_MS = 0;

// Each character fades via the panel's data-open state (no per-char re-render);
// --in / --out carry its staggered delay for opening and closing.
const charClass = cn(
  "opacity-0 transition-opacity delay-(--out) duration-200 motion-reduce:transition-none",
  "group-data-open/panel:opacity-100 group-data-open/panel:delay-(--in) group-data-open/panel:duration-200",
);

type Timing = { inStep: number; outStep: number };

/** Words as char arrays, each tagged with the running index of its first char. */
function splitWords(text: string, start: number) {
  const words: { chars: string[]; offset: number }[] = [];
  let offset = start;
  for (const word of text.split(" ")) {
    const chars = Array.from(word);
    words.push({ chars, offset });
    offset += chars.length + 1;
  }
  return words;
}

/** Splits text into words (kept whole so wrapping is unchanged) of fading chars. */
function Chars({
  text,
  start,
  timing,
}: {
  text: string;
  start: number;
  timing: Timing;
}) {
  const words = useMemo(() => splitWords(text, start), [text, start]);

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map(({ chars, offset }, w) => (
          <Fragment key={w}>
            {w > 0 && " "}
            <span className="inline-block whitespace-nowrap">
              {chars.map((char, c) => {
                const i = offset + c;
                return (
                  <span
                    key={c}
                    className={charClass}
                    style={
                      {
                        "--in": `${REVEAL_START_MS + Math.round(i * timing.inStep)}ms`,
                        "--out": `${Math.round(i * timing.outStep)}ms`,
                      } as CSSProperties
                    }
                  >
                    {char}
                  </span>
                );
              })}
            </span>
          </Fragment>
        ))}
      </span>
    </>
  );
}

export function LeadershipProfile({
  member,
  photoSide,
}: {
  member: LeadershipMember;
  photoSide: "left" | "right";
}) {
  const { more } = member;
  const [open, setOpen] = useState(false);
  const panelId = useId();

  // One running character index across every line, so the reveal flows
  // paragraph to paragraph (and into the sign-off) as a single wave.
  const { lines, timing } = useMemo(() => {
    const texts = [...(more?.paragraphs ?? []), ...(more?.signOff ?? [])];
    let total = 0;
    const lines = texts.map((text) => {
      const start = total;
      total += text.length + 1;
      return { text, start };
    });
    const count = Math.max(total, 1);
    return {
      lines,
      timing: {
        inStep: Math.min(MAX_STEP_MS, REVEAL_MS / count),
        outStep: Math.min(MAX_STEP_MS, HIDE_MS / count),
      },
    };
  }, [more]);
  const paragraphCount = more?.paragraphs.length ?? 0;

  return (
    <article
      className={`flex flex-col items-center gap-8 border-b border-rule pt-10 lg:items-start lg:gap-14 ${
        more ? "pb-6" : "pb-10"
      } ${photoSide === "right" ? "lg:flex-row-reverse" : "lg:flex-row"}`}
    >
      {/* Circular portrait */}
      <div className="relative h-40 w-40 shrink-0 overflow-hidden rounded-full bg-white shadow-sm lg:h-56 lg:w-56">
        <Image
          src={member.photo}
          alt={member.name}
          fill
          sizes="(min-width: 1024px) 224px, 160px"
          className={cn(
            member.photoFit === "cover"
              ? "object-cover object-[50%_30%]"
              : "object-contain p-[12%]",
            member.zoomPhoto && "scale-110",
          )}
        />
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="mb-6 font-bold">{member.name}</h3>
        <p className="text-[11px] font-bold tracking-widest text-[#22c55e] uppercase max-phone:text-[10px]">
          {member.role}
        </p>

        <div className="flex flex-col gap-4 text-[16.94px] leading-[1.3] opacity-80 max-phone:text-[14.3px]">
          {member.intro.map((paragraph) => (
            <p key={paragraph} className="!mb-0 !max-w-none">
              {paragraph}
            </p>
          ))}
        </div>

        {more && (
          <>
            {/* Grid-rows trick animates height without measuring. The button sits
                below the panel, so it slides down as the panel grows and back up
                as it shrinks, in step with the text fading. */}
            <div
              id={panelId}
              data-open={open ? "" : undefined}
              role="region"
              aria-label={member.moreLabel ?? "More"}
              className={cn(
                "group/panel grid transition-[grid-template-rows] duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
              inert={!open}
            >
              <div className="overflow-hidden">
                <div className="flex flex-col gap-4 pt-4 text-[16.94px] leading-[1.3] opacity-80 max-phone:text-[14.3px]">
                  {more.paragraphs.map((paragraph, i) => (
                    <p key={paragraph} className="!mb-0 !max-w-none">
                      <Chars
                        text={paragraph}
                        start={lines[i].start}
                        timing={timing}
                      />
                    </p>
                  ))}
                </div>
                {more.signOff && (
                  <p className="!mt-6 !mb-0 text-[16.94px] leading-[1.14] font-bold max-phone:text-[14.3px]">
                    <Chars
                      text={more.signOff[0]}
                      start={lines[paragraphCount].start}
                      timing={timing}
                    />
                    <br />
                    <span className="font-normal opacity-80">
                      <Chars
                        text={more.signOff[1]}
                        start={lines[paragraphCount + 1].start}
                        timing={timing}
                      />
                    </span>
                  </p>
                )}
              </div>
            </div>

            <button
              type="button"
              className={readButton}
              aria-expanded={open}
              aria-controls={panelId}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? "Read Less" : "Read More"}
            </button>
          </>
        )}
      </div>
    </article>
  );
}
