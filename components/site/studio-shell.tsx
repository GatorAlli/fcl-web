"use client";
import { AnimatedCopy } from "@/components/site/animated-copy";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  brochure,
  solutions,
  sectors,
  referenceProjects,
  solutionGroups,
  projectCategories,
} from "@/lib/company-profile";
import { FooterPrivacyLinks } from "./analytics-consent";
import { DirectionIcon } from "./direction-icon";
import { businessDetails } from "@/lib/business-details";
import { brandPages } from "@/lib/partners";
import { titleCase } from "@/lib/title-case";
import { cn } from "@/lib/utils";
import { container } from "./styles";

/* The header re-points the old --ink, --accent-ink, --green-wash, --link-ink and --rule
   tokens to light-theme values. Those are written out literally below (ink #0c0c0c,
   accent and link = brand, wash #edf4ee, rule #dedfda). The menus reset them to the
   dark tokens, so their classes use the theme tokens directly. */
const headerIcon =
  "h-12 w-12 place-items-center border-0 bg-transparent p-3 text-[#0c0c0c] hover:bg-[#edf4ee] hover:text-brand";
const primaryLink =
  "group inline-flex min-h-12 items-center gap-2.5 border-0 bg-transparent px-4 py-3 font-reading text-[16px] max-phone:text-[15px] leading-[1.12] font-normal text-[#0c0c0c] hover:text-brand focus-visible:text-brand active:text-brand aria-[current=page]:text-brand aria-expanded:text-brand";
const navContact =
  "inline-flex min-h-12 items-center gap-2.5 border-0 bg-brand px-[22px] py-3 font-reading text-[16px] max-phone:text-[15px] leading-[1.12] font-bold text-surface hover:bg-brand-deep hover:text-surface focus-visible:text-surface active:text-surface";
const menuLink =
  "text-surface hover:bg-transparent hover:text-link transition-[color] duration-[180ms] ease-[ease]";
const footerHeading =
  "m-0 mb-3 font-reading text-[20px] leading-[1.12] font-bold tracking-normal max-phone:mb-2 max-phone:text-[15px]";
const footerColumn = "flex flex-col items-start gap-[10px] max-phone:gap-1.5";
const footerContactItem = "flex flex-col items-start gap-1 max-phone:gap-0.5";
const footerLabel = "text-[14px] text-muted max-phone:text-[12px]";
const menuEyebrow =
  "m-0 mb-2 border-b border-rule pb-3 text-[14px] max-phone:text-[13px] font-bold text-muted";
const mobileRow =
  "flex min-h-14 w-full items-center justify-between gap-4 border-b border-rule py-3 text-[20px] max-phone:text-[19px] text-surface transition-[color] duration-[180ms] ease-[ease] hover:text-link aria-[current=page]:text-link";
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
function ProjectDirectory({ close }: { close: () => void }) {
  const navigate = (event: React.MouseEvent<HTMLAnchorElement>) =>
    projectLinkClick(event, close);
  return (
    <nav
      className="mx-auto grid w-full max-w-[1320px] grid-cols-[minmax(0,_3fr)_minmax(200px,_0.9fr)] gap-x-10 pb-5"
      aria-label="Explore project references"
    >
      <div>
        <p className={menuEyebrow}>Projects by category</p>
        <div className="grid grid-cols-3 gap-x-10">
          {projectCategories.slice(1).map(([value, label]) => (
            <Link
              href={`/projects?category=${value}`}
              key={value}
              onClick={navigate}
              className={cn(
                "block py-2 text-[17px] max-phone:text-[16px]",
                menuLink,
              )}
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
      <div className="border-l border-rule pl-8">
        <p className={menuEyebrow}>Explore</p>
        {[
          ["/projects", "All Projects"],
          ["/clients", "Our Clients"],
        ].map(([href, label]) => (
          <Link
            key={href}
            href={href}
            onClick={navigate}
            className={cn(
              "block py-2 text-[17px] font-bold max-phone:text-[16px]",
              menuLink,
            )}
          >
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
function MobileSection({
  title,
  active,
  children,
}: {
  title: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <details className="group/section" open={active || undefined}>
      <summary
        className={cn(
          mobileRow,
          "cursor-pointer list-none [&::-webkit-details-marker]:hidden",
          active && "text-link",
        )}
      >
        {title}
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
function MobileMenu({
  close,
  pathname,
}: {
  close: () => void;
  pathname: string;
}) {
  const current = (href: string) => (pathname === href ? "page" : undefined);
  const navigate = (event: React.MouseEvent<HTMLAnchorElement>) =>
    projectLinkClick(event, close);
  return (
    <nav className="grid" aria-label="Main navigation">
      <Link
        href="/"
        onClick={close}
        aria-current={current("/")}
        className={mobileRow}
      >
        Home
      </Link>
      <MobileSection
        title="Solutions & Services"
        active={
          pathname.startsWith("/solutions") ||
          pathname.startsWith("/sectors") ||
          pathname === "/services"
        }
      >
        {solutionGroups.map(([key, label]) => (
          <div key={key}>
            <p className="m-0 mb-1 text-[14px] font-bold text-muted max-phone:text-[13px]">
              {label}
            </p>
            {solutions
              .filter((item) => item.group === key)
              .map((item) => (
                <Link
                  key={item.slug}
                  href={`/solutions/${item.slug}`}
                  onClick={close}
                  aria-current={current(`/solutions/${item.slug}`)}
                  className={mobileSubLink}
                >
                  {titleCase(item.title)}
                </Link>
              ))}
          </div>
        ))}
        <div className="flex flex-wrap gap-2">
          {[
            ["/solutions", "All Solutions"],
            ["/services", "Engineering Services"],
            ["/sectors", "Sectors"],
          ].map(([href, label]) => (
            <Link
              key={href}
              href={href}
              onClick={close}
              aria-current={current(href)}
              className="border border-rule px-4 py-2 text-[15px] text-surface hover:border-link hover:text-link aria-[current=page]:border-link aria-[current=page]:text-link max-phone:text-[14px]"
            >
              {label}
            </Link>
          ))}
        </div>
      </MobileSection>
      <MobileSection
        title="Reference Projects"
        active={pathname.startsWith("/projects")}
      >
        <div>
          {projectCategories.slice(1).map(([value, label]) => (
            <Link
              key={value}
              href={`/projects?category=${value}`}
              onClick={navigate}
              className={mobileSubLink}
            >
              {label}
            </Link>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {[
            ["/projects", "All Projects"],
            ["/clients", "Our Clients"],
          ].map(([href, label]) => (
            <Link
              key={href}
              href={href}
              onClick={navigate}
              aria-current={current(href)}
              className="border border-rule px-4 py-2 text-[15px] text-surface hover:border-link hover:text-link aria-[current=page]:border-link aria-[current=page]:text-link max-phone:text-[14px]"
            >
              {label}
            </Link>
          ))}
        </div>
      </MobileSection>
      <Link
        href="/about"
        onClick={close}
        aria-current={current("/about")}
        className={mobileRow}
      >
        About
      </Link>
      <MobileSection
        title="Company"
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
        href="/contact"
        onClick={close}
        aria-current={current("/contact")}
        className="mt-6 flex min-h-13 items-center justify-center bg-brand px-5 py-3.5 text-[18px] font-bold text-surface hover:bg-brand-deep hover:text-surface max-phone:text-[17px]"
      >
        Contact Us
      </Link>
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
  const [menu, setMenu] = useState<string | null>(null);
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
  const referenceContent = useRef<HTMLDivElement>(null);
  const [referenceHeight, setReferenceHeight] = useState(0);
  const hoverCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const close = () => setMenu(null);
  function navigateTo(href: string) {
    if (pathname.replace(/\/$/, "") === href) {
      window.history.replaceState(null, "", href);
    } else {
      router.push(href);
    }
  }
  function openProjects() {
    navigateTo("/projects");
    setMenu(menu === "projects" ? null : "projects");
  }
  function cancelMenuClose() {
    if (hoverCloseTimer.current) {
      clearTimeout(hoverCloseTimer.current);
      hoverCloseTimer.current = null;
    }
  }
  function openMenuOnHover(key: string) {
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
    const element = referenceContent.current;
    if (!element) return;
    const observer = new ResizeObserver(() =>
      setReferenceHeight(element.getBoundingClientRect().height),
    );
    observer.observe(element);
    return () => observer.disconnect();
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
        menu === "projects" &&
        Math.abs(e.deltaY) > 8 &&
        !header.current?.contains(e.target as Node)
      )
        setMenu(null);
    };
    const touchMove = (e: TouchEvent) => {
      if (menu === "projects" && !header.current?.contains(e.target as Node))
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
  }, [menu]);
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
  const menuOpen = Boolean(menu) && menu !== "projects";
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
              width={270}
              height={250}
              alt="Felix Controls Limited"
              unoptimized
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
              {[
                ["solutions", "Solutions & Services"],
                ["projects", "Reference Projects"],
              ].map(([key, label]) => {
                const isCurrent =
                  pathname.startsWith(`/${key}`) ||
                  (key === "solutions" && pathname === "/services") ||
                  (key === "projects" && pathname === "/clients");
                return (
                  <button
                    key={key}
                    aria-expanded={menu === key}
                    aria-controls={
                      key === "projects" ? "reference-menu" : "studio-menu"
                    }
                    onMouseEnter={() => openMenuOnHover(key)}
                    onMouseLeave={scheduleMenuClose}
                    onClick={(e) => {
                      menuButton.current = e.currentTarget;
                      if (hoverCapable) {
                        close();
                        navigateTo(
                          key === "projects" ? "/projects" : "/solutions",
                        );
                        return;
                      }
                      if (key === "projects") openProjects();
                      else setMenu(menu === key ? null : key);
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
                aria-label={menu ? "Close menu" : "Open menu"}
                aria-expanded={Boolean(menu)}
                aria-controls={
                  menu === "projects" ? "reference-menu" : "studio-menu"
                }
                onClick={(e) => {
                  menuButton.current = e.currentTarget;
                  setMenu(menu ? null : "all");
                }}
              >
                <span className="block w-[24px]">
                  <i
                    className={cn(
                      "my-1.5 block h-px bg-[#0c0c0c] transition-[transform] duration-[180ms]",
                      menu && "translate-y-[3.5px] rotate-45",
                    )}
                  />
                  <i
                    className={cn(
                      "my-1.5 block h-px bg-[#0c0c0c] transition-[transform] duration-[180ms]",
                      menu && "-translate-y-[3.5px] -rotate-45",
                    )}
                  />
                </span>
              </button>
            </div>
          </div>
        </div>
        <div
          id="studio-menu"
          className={cn(
            "max-h-[calc(100svh_-_72px)] overflow-y-auto bg-paper text-ink scheme-dark",
            menuOpen && "max-desktop:animate-menu-enter",
          )}
          hidden={!menu || menu === "projects"}
          onMouseEnter={cancelMenuClose}
          onMouseLeave={scheduleMenuClose}
        >
          <div className="m-auto px-gutter py-7 desktop:pb-2">
            {menu === "all" && <MobileMenu close={close} pathname={pathname} />}
            {menu === "solutions" && (
              <nav
                className="mx-auto grid w-full max-w-[1320px] grid-cols-[repeat(4,_minmax(0,_1fr))_minmax(200px,_0.9fr)] gap-x-10 pb-5"
                aria-label="Explore solutions and services"
              >
                {solutionGroups.map(([key, label]) => (
                  <div key={key}>
                    <p className={menuEyebrow}>{label}</p>
                    <ul className="m-0 list-none p-0">
                      {solutions
                        .filter((item) => item.group === key)
                        .map((item) => (
                          <li key={item.slug}>
                            <Link
                              href={`/solutions/${item.slug}`}
                              onClick={close}
                              aria-current={
                                pathname === `/solutions/${item.slug}`
                                  ? "page"
                                  : undefined
                              }
                              className={cn(
                                "block py-2 text-[17px] aria-[current=page]:text-link max-phone:text-[16px]",
                                menuLink,
                                "w-fit origin-left transition-[color,scale] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105 focus-visible:scale-105 motion-reduce:transition-[color]",
                              )}
                            >
                              {titleCase(item.title)}
                            </Link>
                          </li>
                        ))}
                    </ul>
                  </div>
                ))}
                <div className="border-l border-rule pl-8">
                  <p className={menuEyebrow}>Explore</p>
                  {[
                    ["/solutions", "All Solutions"],
                    ["/services", "Engineering Services"],
                    ["/sectors", "Sectors"],
                  ].map(([href, label]) => (
                    <Link
                      key={href}
                      href={href}
                      onClick={close}
                      className={cn(
                        "block py-2 text-[17px] font-bold max-phone:text-[16px]",
                        menuLink,
                      )}
                    >
                      {label}
                    </Link>
                  ))}
                </div>
              </nav>
            )}
          </div>
        </div>
        <div
          id="reference-menu"
          className={cn(
            "max-h-[calc(100svh_-_72px)] overflow-y-auto bg-paper text-ink scheme-dark aria-hidden:hidden",
            menu === "projects" && "max-desktop:animate-menu-enter",
          )}
          aria-hidden={menu !== "projects"}
          inert={menu !== "projects"}
          onMouseEnter={cancelMenuClose}
          onMouseLeave={scheduleMenuClose}
        >
          <div>
            <div
              className="m-auto px-gutter py-7 desktop:pb-2"
              ref={referenceContent}
            >
              <ProjectDirectory close={close} />
            </div>
          </div>
        </div>
      </header>
      <div
        className="bg-paper pt-[72px] text-ink print:pt-0"
        style={
          {
            "--reference-menu-height":
              menu === "projects" ? `${referenceHeight}px` : "0px",
          } as CSSProperties
        }
      >
        {children}
      </div>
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
                    className="max-w-[18ch] text-[41px] phone:text-[clamp(35.7px,4.675vw,74.8px)]"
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
            "grid grid-cols-[1.5fr_1fr_1fr_1.5fr] gap-8 border-t border-rule py-12 font-reading text-[16px] leading-[1.28] max-desktop:grid-cols-[repeat(2,_minmax(0,_1fr))] max-desktop:gap-[32px_24px] max-phone:gap-x-4 max-phone:gap-y-7 max-phone:py-8 max-phone:text-[14px]",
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
                    Dhaka 1212, Bangladesh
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
            className="m-0 text-[32px] max-phone:text-[31px]"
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
