import { cva } from "class-variance-authority";

/** Shared Tailwind class strings for patterns reused across many files. Merge overrides with cn(). */

export const container = "mx-auto w-full px-gutter";

export const section = "py-16 max-desktop:py-10";

export const buttonVariants = cva(
  "inline-flex min-h-12 items-center justify-center gap-3 rounded-[2px] border px-[22px] py-3 text-center text-[length:var(--control-text)] font-bold transition-[background-color,color] duration-180",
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
  "inline-flex min-h-11 items-center py-2 text-[length:var(--control-text)] font-bold text-link hover:text-surface";

/** Links inside running text: underlined so they don't rely on colour alone. */
export const proseLink =
  "text-link underline decoration-1 underline-offset-[3px] hover:text-surface";

export const sectionAction =
  "inline-flex min-h-11 items-center border border-quiet-rule px-5 py-2.5 text-[16px] max-phone:text-[15px] font-bold text-link hover:bg-brand hover:text-surface";

export const dataLabel =
  "font-data text-[15px] max-phone:text-[14px] leading-[1.28] text-accent";

/** Heading scale for long-form profile pages; goes on the page's <main>. */
export const profileArticle =
  "[&_h1]:text-[24.3px] phone:[&_h1]:text-[clamp(27px,3.24vw,46.8px)] [&_h1]:leading-[1] [&_h2]:text-[18px] phone:[&_h2]:text-[clamp(18.9px,1.71vw,23.4px)] [&_h2]:leading-[1.04] [&_h3]:text-[16.2px] phone:[&_h3]:text-[19.8px] [&_h3]:leading-[1.08]";

/** Body copy size inside profile pages (intro lead, process and directory paragraphs). */
export const profileText =
  "text-[19.8px] phone:text-[15.4px] leading-[1.4] max-phone:text-[16.5px]";
