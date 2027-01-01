import { cn } from "@/lib/utils";

/* Adapted from React Bits "Staggered Menu" (https://reactbits.dev/components/staggered-menu):
   two green layers and then the menu slide in from the right, one behind the other, and the
   row labels rise into place. The original needs GSAP; here it is CSS transitions, and
   `starting:` gives the first frame, so the menu must be newly mounted each time it opens. */

const layerShown =
  "translate-x-0 transition-[translate] ease-[cubic-bezier(0.22,1,0.36,1)] starting:translate-x-full";
/* Everything leaves together, and stays visible until it is off the screen. */
const layerHidden =
  "invisible translate-x-full transition-[translate,visibility] duration-[320ms] ease-[cubic-bezier(0.5,0,0.75,0)]";

/** The full-screen menu under the navbar, below desktop width. */
export function StaggeredMenu({
  open,
  children,
}: {
  open: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      inert={!open}
      className="pointer-events-none absolute inset-x-0 top-full h-[calc(100svh_-_72px)] overflow-clip desktop:hidden"
    >
      <div
        className={cn(
          "absolute inset-0 bg-brand",
          open ? cn(layerShown, "duration-500") : layerHidden,
        )}
      />
      <div
        className={cn(
          "absolute inset-0 bg-brand-deep",
          open ? cn(layerShown, "delay-[70ms] duration-500") : layerHidden,
        )}
      />
      <div
        className={cn(
          "pointer-events-auto absolute inset-0 bg-paper text-ink scheme-dark",
          open ? cn(layerShown, "delay-150 duration-[650ms]") : layerHidden,
        )}
      >
        {children}
      </div>
    </div>
  );
}

/** A row label that rises out of its own line; `index` is the row's place in the menu. */
export function StaggeredLabel({
  index,
  children,
}: {
  index: number;
  children: React.ReactNode;
}) {
  return (
    <span className="block min-w-0 overflow-clip py-1">
      <span
        className="inline-block origin-bottom transition-[translate,rotate] delay-(--rise-delay) duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] starting:translate-y-[140%] starting:rotate-[10deg]"
        style={
          { "--rise-delay": `${240 + index * 70}ms` } as React.CSSProperties
        }
      >
        {children}
      </span>
    </span>
  );
}
