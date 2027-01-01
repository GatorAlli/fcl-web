import Link from "next/link";
import {
  projectCategories,
  referenceProjects,
  solutionGroups,
  solutions,
} from "@/lib/company-profile";
import { titleCase } from "@/lib/title-case";
import { cn } from "@/lib/utils";
import { DirectionIcon } from "./direction-icon";
import { sectionAction } from "./styles";

/* Adapted from React Bits "Card Nav" (https://reactbits.dev/components/card-nav): the navbar
   extends downwards and its link cards rise in one after another. The original animates the
   panel height every frame; here only translate and opacity change, and the panel lies over
   the page, so opening it never moves the content below. */

export type CardMenuKey = "solutions" | "projects";
type LinkClick = (event: React.MouseEvent<HTMLAnchorElement>) => void;
type NavLink = { href: string; label: string };
/** A card without links is shown as an outlined button. */
type Card = {
  title: string;
  href?: string;
  links: NavLink[];
};
/** Rows of cards from top to bottom; cards in one row sit side by side. */
type Column = Card[][];

const [buildings, homes, fire, hvac]: Card[] = solutionGroups.map(
  ([group, label]) => ({
    title: titleCase(label),
    links: solutions
      .filter((solution) => solution.group === group)
      .map((solution) => ({
        href: `/solutions/${solution.slug}`,
        label: titleCase(solution.title),
      })),
  }),
);

const [
  pharmaceuticals,
  healthcare,
  commercial,
  transport,
  institutions,
]: Card[] = projectCategories.slice(1).map(([value, title]) => ({
  title,
  href: `/projects?category=${value}`,
  links: referenceProjects
    .filter((project) => project.category === value)
    .map((project) => ({
      href: `/projects/${project.slug}`,
      label: project.title,
    })),
}));

/* Every link row is 44px, a card adds 80px (title and padding) and the gap is 8px, so the
   columns below all come to 344px without stretching anything. Solutions: 2 + 2 links, 3 + 1
   links, 4 links and two 36px buttons. Projects: 6 links, then 5 links and 2 + 1 links, each
   closed by one 36px button.
   When a solution or project is added, rebalance the columns. */
const menus: Record<CardMenuKey, { label: string; columns: Column[] }> = {
  solutions: {
    label: "Explore solutions and services",
    columns: [
      [[buildings], [fire]],
      [
        [homes],
        [
          {
            title: "Services",
            links: [{ href: "/services", label: "Engineering Services" }],
          },
        ],
      ],
      [
        [hvac],
        [{ title: "All Solutions", href: "/solutions", links: [] }],
        [{ title: "All Sectors", href: "/sectors", links: [] }],
      ],
    ],
  },
  projects: {
    label: "Explore project references",
    columns: [
      [[pharmaceuticals]],
      [[commercial], [{ title: "All Projects", href: "/projects", links: [] }]],
      [
        [healthcare],
        [transport, institutions],
        [{ title: "Our Clients", href: "/clients", links: [] }],
      ],
    ],
  },
};
const menuKeys = Object.keys(menus) as CardMenuKey[];

/* Links fill with white on hover, like a button (CardLinkFill). */
const cardLink =
  "group/link flex items-center text-left hyphens-none text-surface transition-[color] duration-[180ms] ease-out hover:text-brand focus-visible:text-brand focus-visible:outline-none";
const cardTitle =
  "font-display text-[19px] desktop:max-wide:text-[17px] leading-[1.15] font-bold";
const cardArrow =
  "size-[18px] basis-[18px] transition-[translate] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/link:translate-x-1 group-focus-visible/link:translate-x-1";

/** The negative margin lets the fill reach past the text, which stays aligned with the title. */
function CardLinkFill({ children }: { children: React.ReactNode }) {
  return (
    <span className="-mx-2 flex min-h-11 min-w-0 flex-1 items-center justify-between gap-1.5 rounded-[2px] px-2 py-0.5 outline-offset-2 outline-surface transition-[background-color] duration-[180ms] ease-out group-hover/link:bg-surface group-focus-visible/link:bg-surface group-focus-visible/link:outline-2 group-active/link:bg-[#edf4ee] group-aria-[current=page]/link:not-group-hover/link:not-group-focus-visible/link:bg-brand-deep">
      {children}
      <DirectionIcon className={cardArrow} />
    </span>
  );
}

function NavCard({
  card,
  pathname,
  onNavigate,
}: {
  card: Card;
  pathname: string;
  onNavigate: LinkClick;
}) {
  if (card.href && card.links.length === 0)
    return (
      <Link
        href={card.href}
        onClick={onNavigate}
        aria-current={pathname === card.href ? "page" : undefined}
        // Green text is brand on the white dropdown and the lighter link on the black phone menu.
        className={cn(
          sectionAction,
          "min-h-9 flex-1 justify-center py-0 transition-[background-color,color] duration-[180ms] ease-out aria-[current=page]:bg-brand aria-[current=page]:text-surface max-phone:min-h-11 desktop:not-hover:not-aria-[current=page]:text-brand",
        )}
      >
        {card.title}
      </Link>
    );
  return (
    <div className="flex min-w-0 flex-auto flex-col gap-1 rounded-[2px] bg-brand p-4 text-surface">
      {card.href ? (
        <Link
          href={card.href}
          onClick={onNavigate}
          className={cn(cardLink, cardTitle)}
        >
          <CardLinkFill>{card.title}</CardLinkFill>
        </Link>
      ) : (
        <p
          className={cn(
            "m-0 flex min-h-11 items-center text-left hyphens-none",
            cardTitle,
          )}
        >
          {card.title}
        </p>
      )}
      <ul className="m-0 flex list-none flex-col p-0">
        {card.links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              onClick={onNavigate}
              aria-current={pathname === link.href ? "page" : undefined}
              className={cn(
                cardLink,
                "text-[15px] leading-[1.2] max-desktop:text-[16px]",
              )}
            >
              <CardLinkFill>{link.label}</CardLinkFill>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function CardColumn({
  rows,
  ...cardProps
}: {
  rows: Column;
  pathname: string;
  onNavigate: LinkClick;
}) {
  return rows.map((cards) => (
    <div key={cards[0].title} className="flex gap-2 max-phone:flex-col">
      {cards.map((card) => (
        <NavCard key={card.title} card={card} {...cardProps} />
      ))}
    </div>
  ));
}

/** One menu's cards, stacked inside the full-screen menu below desktop width. */
export function MobileNavCards({
  menu,
  pathname,
  onNavigate,
}: {
  menu: CardMenuKey;
  pathname: string;
  onNavigate: LinkClick;
}) {
  const { columns } = menus[menu];
  return (
    <div className="grid gap-2 phone:grid-cols-2">
      {columns.map((rows) => (
        <div
          key={rows[0][0].title}
          className="flex flex-col gap-2 phone:last:col-span-2"
        >
          <CardColumn rows={rows} pathname={pathname} onNavigate={onNavigate} />
        </div>
      ))}
    </div>
  );
}

/* A menu's cards are risen while it is open. When the other menu replaces it they fade out at
   once; when the whole panel closes they stay put until it has slid away, then reset. */
const itemMotion = {
  open: "translate-y-0 opacity-100 transition-[translate,opacity] delay-(--rise-delay) duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
  replaced:
    "translate-y-6 opacity-0 [transition:opacity_120ms_ease-out,translate_0s_120ms]",
  closed:
    "translate-y-6 opacity-0 [transition:opacity_0s_300ms,translate_0s_300ms]",
};

/**
 * The desktop dropdown under the navbar. Both menus share one grid cell, so the panel always
 * has the height of the taller one and keeps its size when the visitor moves between them.
 */
export function CardNavPanel({
  menu,
  open,
  pathname,
  onNavigate,
  onMouseEnter,
  onMouseLeave,
}: {
  /** The menu to show; while closing, the one that was open. */
  menu: CardMenuKey;
  open: boolean;
  pathname: string;
  onNavigate: LinkClick;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}) {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-full overflow-clip max-desktop:hidden">
      <div
        inert={!open}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        className={cn(
          "pointer-events-auto grid max-h-[calc(100svh_-_72px)] overflow-y-auto border-b border-[#dedfda] bg-surface px-gutter py-2",
          open
            ? "translate-y-0 transition-[translate] duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            : "invisible -translate-y-full transition-[translate,visibility] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]",
        )}
      >
        {menuKeys.map((key) => {
          const { label, columns } = menus[key];
          const motion =
            itemMotion[key !== menu ? "replaced" : open ? "open" : "closed"];
          return (
            <nav
              key={key}
              id={`${key}-menu`}
              aria-label={label}
              inert={key !== menu}
              // Clipped so cards waiting to rise never give the panel a scrollbar.
              className="mx-auto flex w-full max-w-[1320px] flex-col gap-2 overflow-clip [grid-area:1/1] [overflow-clip-margin:6px]"
            >
              <div className="grid grid-cols-3 gap-2">
                {columns.map((rows, index) => (
                  <div
                    key={rows[0][0].title}
                    className={cn("flex flex-col gap-2", motion)}
                    style={
                      {
                        "--rise-delay": `${40 + index * 50}ms`,
                      } as React.CSSProperties
                    }
                  >
                    <CardColumn
                      rows={rows}
                      pathname={pathname}
                      onNavigate={onNavigate}
                    />
                  </div>
                ))}
              </div>
            </nav>
          );
        })}
      </div>
    </div>
  );
}
