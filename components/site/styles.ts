import { cva } from "class-variance-authority";

/** Shared Tailwind class strings for patterns reused across many files. Merge overrides with cn(). */

export const container = "mx-auto w-full px-gutter";

export const section = "py-16 max-desktop:py-10";

export const buttonVariants = cva(
  "inline-flex min-h-12 items-center justify-center gap-3 rounded-[2px] border px-[22px] py-3 text-center font-bold transition-[background-color,color] duration-180",
  {
    variants: {
      variant: {
        primary:
          "border-brand bg-brand text-surface hover:bg-brand-deep hover:text-surface",
        secondary:
          "border-quiet-rule bg-transparent text-link hover:bg-brand hover:text-surface",
      },
    },
    defaultVariants: { variant: "primary" },
  },
);

export const textLink =
  "inline-flex min-h-11 items-center py-2 font-bold text-link hover:text-surface";

/** Links inside running text: underlined so they don't rely on colour alone. */
export const proseLink =
  "text-link underline decoration-1 underline-offset-[3px] hover:text-surface";

export const sectionAction =
  "inline-flex min-h-11 items-center border border-quiet-rule px-5 py-2.5 text-[16px] font-bold text-link hover:bg-brand hover:text-surface";

export const dataLabel = "font-data text-[15px] leading-[1.6] text-accent";

/** Heading scale for long-form profile pages; goes on the page's <main>. */
export const profileArticle =
  "[&_h1]:text-[clamp(36px,5vw,72px)] phone:[&_h1]:text-[clamp(30.6px,4.25vw,61.2px)] [&_h1]:leading-[1.1] [&_h2]:text-[clamp(26px,2.5vw,34px)] phone:[&_h2]:text-[clamp(22.1px,2.125vw,28.9px)] [&_h2]:leading-[1.25] [&_h3]:text-[24px] [&_h3]:leading-[1.35]";

/** Body copy size inside profile pages (intro lead, process and directory paragraphs). */
export const profileText =
  "text-[18px] phone:text-[14px] leading-[1.75] max-phone:text-[16px]";
