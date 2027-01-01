"use client";
import { AnimatedCopy } from "@/components/site/animated-copy";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  brochure,
  solutions,
  sectors,
  referenceProjects,
} from "@/lib/company-profile";
import { FooterPrivacyLinks } from "./analytics-consent";
import { CardNavPanel, MobileNavCards, type CardMenuKey } from "./card-nav";
import { DirectionIcon } from "./direction-icon";
import { StaggeredLabel, StaggeredMenu } from "./staggered-menu";
import { businessDetails } from "@/lib/business-details";
import { brandPages } from "@/lib/partners";
import { titleCase } from "@/lib/title-case";
import { cn } from "@/lib/utils";
import { container } from "./styles";

/* The header re-points the old --ink, --accent-ink, --green-wash, --link-ink and --rule
   tokens to light-theme values. Those are written out literally below (ink #0c0c0c,
   accent and link = brand, wash #edf4ee, rule #dedfda). The full-screen menu below desktop
   is dark, so its classes use the theme tokens directly. */
const headerIcon =
  "h-12 w-12 place-items-center border-0 bg-transparent p-3 text-[#0c0c0c] hover:bg-[#edf4ee] hover:text-brand";
const primaryLink =
  "group inline-flex min-h-12 items-center gap-2.5 border-0 bg-transparent px-4 py-3 font-reading text-[16px] max-phone:text-[15px] leading-[1.12] font-normal text-[#0c0c0c] hover:text-brand focus-visible:text-brand active:text-brand aria-[current=page]:text-brand aria-expanded:text-brand";
const navContact =
  "inline-flex min-h-12 items-center gap-2.5 border-0 bg-brand px-[22px] py-3 font-reading text-[16px] max-phone:text-[15px] leading-[1.12] font-bold text-surface hover:bg-brand-deep hover:text-surface focus-visible:text-surface active:text-surface";
const footerHeading =
  "m-0 mb-3 font-reading text-[18px] leading-[1.12] font-bold tracking-normal max-phone:mb-2 max-phone:text-[13.5px]";
const footerColumn = "flex flex-col items-start gap-[10px] max-phone:gap-1.5";
const footerContactItem = "flex flex-col items-start gap-1 max-phone:gap-0.5";
const footerLabel = "text-[14px] text-muted max-phone:text-[12px]";
const mobileRow =
  "flex min-h-14 w-full items-center justify-between gap-4 border-b border-rule py-3 text-surface transition-[color] duration-[180ms] ease-[ease] hover:text-link aria-[current=page]:text-link";
const mobileMenuRow = cn(
  mobileRow,
  "min-h-16 py-2 text-left font-display text-[clamp(21px,6.8vw,34px)] leading-[1.2] font-bold tracking-[-0.03em] hyphens-none",
);
const mobileSubLink =
  "block py-2 text-[17px] max-phone:text-[16px] text-surface transition-[color] duration-[180ms] ease-[ease] hover:text-link aria-[current=page]:text-link";

export function ActionChevron() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="m9 6 6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
/** On the projects index, switch category in place instead of reloading the route. */
function projectLinkClick(
  event: React.MouseEvent<HTMLAnchorElement>,
  close: () => void,
) {
  const target = new URL(event.currentTarget.href);
  if (
    window.location.pathname.replace(/\/$/, "") === "/projects" &&
    target.pathname.replace(/\/$/, "") === "/projects" &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.shiftKey &&
    !event.altKey
  ) {
    event.preventDefault();
    window.history.replaceState(null, "", target.pathname + target.search);
  }
  close();
}
function NavLabel({
  children,
  active = false,
  className,
}: {
  children: React.ReactNode;
  active?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "relative after:absolute after:inset-x-0 after:bottom-[-6px] after:h-px after:origin-center after:[transform:scaleX(0)] after:bg-current after:transition-[transform] after:duration-[180ms] after:ease-[ease] after:content-[''] group-hover:after:[transform:scaleX(1)] group-focus-visible:after:[transform:scaleX(1)] group-aria-expanded:after:[transform:scaleX(1)] group-aria-[current=page]:after:[transform:scaleX(1)]",
        active && "after:[transform:scaleX(1)]",
        className,
      )}
    >
      {children}
    </span>
  );
}
function MobileSection({
  title,
  index,
  active,
  children,
}: {
  title: string;
  index: number;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <details className="group/section" open={active || undefined}>
      <summary
        className={cn(
          mobileMenuRow,
          "cursor-pointer list-none [&::-webkit-details-marker]:hidden",
          active && "text-link",
        )}
      >
        <StaggeredLabel index={index}>{title}</StaggeredLabel>
        <span className="h-5 w-5 shrink-0 rotate-90 transition-[transform] duration-[180ms] group-open/section:-rotate-90">
          <ActionChevron />
        </span>
      </summary>
      <div className="grid gap-5 border-b border-rule pt-3 pb-5">
        {children}
      </div>
    </details>
  );
}
const mobileScreen =
  "absolute inset-0 overflow-y-auto overscroll-contain px-gutter duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]";
/* Visibility is only transitioned on the way out: a screen sliding in has to be
   focusable at once, and a hidden one must stay out of the tab order. */
const screenShown = "transition-[translate]";
const screenHidden = "invisible transition-[translate,visibility]";

function MobileDrillRow({
  title,
  index,
  panel,
  open,
  active,
  onOpen,
}: {
  title: string;
  index: number;
  panel: CardMenuKey;
  open: boolean;
  active: boolean;
  onOpen: (panel: CardMenuKey, opener: HTMLButtonElement) => void;
}) {
  return (
    <button
      type="button"
      aria-expanded={open}
      aria-controls={`mobile-${panel}`}
      onClick={(event) => onOpen(panel, event.currentTarget)}
      className={cn(
        mobileMenuRow,
        "border-x-0 border-t-0 bg-transparent px-0",
        active && "text-link",
      )}
    >
      <StaggeredLabel index={index}>{title}</StaggeredLabel>
      <span className="h-5 w-5 shrink-0">
        <ActionChevron />
      </span>
    </button>
  );
}
function MobilePanel({
  panel,
  title,
  open,
  onBack,
  children,
}: {
  panel: CardMenuKey;
  title: string;
  open: boolean;
  onBack: () => void;
  children: React.ReactNode;
}) {
  return (
    <div
      id={`mobile-${panel}`}
      className={cn(
        mobileScreen,
        "pb-7",
        open ? screenShown : cn(screenHidden, "translate-x-full"),
      )}
    >
      <button
        type="button"
        onClick={onBack}
        className={cn(
          mobileRow,
          "sticky top-0 z-10 min-h-16 justify-start border-x-0 border-t-0 bg-paper px-0 text-left text-[20px] font-bold max-phone:text-[19px]",
        )}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="h-5 w-5 shrink-0"
        >
          <path
            d="M19 12H5m6-6-6 6 6 6"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="sr-only">Back from </span>
        {title}
      </button>
      <div className="grid gap-5 pt-5">{children}</div>
    </div>
  );
}
function MobileMenu({
  close,
  pathname,
}: {
  close: () => void;
  pathname: string;
}) {
  const [panel, setPanel] = useState<CardMenuKey | null>(null);
  const menu = useRef<HTMLElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const current = (href: string) => (pathname === href ? "page" : undefined);
  const navigate = (event: React.MouseEvent<HTMLAnchorElement>) =>
    projectLinkClick(event, close);
  const openPanel = (next: CardMenuKey, button: HTMLButtonElement) => {
    opener.current = button;
    setPanel(next);
  };
  const back = () => setPanel(null);
  useEffect(() => {
    // Follow the slide with focus: the back button going in, the same row coming out.
    const target = panel
      ? menu.current?.querySelector<HTMLButtonElement>(
          `#mobile-${panel} > button`,
        )
      : opener.current;
    target?.focus({ preventScroll: true });
  }, [panel]);
  return (
    <nav
      ref={menu}
      className="relative h-full overflow-clip"
      aria-label="Main navigation"
    >
      <div
        className={cn(
          mobileScreen,
          "py-7",
          panel ? cn(screenHidden, "-translate-x-full") : screenShown,
        )}
      >
        <div className="grid">
          <Link
            href="/"
            onClick={close}
            aria-current={current("/")}
            className={mobileMenuRow}
          >
            <StaggeredLabel index={0}>Home</StaggeredLabel>
          </Link>
          <MobileDrillRow
            title="Solutions & Services"
            index={1}
            panel="solutions"
            open={panel === "solutions"}
            active={
              pathname.startsWith("/solutions") ||
              pathname.startsWith("/sectors") ||
              pathname === "/services"
            }
            onOpen={openPanel}
          />
          <MobileDrillRow
            title="Reference Projects"
            index={2}
            panel="projects"
            open={panel === "projects"}
            active={pathname.startsWith("/projects")}
            onOpen={openPanel}
          />
          <MobileSection
            title="Company"
            index={3}
            active={["/partners", "/clients", "/careers", "/resources"].some(
              (href) => pathname.startsWith(href),
            )}
          >
            <div>
              {[
                ["/partners", "Our Partners"],
                ["/clients", "Our Clients"],
                ["/careers", "Careers"],
                ["/resources", "Resources"],
              ].map(([href, label]) => (
                <Link
                  key={href}
                  href={href}
                  onClick={close}
                  aria-current={current(href)}
                  className={mobileSubLink}
                >
                  {label}
                </Link>
              ))}
              <a
                href={brochure}
                download
                onClick={close}
                data-analytics-event="brochure_download_click"
                className={mobileSubLink}
              >
                Download Company Profile (PDF)
              </a>
            </div>
          </MobileSection>
          <Link
            href="/about"
            onClick={close}
            aria-current={current("/about")}
            className={mobileMenuRow}
          >
            <StaggeredLabel index={4}>About</StaggeredLabel>
          </Link>
          <Link
            href="/contact"
            onClick={close}
            aria-current={current("/contact")}
            className="mt-6 flex min-h-13 items-center justify-center bg-brand px-5 py-3.5 text-[18px] font-bold text-surface transition-[translate,opacity] delay-[420ms] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-brand-deep hover:text-surface max-phone:text-[17px] starting:translate-y-6 starting:opacity-0"
          >
            Contact Us
          </Link>
        </div>
      </div>
      <MobilePanel
        panel="solutions"
        title="Solutions & Services"
        open={panel === "solutions"}
        onBack={back}
      >
        <MobileNavCards
          menu="solutions"
          pathname={pathname}
          onNavigate={close}
        />
      </MobilePanel>
      <MobilePanel
        panel="projects"
        title="Reference Projects"
        open={panel === "projects"}
        onBack={back}
      >
        <MobileNavCards
          menu="projects"
          pathname={pathname}
          onNavigate={navigate}
        />
      </MobilePanel>
    </nav>
  );
}
const searchItems = [
  ...solutions.map((s) => ({
    title: s.title,
    href: `/solutions/${s.slug}`,
    type: "Solution",
    text: `${s.partner} ${s.description}`,
  })),
  ...brandPages.map((page) => ({
    title: page.title,
    href: `/partners/${page.slug}`,
    type: "Partner",
    text: `${page.name} ${page.products.join(" ")}`,
  })),
  ...sectors.map((s) => ({
    title: s.title,
    href: `/sectors/${s.slug}`,
    type: "Sector",
    text: s.text,
  })),
  ...referenceProjects.map((p) => ({
    title: p.title,
    href: `/projects/${p.slug}`,
    type: "Project",
    text: `${p.category} ${p.description}`,
  })),
  ...[
    ["About Felix", "/about"],
    ["Engineering services", "/services"],
    ["Technology partners", "/partners"],
    ["Our clients", "/clients"],
    ["Company Profile & resources", "/resources"],
    ["Contact our team", "/contact"],
    ["Careers", "/careers"],
  ].map(([title, href]) => ({ title, href, type: "Company", text: title })),
];

export function StudioShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname().replace(/\/$/, "") || "/";
  const router = useRouter();
  const [menu, setMenu] = useState<CardMenuKey | "all" | null>(null);
  const cardMenu = menu === "all" ? null : menu;
  // Counts openings of the full-screen menu. As its key, each opening starts afresh at the
  // first screen, while a closed menu stays mounted to slide out.
  const [menuOpening, setMenuOpening] = useState(0);
  // Kept while the dropdown slides shut, so its cards do not vanish first.
  const [lastCardMenu, setLastCardMenu] = useState<CardMenuKey>("solutions");
  if (cardMenu && cardMenu !== lastCardMenu) setLastCardMenu(cardMenu);
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [hoverCapable, setHoverCapable] = useState(() =>
    typeof window === "undefined"
      ? false
      : window.matchMedia("(hover: hover) and (pointer: fine)").matches,
  );
  const dialog = useRef<HTMLDialogElement>(null);
  const searchButton = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const hoverCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const close = () => setMenu(null);
  function navigateTo(href: string) {
    if (pathname.replace(/\/$/, "") === href) {
      window.history.replaceState(null, "", href);
    } else {
      router.push(href);
    }
  }
  function cancelMenuClose() {
    if (hoverCloseTimer.current) {
      clearTimeout(hoverCloseTimer.current);
      hoverCloseTimer.current = null;
    }
  }
  function openMenuOnHover(key: CardMenuKey) {
    if (!hoverCapable) return;
    cancelMenuClose();
    setMenu(key);
  }
  function scheduleMenuClose() {
    if (!hoverCapable) return;
    cancelMenuClose();
    hoverCloseTimer.current = setTimeout(() => {
      setMenu(null);
      hoverCloseTimer.current = null;
    }, 200);
  }
  useEffect(() => {
    const media = window.matchMedia("(hover: hover) and (pointer: fine)");
    const onChange = () => setHoverCapable(media.matches);
    media.addEventListener("change", onChange);
    return () => {
      media.removeEventListener("change", onChange);
      cancelMenuClose();
    };
  }, []);
  useEffect(() => {
    delete document.documentElement.dataset.theme;
    try {
      localStorage.removeItem("felix-theme");
    } catch {}
  }, []);
  useEffect(() => {
    const outside = (e: MouseEvent) => {
      if (!header.current?.contains(e.target as Node)) setMenu(null);
    };
    const wheel = (e: WheelEvent) => {
      if (
        cardMenu &&
        Math.abs(e.deltaY) > 8 &&
        !header.current?.contains(e.target as Node)
      )
        setMenu(null);
    };
    const touchMove = (e: TouchEvent) => {
      if (cardMenu && !header.current?.contains(e.target as Node))
        setMenu(null);
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menu) {
        setMenu(null);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("click", outside);
    document.addEventListener("wheel", wheel, { passive: true });
    document.addEventListener("touchmove", touchMove, { passive: true });
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("click", outside);
      document.removeEventListener("wheel", wheel);
      document.removeEventListener("touchmove", touchMove);
      document.removeEventListener("keydown", escape);
    };
  }, [menu, cardMenu]);
  useEffect(() => {
    if (searchOpen && !dialog.current?.open) {
      dialog.current?.showModal();
      dialog.current?.querySelector("input")?.focus();
    }
    if (!searchOpen && dialog.current?.open) dialog.current?.close();
  }, [searchOpen]);
  const matches = searchItems.filter((i) =>
    `${i.title} ${i.text}`.toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <>
      <a
        className="fixed top-[-80px] left-[20px] z-[1000] bg-surface px-5 py-3 text-brand hover:text-surface focus:top-[12px]"
        href="#main"
      >
        Skip to content
      </a>
      <header
        className="fixed inset-x-0 top-0 z-[100] border-b border-[#dedfda] bg-surface scheme-light print:hidden"
        ref={header}
      >
        <div className="grid h-[72px] grid-cols-[minmax(74px,_1fr)_auto_minmax(74px,_1fr)] items-center justify-between gap-[20px] px-gutter max-desktop:grid-cols-[minmax(74px,_1fr)_auto] max-desktop:gap-[12px]">
          <Link
            className="flex h-16 w-[74px] shrink-0 items-center text-brand"
            href="/"
            aria-label="Felix Controls Limited, home"
            onClick={close}
          >
            <Image
              src="/assets/felix-logo-web.png"
              width={65}
              height={60}
              alt="Felix Controls Limited"
              className="h-[60px] w-[64px] object-contain"
            />
          </Link>
          <div className="contents">
            <nav
              className="col-start-2 flex items-center gap-2 justify-self-center max-desktop:hidden"
              aria-label="Main navigation"
            >
              <Link
                href="/"
                onClick={close}
                aria-current={pathname === "/" ? "page" : undefined}
                className={primaryLink}
              >
                <NavLabel>Home</NavLabel>
              </Link>
              {(
                [
                  ["solutions", "Solutions & Services"],
                  ["projects", "Reference Projects"],
                ] as const
              ).map(([key, label]) => {
                const isCurrent =
                  pathname.startsWith(`/${key}`) ||
                  (key === "solutions" && pathname === "/services") ||
                  (key === "projects" && pathname === "/clients");
                return (
                  <button
                    key={key}
                    aria-expanded={menu === key}
                    aria-controls={`${key}-menu`}
                    onMouseEnter={() => openMenuOnHover(key)}
                    onMouseLeave={scheduleMenuClose}
                    onClick={(e) => {
                      menuButton.current = e.currentTarget;
                      if (hoverCapable) {
                        close();
                        navigateTo(`/${key}`);
                        return;
                      }
                      setMenu(menu === key ? null : key);
                    }}
                    className={cn(primaryLink, isCurrent && "text-brand")}
                  >
                    <NavLabel active={isCurrent}>{label}</NavLabel>
                    <DirectionIcon className="transition-[transform] duration-[180ms] ease-[ease-out] group-hover:[transform:rotate(90deg)] group-focus-visible:[transform:rotate(90deg)] group-aria-expanded:[transform:rotate(90deg)]" />
                  </button>
                );
              })}
              <Link
                href="/about"
                onClick={close}
                aria-current={pathname === "/about" ? "page" : undefined}
                className={primaryLink}
              >
                <NavLabel>About</NavLabel>
              </Link>
              <a
                href="/contact"
                className={navContact}
                onClick={close}
                aria-current={pathname === "/contact" ? "page" : undefined}
              >
                <NavLabel className="after:hidden">Contact</NavLabel>
              </a>
            </nav>
            <div className="col-start-3 flex items-center gap-2 justify-self-end max-desktop:col-start-2">
              <button
                className={cn("grid", headerIcon)}
                ref={searchButton}
                aria-label="Search website"
                onClick={() => {
                  close();
                  setSearchOpen(true);
                }}
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="h-[22px] w-[22px]"
                >
                  <circle
                    cx="10.5"
                    cy="10.5"
                    r="6.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  <path
                    d="m16 16 5 5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                </svg>
              </button>
              <button
                className={cn("hidden max-desktop:grid", headerIcon)}
                aria-label={menu === "all" ? "Close menu" : "Open menu"}
                aria-expanded={menu === "all"}
                aria-controls="studio-menu"
                onClick={(e) => {
                  menuButton.current = e.currentTarget;
                  if (menu === "all") return close();
                  setMenuOpening((count) => count + 1);
                  setMenu("all");
                }}
              >
                <span className="block w-[24px]">
                  <i
                    className={cn(
                      "my-1.5 block h-px bg-[#0c0c0c] transition-[transform] duration-[180ms]",
                      menu === "all" && "translate-y-[3.5px] rotate-45",
                    )}
                  />
                  <i
                    className={cn(
                      "my-1.5 block h-px bg-[#0c0c0c] transition-[transform] duration-[180ms]",
                      menu === "all" && "-translate-y-[3.5px] -rotate-45",
                    )}
                  />
                </span>
              </button>
            </div>
          </div>
        </div>
        <div id="studio-menu">
          {menuOpening > 0 && (
            <StaggeredMenu key={menuOpening} open={menu === "all"}>
              <MobileMenu close={close} pathname={pathname} />
            </StaggeredMenu>
          )}
        </div>
        <CardNavPanel
          menu={cardMenu ?? lastCardMenu}
          open={cardMenu !== null}
          pathname={pathname}
          onNavigate={(event) => projectLinkClick(event, close)}
          onMouseEnter={cancelMenuClose}
          onMouseLeave={scheduleMenuClose}
        />
      </header>
      <div className="bg-paper pt-[72px] text-ink print:pt-0">{children}</div>
      <footer className="bg-paper text-surface print:hidden">
        {pathname === "/" && (
          <section
            className="bg-paper py-10 text-ink max-desktop:py-8"
            aria-labelledby="home-contact-heading"
          >
            <div className={container}>
              <div className="flex items-center justify-between gap-12 max-desktop:block">
                <div>
                  <h2
                    id="home-contact-heading"
                    className="max-w-[18ch] text-[36.9px] phone:text-[clamp(32.13px,4.21vw,67.32px)]"
                  >
                    <AnimatedCopy>Talk to Our Engineers</AnimatedCopy>
                  </h2>
                  <p className="mb-0 max-w-[65ch]">
                    <AnimatedCopy>
                      Planning a new building, upgrading a system or looking for
                      technical support? Tell us what you need.
                    </AnimatedCopy>
                  </p>
                </div>
                <Link
                  href="/contact"
                  className="flex shrink-0 items-center gap-6 border border-surface bg-transparent px-6 py-[18px] font-bold text-surface hover:bg-brand-deep hover:text-surface max-desktop:mt-6 max-desktop:w-[fit-content]"
                >
                  <span className="desktop:whitespace-nowrap">
                    Discuss
                    <br className="desktop:hidden" /> Your Project
                  </span>
                  <DirectionIcon />
                </Link>
              </div>
            </div>
          </section>
        )}
        <div
          className={cn(
            container,
            "grid grid-cols-[1.5fr_1fr_1fr_1.5fr] gap-8 border-t border-rule py-12 text-left font-reading text-[16px] leading-[1.28] hyphens-none max-desktop:grid-cols-[repeat(2,_minmax(0,_1fr))] max-desktop:gap-[32px_24px] max-phone:gap-x-4 max-phone:gap-y-7 max-phone:py-8 max-phone:text-[14px]",
          )}
        >
          <div className={footerColumn}>
            <h2 className={footerHeading}>Felix Controls Limited</h2>
            <Link href="/about" className="text-surface hover:text-link">
              About Felix
            </Link>
            <Link href="/partners" className="text-surface hover:text-link">
              Partners
            </Link>
            <Link href="/clients" className="text-surface hover:text-link">
              Clients
            </Link>
            <Link href="/careers" className="text-surface hover:text-link">
              Careers
            </Link>
          </div>
          <div className={footerColumn}>
            <h2 className={footerHeading}>Navigation</h2>
            <Link href="/solutions" className="text-surface hover:text-link">
              Solutions
            </Link>
            <Link href="/sectors" className="text-surface hover:text-link">
              Sectors
            </Link>
            <Link href="/services" className="text-surface hover:text-link">
              Services
            </Link>
            <Link href="/projects" className="text-surface hover:text-link">
              Reference Projects
            </Link>
            <Link href="/resources" className="text-surface hover:text-link">
              Browse Company Profile
            </Link>
            <a
              href={brochure}
              download
              data-analytics-event="brochure_download_click"
              className="text-surface hover:text-link"
            >
              Download Company Profile
            </a>
          </div>
          <div className={cn(footerColumn, "max-phone:hidden")}>
            <h2 className={footerHeading}>Sectors</h2>
            {sectors
              .filter((item) =>
                [
                  "commercial",
                  "healthcare",
                  "industry",
                  "residential",
                  "life-sciences",
                ].includes(item.slug),
              )
              .map((item) => (
                <Link
                  key={item.slug}
                  href={`/sectors/${item.slug}`}
                  className="text-surface hover:text-link"
                >
                  {titleCase(item.title)}
                </Link>
              ))}
            <Link href="/sectors" className="text-surface hover:text-link">
              All Sectors
            </Link>
          </div>
          <div className="max-phone:col-span-full">
            <h2 className={footerHeading}>Contact</h2>
            <div className="grid gap-4 max-desktop:grid-cols-[repeat(2,_minmax(0,_1fr))] max-desktop:gap-x-4 max-tiny:gap-y-3">
              <div className={footerContactItem}>
                <span className={footerLabel}>Email</span>
                <a
                  href="mailto:info@felixbd.com"
                  data-analytics-event="contact_email_click"
                  className="text-surface hover:text-link"
                >
                  info@felixbd.com
                </a>
              </div>
              <div className={footerContactItem}>
                <span className={footerLabel}>Contact number</span>
                <a
                  href={`tel:${businessDetails.phone}`}
                  data-analytics-event="contact_phone_click"
                  className="text-surface hover:text-link"
                >
                  +880 1711688680
                </a>
                <a
                  href={`tel:${businessDetails.secondaryPhone}`}
                  data-analytics-event="contact_phone_click"
                  className="text-surface hover:text-link"
                >
                  +880 1713080002
                </a>
              </div>
              <div className={footerContactItem}>
                <span className={footerLabel}>Address</span>
                <address className="not-italic">
                  <AnimatedCopy>
                    Felix Controls Limited, 113/B Love Rd
                    <br />
                    Dhaka 1208, Bangladesh
                  </AnimatedCopy>
                </address>
              </div>
              <div className={footerContactItem}>
                <span className={footerLabel}>Office hours</span>
                <span>{businessDetails.hoursText}</span>
              </div>
              <div className={footerContactItem}>
                <span className={footerLabel}>Follow us</span>
                <a
                  href={businessDetails.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-surface hover:text-link"
                >
                  Facebook
                </a>
              </div>
            </div>
          </div>
        </div>
        <FooterPrivacyLinks />
      </footer>
      <dialog
        className="m-auto max-h-[calc(100svh_-_48px)] w-[min(760px,_calc(100vw_-_40px))] border border-quiet-rule bg-panel p-7 text-ink backdrop:bg-[color-mix(in_srgb,_#f6f6f3_65%,transparent)] max-narrow:p-5"
        ref={dialog}
        aria-labelledby="site-search-title"
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            setSearchOpen(false);
          }
        }}
        onClose={() => {
          setSearchOpen(false);
          searchButton.current?.focus();
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            const r = e.currentTarget.getBoundingClientRect();
            if (
              e.clientX < r.left ||
              e.clientX > r.right ||
              e.clientY < r.top ||
              e.clientY > r.bottom
            )
              e.currentTarget.close();
          }
        }}
      >
        <div className="flex items-center justify-between gap-6">
          <h2
            id="site-search-title"
            className="m-0 text-[28.8px] max-phone:text-[27.9px]"
          >
            <AnimatedCopy>Search Felix</AnimatedCopy>
          </h2>
          <button
            className="grid h-12 w-12 place-items-center border-0 bg-transparent p-3 text-ink hover:bg-brand-wash"
            aria-label="Close search"
            onClick={() => setSearchOpen(false)}
          >
            ×
          </button>
        </div>
        <label className="sr-only" htmlFor="site-search">
          Search solutions, sectors and projects
        </label>
        <div className="mt-6 mb-4 flex items-center border border-quiet-rule bg-panel text-ink focus-within:border-link">
          <input
            id="site-search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search solutions, sectors, projects…"
            type="search"
            autoComplete="off"
            className="min-h-12 w-full min-w-0 rounded-[2px] border-0 bg-panel px-4 py-3.5 text-ink outline-none placeholder:text-muted placeholder:opacity-100 focus-visible:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="border-0 bg-transparent px-4 py-3 text-link"
            >
              Clear
            </button>
          )}
        </div>
        <p className="text-muted" role="status">
          <AnimatedCopy>
            {query
              ? `${matches.length} results`
              : "Explore our solutions, sectors and reference projects."}
          </AnimatedCopy>
        </p>
        <div>
          {matches.length ? (
            matches.map((i) => (
              <Link
                href={i.href}
                key={i.href}
                onClick={() => setSearchOpen(false)}
                className="block border-t border-rule py-4 text-ink hover:text-surface"
              >
                <span>
                  <small className="block font-data text-[calc(1em/1.2)]">
                    <AnimatedCopy>{i.type}</AnimatedCopy>
                  </small>
                  {i.title}
                </span>
              </Link>
            ))
          ) : (
            <div>
              <h3>
                <AnimatedCopy>No Matches Found</AnimatedCopy>
              </h3>
              <p>
                <AnimatedCopy>
                  Try “lighting”, “HVAC” or a project name.
                </AnimatedCopy>
              </p>
              <button
                className="inline-flex min-h-11 items-center border-0 bg-transparent py-2 text-link"
                onClick={() => setQuery("")}
              >
                Clear Search
              </button>
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}
