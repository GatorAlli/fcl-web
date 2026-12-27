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

/* Page layouts that a route's loading.tsx has to match, so both read the same classes. */

export const introBand = "bg-panel py-12";
export const introGrid =
  "grid grid-cols-2 items-start gap-12 max-desktop:grid-cols-1 max-desktop:gap-6";
export const introLead = "m-0 max-w-[65ch] text-[22px] phone:text-[15.4px]";

/** A heading column beside its content; stacked below desktop. */
export const labelledRow =
  "grid grid-cols-[minmax(180px,_0.7fr)_minmax(0,_2fr)] gap-10 border-t border-rule py-8 max-desktop:grid-cols-[minmax(0,_1fr)] max-desktop:gap-6";

export const solutionRow =
  "grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] gap-10 border-t border-rule py-8 max-desktop:grid-cols-1 max-desktop:gap-6";

export const solutionFrame = "max-w-[1480px] pt-8 pb-12 max-phone:pb-8";
export const solutionTopRow =
  "mb-4 flex items-start justify-between gap-8 max-desktop:flex-wrap max-desktop:gap-4";
/* Two independent columns, so the body copy follows the lead instead of waiting
   for the hero photo to end. Stacked, the wrappers dissolve and the order is
   intro, hero, body, figure. */
export const solutionColumns =
  "grid grid-cols-[minmax(0,_1.1fr)_minmax(0,_0.9fr)] items-start gap-[clamp(32px,4vw,64px)] max-desktop:flex max-desktop:flex-col max-desktop:items-stretch max-desktop:gap-8";
export const solutionTextColumn = "min-w-0 max-desktop:contents";
export const solutionMediaColumn =
  "flex min-w-0 flex-col gap-8 max-desktop:contents";
export const solutionLead =
  "m-0 max-w-[52ch] text-[18.7px] leading-[1.28] text-muted phone:text-[15.4px]";
export const solutionBody = "mt-6 min-w-0 max-desktop:order-3 max-desktop:mt-0";
export const solutionBodyText =
  "!text-[17.6px] !leading-[1.36] phone:!text-[15.4px]";

export const projectColumns =
  "grid grid-cols-[minmax(0,_1.2fr)_minmax(0,_0.8fr)] gap-12 py-12 max-desktop:grid-cols-[minmax(0,_1fr)] max-desktop:gap-6";
/* Placeholders are not headings (the loading screen is part of each page's HTML), so
   they take the heading sizes from here. Keep in step with profileArticle. */
export const profileTitlePlaceholder =
  "mb-6 text-[24.3px] leading-[1] phone:text-[clamp(27px,3.24vw,46.8px)]";

export const projectTitle =
  "text-[31.5px] phone:text-[clamp(27.54px,3.06vw,48.96px)]";
export const projectFacts =
  "grid grid-cols-[100px_minmax(0,_1fr)] gap-4 font-data";
export const projectActions = "mt-6 flex flex-wrap gap-6";

/** Loading placeholder block with a band of light sweeping across it. Size it with utilities. */
export const shimmer =
  "relative overflow-hidden rounded-[2px] bg-rule/45 after:absolute after:inset-0 after:animate-shimmer after:bg-linear-to-r after:from-transparent after:via-ink/10 after:to-transparent motion-reduce:after:hidden";
