/**
 * Element defaults for the whole document, applied once on <html> in app/layout.tsx.
 *
 * Descendant selectors sit inside :where() so they carry no specificity: any class on an element
 * still overrides its default. Keep new entries that way.
 */
export const elementDefaults = [
  // Document and scrolling
  "scheme-dark scroll-pt-[88px] [scrollbar-gutter:stable]",
  "[scrollbar-color:var(--color-muted)_var(--color-paper)] forced-colors:[scrollbar-color:auto]",
  "[:where(&,&_*)::-webkit-scrollbar]:size-[12px]",
  "[:where(&,&_*)::-webkit-scrollbar-track]:bg-paper",
  "[:where(&,&_*)::-webkit-scrollbar-thumb]:rounded-[8px] [:where(&,&_*)::-webkit-scrollbar-thumb]:border-[3px] [:where(&,&_*)::-webkit-scrollbar-thumb]:border-solid",
  "[:where(&,&_*)::-webkit-scrollbar-thumb]:border-paper [:where(&,&_*)::-webkit-scrollbar-thumb]:bg-muted",
  // :hover:active outranks :hover, so the pressed colour wins whatever order the rules compile in.
  "[:where(&,&_*)::-webkit-scrollbar-thumb:hover]:bg-brand [:where(&,&_*)::-webkit-scrollbar-thumb:hover:active]:bg-brand-deep",

  // Links, buttons and focus
  "[:where(&_a,&_button)]:[-webkit-tap-highlight-color:transparent]",
  "[:where(&_a)]:text-link [:where(&_a:hover)]:text-surface",
  "[:where(&_button:not(:disabled),&_[role=button]:not(:disabled))]:cursor-pointer",
  "[:where(&_button:disabled)]:opacity-65",
  "[:where(&_:focus-visible)]:outline-2 [:where(&_:focus-visible)]:outline-offset-4 [:where(&_:focus-visible)]:outline-link",
  "forced-colors:[:where(&_:focus-visible)]:[outline-color:Highlight]",

  // Headings. Arbitrary properties for weight, leading and tracking keep Tailwind's
  // --tw-* variables unset, so a heading's own text size utility behaves as usual.
  "[:where(&_h1,&_h2,&_h3,&_h4)]:m-0 [:where(&_h1,&_h2,&_h3,&_h4)]:mb-[24px] [:where(&_h1,&_h2,&_h3,&_h4)]:font-display",
  "[:where(&_h1,&_h2,&_h3,&_h4)]:[font-weight:700] [:where(&_h1,&_h2,&_h3,&_h4)]:[line-height:1] [:where(&_h1,&_h2,&_h3,&_h4)]:[letter-spacing:-0.035em]",
  "[:where(&_h1,&_h2,&_h3,&_h4)]:break-keep [:where(&_h1,&_h2,&_h3,&_h4)]:wrap-normal [:where(&_h1,&_h2,&_h3,&_h4)]:hyphens-none",
  // Headings are not justified: wrapped titles get very wide word gaps. A centered heading needs
  // its own text-center, since this default replaces what it would inherit.
  "[:where(&_h1,&_h2,&_h3,&_h4)]:text-left",
  "[:where(&_h1)]:text-[clamp(32.4px,4.23vw,64.8px)] max-phone:[:where(&_h1)]:text-[31.5px] phone:[:where(&_h1)]:text-[clamp(27.54px,3.6vw,55.08px)]",
  "[:where(&_h2)]:text-[clamp(27px,3.06vw,46.8px)] max-phone:[:where(&_h2)]:text-[26.1px] phone:[:where(&_h2)]:text-[clamp(22.95px,2.6vw,39.78px)]",
  "[:where(&_h3)]:text-[clamp(20.7px,1.8vw,27px)] max-phone:[:where(&_h3)]:text-[19.8px]",

  // Text elements. Alignment is inherited from <html>; hyphenation keeps justified word gaps even
  // (headings opt out above).
  "text-justify hyphens-auto",
  "[:where(&_p)]:m-0 [:where(&_p)]:mb-[24px]",
  "[:where(&_address)]:not-italic",
  "[:where(&_small,&_figcaption)]:text-muted",
  "[:where(&_small)]:[font-size:smaller]", // Preflight uses 80%; the design uses the browser default.
  "[:where(&_figcaption)]:mt-[12px] [:where(&_figcaption)]:text-[15.4px] [:where(&_figcaption)]:[line-height:1.28] max-phone:[:where(&_figcaption)]:text-[14.3px]",

  // Reduced motion
  "motion-reduce:[&,&_*,&::before,&_*::before,&::after,&_*::after]:[animation:none]!",
  "motion-reduce:[&,&_*,&::before,&_*::before,&::after,&_*::after]:[transition:none]!",
  "motion-reduce:[&,&_*,&::before,&_*::before,&::after,&_*::after]:scroll-auto!",
].join(" ");
