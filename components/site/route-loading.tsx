/* Placeholders for the loading.tsx of the four detail routes. Those are prefetched once per
   route and shown for every slug, so only text that is the same on every page is written out. */
import type { ReactNode } from "react";
import { AnimatedCopy } from "@/components/site/animated-copy";
import { cn } from "@/lib/utils";
import { Breadcrumbs } from "./page-parts";
import {
  container,
  dataLabel,
  introBand,
  introGrid,
  introLead,
  profileTitlePlaceholder,
  shimmer,
} from "./styles";

export function LoadingScreen({
  label,
  className,
  children,
}: {
  /** Read out by screen readers in place of the decorative blocks. */
  label: string;
  className?: string;
  children: ReactNode;
}) {
  // At least a screen tall, so the footer doesn't show and then jump down.
  return (
    <main id="main" className={cn("min-h-[calc(100svh_-_72px)]", className)}>
      <p role="status" className="sr-only">
        {label}
      </p>
      {children}
    </main>
  );
}

export function Block({ className }: { className: string }) {
  return <div aria-hidden="true" className={cn(shimmer, className)} />;
}

/**
 * Text lines, to put inside an element with the type size of the text they stand in for.
 * Each is one line-height tall, so it takes the same room as the real line. Hide that
 * element from screen readers.
 */
export function Lines({
  widths,
  phoneExtra = 0,
}: {
  widths: string[];
  /** How many of the last lines only phones need, where the text wraps more. */
  phoneExtra?: number;
}) {
  return widths.map((width, index) => (
    <span
      key={index}
      className={cn(
        "flex h-[1lh] items-center",
        index >= widths.length - phoneExtra && "phone:hidden",
      )}
    >
      <span className={cn(shimmer, "block h-[0.7em]", width)} />
    </span>
  ));
}

/** The same shape as PageIntro with a photo (sector and partner brand pages). */
export function PageIntroLoading({
  parent,
  title,
  lead,
  phoneExtra,
  leadClassName,
}: {
  parent: { label: string; href: string };
  title: string[];
  lead: string[];
  phoneExtra?: number;
  leadClassName?: string;
}) {
  return (
    <div className={introBand}>
      <header className={cn(container, introGrid)}>
        <div>
          <Breadcrumbs items={[parent]} />
          <div aria-hidden="true" className={profileTitlePlaceholder}>
            <Lines widths={title} />
          </div>
          <p aria-hidden="true" className={cn(introLead, leadClassName)}>
            <Lines widths={lead} phoneExtra={phoneExtra} />
          </p>
        </div>
        <Block className="aspect-[16/10] w-full" />
      </header>
    </div>
  );
}

/** A list of one-line rows with the rules the real lists draw between them. */
export function ListLoading({ widths }: { widths: string[] }) {
  return (
    <ul aria-hidden="true" className="m-0 list-none p-0">
      {widths.map((width, index) => (
        <li key={index} className="border-b border-rule py-3">
          <Lines widths={[width]} />
        </li>
      ))}
    </ul>
  );
}

export function RouteLoading() {
  return (
    <main
      id="main"
      className={cn(container, "py-10 text-muted")}
      aria-busy="true"
    >
      <div role="status">
        <span className={dataLabel}>FELIX CONTROLS LIMITED</span>
        <p>
          <AnimatedCopy>Opening page…</AnimatedCopy>
        </p>
      </div>
    </main>
  );
}
