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
  "group inline-flex min-h-12 items-center gap-2.5 border-0 bg-transparent px-4 py-3 font-reading text-[16px] leading-[1.4] font-normal text-[#0c0c0c] hover:text-brand focus-visible:text-brand active:text-brand aria-[current=page]:text-brand aria-expanded:text-brand";
const navContact =
  "inline-flex min-h-12 items-center gap-2.5 border-0 bg-brand px-[22px] py-3 font-reading text-[16px] leading-[1.4] font-bold text-surface hover:bg-brand-deep hover:text-surface focus-visible:text-surface active:text-surface";
const menuLink =
  "text-surface hover:bg-transparent hover:text-link transition-[color] duration-[180ms] ease-[ease]";
const menuHeading =
  "flex min-h-14 items-center justify-center bg-brand px-5 py-3 font-display text-[26px] leading-[1.3] font-bold text-surface";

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
function ProjectDirectory({
  close,
  reference = false,
}: {
  close: () => void;
  reference?: boolean;
}) {
  function navigate(event: React.MouseEvent<HTMLAnchorElement>) {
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
  // The reference menu's headings hover to the deep brand. The first heading stays
  // brand while the index page lists every category.
  const heading = cn(
    menuHeading,
    reference
      ? "hover:bg-brand-deep hover:text-surface [body:has(.project-index-page_[data-project-category=all])_&]:first:bg-brand"
      : "transition-[color] duration-[180ms] ease-[ease] hover:bg-transparent hover:text-link",
  );
  return (
    <nav
      className="m-auto grid max-w-[1100px] grid-cols-[repeat(2,_minmax(0,_1fr))] gap-[20px_48px] max-desktop:grid-cols-[minmax(0,_1fr)] max-desktop:gap-6"
      aria-label="Explore project references"
    >
      <Link href="/projects" className={heading} onClick={navigate}>
        All Projects
      </Link>
      <Link href="/clients" className={heading} onClick={navigate}>
        Clients
      </Link>
      <div className="col-span-full grid grid-cols-[repeat(2,_minmax(0,_1fr))] gap-x-12 gap-y-0 max-desktop:grid-cols-[minmax(0,_1fr)] max-desktop:gap-0">
        {projectCategories.slice(1).map(([value, label]) => {
          return (
            <Link
              href={`/projects?category=${value}`}
              key={value}
              onClick={navigate}
              className="flex min-h-12 items-center gap-4 border-b border-[rgb(255_255_255/0.12)] px-4 py-2.5 text-[20px] text-surface transition-[color] duration-[180ms] ease-[ease] last:border-b-0 hover:bg-transparent hover:text-link desktop:nth-last-[-n+2]:border-b-0"
            >
              <span>{label}</span>
            </Link>
          );
        })}
      </div>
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
                  <i className="my-1.5 block h-px bg-[#0c0c0c]" />
                  <i className="my-1.5 block h-px bg-[#0c0c0c]" />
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
            <div className="grid gap-7">
              {menu === "all" && (
                <nav className="grid gap-2" aria-label="Main navigation">
                  <Link
                    href="/"
                    onClick={close}
                    className={cn("block py-[10px]", menuLink)}
                  >
                    Home
                  </Link>
                  <Link
                    href="/solutions"
                    onClick={close}
                    className={cn("block py-[10px]", menuLink)}
                  >
                    Solutions & Services
                  </Link>
                  <Link
                    href="/projects"
                    onClick={(event) => {
                      event.preventDefault();
                      openProjects();
                    }}
                    className={cn("block py-[10px]", menuLink)}
                  >
                    Reference Projects
                  </Link>
                  <Link
                    href="/about"
                    onClick={close}
                    className={cn("block py-[10px]", menuLink)}
                  >
                    About
                  </Link>
                  <a
                    href="/contact"
                    onClick={close}
                    className={cn("block bg-brand px-4 py-[10px]", menuLink)}
                  >
                    Contact
                  </a>
                </nav>
              )}
              {(menu === "solutions" || menu === "all") && (
                <>
                  <div className="flex items-start justify-between gap-8 max-desktop:block">
                    {menu === "solutions" && (
                      <h2 className="m-0 text-[32px] text-ink">
                        <AnimatedCopy>Solutions & Services</AnimatedCopy>
                      </h2>
                    )}
                    <nav
                      className="flex flex-wrap gap-3"
                      aria-label="Explore solutions and sectors"
                    >
                      {menu === "solutions" && (
                        <Link
                          href="/solutions"
                          onClick={close}
                          className={cn(
                            "border border-rule px-[18px] py-[10px]",
                            menuLink,
                          )}
                        >
                          All Solutions
                        </Link>
                      )}
                      <Link
                        href="/services"
                        onClick={close}
                        className={cn(
                          "border border-rule px-[18px] py-[10px]",
                          menuLink,
                        )}
                      >
                        Engineering Services
                      </Link>
                      <Link
                        href="/sectors"
                        onClick={close}
                        className={cn(
                          "border border-rule px-[18px] py-[10px]",
                          menuLink,
                        )}
                      >
                        Sectors
                      </Link>
                    </nav>
                  </div>
                  <ul className="m-0 list-none columns-4 gap-x-10 p-0 max-wide:columns-3 max-desktop:columns-1">
                    {solutionGroups.flatMap(([key]) =>
                      solutions
                        .filter((item) => item.group === key)
                        .map((item) => (
                          <li
                            key={item.slug}
                            className="break-inside-avoid border-b border-[rgb(255_255_255/0.12)] desktop:max-wide:nth-[4n]:border-b-0 wide:nth-[3n]:border-b-0"
                          >
                            <AnimatedCopy>
                              <Link
                                href={`/solutions/${item.slug}`}
                                onClick={close}
                                className={cn(
                                  "block py-[10px] text-[1.1em]",
                                  menuLink,
                                )}
                              >
                                {titleCase(item.short)}
                              </Link>
                            </AnimatedCopy>
                          </li>
                        )),
                    )}
                  </ul>
                </>
              )}
              {menu === "all" && <ProjectDirectory close={close} />}
              {(menu === "company" || menu === "all") && (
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
                      className={cn("block py-[10px]", menuLink)}
                    >
                      {label}
                    </Link>
                  ))}
                  <a
                    href={brochure}
                    download
                    onClick={close}
                    data-analytics-event="brochure_download_click"
                    className={cn("block py-[10px]", menuLink)}
                  >
                    Company Profile <span>PDF </span>
                  </a>
                </div>
              )}
            </div>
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
              <ProjectDirectory close={close} reference />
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
                    className="max-w-[18ch] text-[clamp(42px,5.5vw,88px)]"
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
            "grid grid-cols-[1.5fr_1fr_1fr_1.5fr] gap-8 border-t border-rule py-12 font-reading text-[16px] leading-[1.6] max-desktop:grid-cols-[repeat(2,_minmax(0,_1fr))] max-desktop:gap-[32px_24px] max-tiny:grid-cols-[minmax(0,_1fr)] max-tiny:gap-6",
          )}
        >
          <div className="flex flex-col items-start gap-[10px]">
            <h2 className="m-0 mb-3 font-reading text-[20px] leading-[1.4] font-bold tracking-normal">
              Felix Controls Limited
            </h2>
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
          <div className="flex flex-col items-start gap-[10px]">
            <h2 className="m-0 mb-3 font-reading text-[20px] leading-[1.4] font-bold tracking-normal">
              Navigation
            </h2>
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
          <div className="flex flex-col items-start gap-[10px]">
            <h2 className="m-0 mb-3 font-reading text-[20px] leading-[1.4] font-bold tracking-normal">
              Sectors
            </h2>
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
          <div className="flex flex-col items-start gap-[10px]">
            <h2 className="m-0 mb-3 font-reading text-[20px] leading-[1.4] font-bold tracking-normal">
              Contact
            </h2>
            <span className="mt-2 text-muted">Email</span>
            <a
              href="mailto:info@felixbd.com"
              data-analytics-event="contact_email_click"
              className="text-surface hover:text-link"
            >
              info@felixbd.com
            </a>
            <span className="mt-2 text-muted">Contact number</span>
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
            <span className="mt-2 text-muted">Address</span>
            <address>
              <AnimatedCopy>
                113/B, Tejgaon Industrial Area
                <br />
                Dhaka 1208, Bangladesh
              </AnimatedCopy>
            </address>
            <span className="mt-2 text-muted">Office hours</span>
            <span>{businessDetails.hoursText}</span>
            <span className="mt-2 text-muted">Follow us</span>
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
          <h2 id="site-search-title" className="m-0 text-[32px]">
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
