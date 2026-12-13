import { AnimatedCopy } from "@/components/site/animated-copy";
import Link from "next/link";
import type { ReactNode } from "react";
import Image from "next/image";
import imageManifest from "@/public/assets/brochure/manifest.json";
import { projectPhotography } from "@/lib/project-photography";
import { asset, photoAlt, type Solution } from "@/lib/company-profile";
import { DisplayText } from "./display-text";
import { titleCase } from "@/lib/title-case";
import { cn } from "@/lib/utils";
import { container, sectionAction } from "./styles";
export function EditorialSection({
  title,
  headingId,
  id,
  className,
  headingClassName,
  titleClassName,
  actionClassName,
  bodyClassName,
  action,
  children,
}: {
  title: string;
  headingId: string;
  id?: string;
  className?: string;
  headingClassName?: string;
  titleClassName?: string;
  actionClassName?: string;
  bodyClassName?: string;
  action?: { href: string; label: string };
  children: ReactNode;
}) {
  // Only rendered on the home page, so the defaults carry the home-page scale.
  const titleClass = cn(
    "text-[clamp(37.8px,5.4vw,86.4px)] tracking-[-0.045em] max-phone:text-[35.1px] phone:text-[clamp(32.13px,4.59vw,73.44px)]",
    titleClassName,
    // Last, because cn drops line-height when a later class sets font-size.
    "leading-[1]",
  );
  return (
    <section
      id={id}
      className={cn(
        container,
        "py-14 max-desktop:py-12 max-phone:py-10",
        className,
      )}
      aria-labelledby={headingId}
    >
      {action ? (
        <header
          className={cn(
            "mb-7 flex items-center justify-between gap-8 max-desktop:block",
            headingClassName,
          )}
        >
          <h2 className={cn(titleClass, "m-0")} id={headingId}>
            <DisplayText text={title} />
          </h2>
          <Link
            href={action.href}
            className={cn(sectionAction, "max-desktop:mt-4", actionClassName)}
            aria-label={`${action.label}: ${title}`}
          >
            {action.label}
          </Link>
        </header>
      ) : (
        <h2 className={titleClass} id={headingId}>
          <DisplayText text={title} />
        </h2>
      )}
      <div
        className={cn(
          "min-w-0 [&>p]:mb-8 [&>p]:max-w-[60ch] [&>p]:text-[20.9px] phone:[&>p]:text-[15.4px]",
          bodyClassName,
        )}
      >
        {children}
      </div>
    </section>
  );
}
export function Photo({
  name,
  alt,
  className,
  imgClassName,
  priority = false,
  href,
  sizes = "(max-width: 1024px) 100vw, 50vw",
}: {
  name: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  href?: string;
  /** How wide the photo is drawn, so the browser fetches a copy that fits. */
  sizes?: string;
}) {
  const original = imageManifest.find((entry) => entry.file === name + ".webp");
  const official = projectPhotography[name];
  const contextual = asset(name).includes("/photography/");
  if (!contextual && !original && !official) return null;
  const props = {
    className: cn(
      "relative block w-full",
      contextual ? "aspect-[16/10] overflow-hidden" : "bg-surface",
      className,
    ),
    style: contextual || official ? undefined : { maxWidth: original?.width },
    "data-source-page": official ? undefined : original?.pdfPage,
  };
  const image = (
    <Image
      src={asset(name)}
      alt={alt === "" ? "" : (photoAlt(name) ?? alt)}
      width={official?.width ?? (contextual ? 1800 : original!.width)}
      height={official?.height ?? (contextual ? 1200 : original!.height)}
      sizes={sizes}
      preload={priority}
      className={cn(
        "max-w-full",
        contextual
          ? "h-full w-full object-cover"
          : "h-auto w-full object-contain",
        name.includes("mrt-line-6") && "object-[left_center]",
        imgClassName,
      )}
    />
  );
  if (href) {
    const external = href.startsWith("https://");
    return (
      <Link
        {...props}
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        aria-label={alt || undefined}
      >
        {image}
      </Link>
    );
  }
  return <div {...props}>{image}</div>;
}

export function Breadcrumbs({
  items,
  className,
}: {
  items: { label: string; href?: string }[];
  className?: string;
}) {
  const parent = [...items].reverse().find((item) => item.href);
  if (!parent) return null;
  return (
    <nav className={cn("mb-5", className)} aria-label="Section navigation">
      <Link
        href={parent.href!}
        className="inline-flex min-h-11 items-center gap-3"
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M19 12H5m6-6-6 6 6 6"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        All {parent.label.toLowerCase()}
      </Link>
    </nav>
  );
}
export function PageIntro({
  title,
  text,
  image,
  tone = "paper",
  imageHref = "/solutions",
  navigation,
  leadClassName,
  className,
}: {
  label: string;
  title: string;
  text?: string;
  image?: string;
  tone?: "paper" | "charcoal";
  imageHref?: string;
  navigation?: ReactNode;
  leadClassName?: string;
  className?: string;
}) {
  return (
    <div className={cn("bg-panel py-12", className)} data-tone={tone}>
      <header
        className={cn(
          container,
          image &&
            "grid grid-cols-2 items-start gap-12 max-desktop:grid-cols-1 max-desktop:gap-6",
        )}
      >
        <div>
          {navigation}
          <h1>
            <DisplayText text={title.replace(/\.+$/, "")} />
          </h1>
          {text && (
            <p
              className={cn(
                "m-0 max-w-[65ch] text-[22px] phone:text-[15.4px]",
                leadClassName,
              )}
            >
              <AnimatedCopy>{text}</AnimatedCopy>
            </p>
          )}
        </div>
        {image && (
          <Photo
            name={image}
            href={imageHref}
            alt={photoAlt(image) ?? "Engineering systems"}
            priority
          />
        )}
      </header>
    </div>
  );
}
export function SolutionLinks({ items }: { items: Solution[] }) {
  return (
    <div>
      {items.map((s) => (
        <Link
          key={s.slug}
          href={`/solutions/${s.slug}`}
          className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] gap-10 border-t border-rule py-8 text-ink hover:text-surface max-desktop:grid-cols-1 max-desktop:gap-6"
        >
          <Photo name={s.image} alt={s.short} />
          <div>
            <small>
              <AnimatedCopy>{s.partner}</AnimatedCopy>
            </small>
            <h3 className="text-[27px] max-phone:text-[26.1px]">
              <AnimatedCopy>{titleCase(s.title)}</AnimatedCopy>
            </h3>
            <p className="max-w-[65ch]">
              <AnimatedCopy>{s.description}</AnimatedCopy>
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
}
