"use client";

import Link from "next/link";
import {
  createContext,
  Suspense,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { SiteAnalytics, stopSiteAnalytics } from "./site-analytics";
import { cn } from "@/lib/utils";
import { container } from "./styles";

const policyLink =
  "inline-flex min-h-11 items-center whitespace-nowrap text-muted hover:text-surface hover:underline underline-offset-[3px]";
const settingsButton = cn(policyLink, "border-0 bg-transparent p-0");
const separator = "h-[1em] w-px bg-rule";
const actionButton =
  "min-h-11 rounded-[2px] border border-rule bg-transparent px-3.5 py-2.5 font-display text-[14px] max-phone:text-[13px] leading-[1.12] font-bold text-ink hover:border-link hover:bg-brand-deep focus-visible:border-link focus-visible:bg-brand-deep max-[721px]:px-2";

type ConsentChoice = "accepted" | "rejected";

const preferenceKey = "felix-analytics-consent-v1";
const preferenceListeners = new Set<() => void>();
let sessionChoice: ConsentChoice | undefined;

function readChoice() {
  if (sessionChoice) return sessionChoice;

  try {
    if (window.sessionStorage.getItem(preferenceKey) === "rejected") {
      return "rejected";
    }
  } catch {
    // The first-party preference may be unavailable in restricted browsers.
  }

  try {
    const choice = window.localStorage.getItem(preferenceKey);
    return choice === "accepted" || choice === "rejected" ? choice : null;
  } catch {
    return null;
  }
}

function subscribe(listener: () => void) {
  preferenceListeners.add(listener);

  function onStorage(event: StorageEvent) {
    if (event.key !== null && event.key !== preferenceKey) return;

    sessionChoice = undefined;
    if (readChoice() !== "accepted") stopSiteAnalytics();
    listener();
  }

  window.addEventListener("storage", onStorage);
  return () => {
    preferenceListeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function saveChoice(choice: ConsentChoice) {
  sessionChoice = choice;

  try {
    window.localStorage.setItem(preferenceKey, choice);

    try {
      window.sessionStorage.removeItem(preferenceKey);
    } catch {
      // The persisted choice is still available.
    }
  } catch {
    if (choice === "rejected") {
      // Keep the withdrawal across the reload if local storage is read-only.
      try {
        window.sessionStorage.setItem(preferenceKey, choice);
      } catch {
        // The in-memory choice still governs the current document.
      }
    }
  }

  if (choice === "rejected") stopSiteAnalytics();
  preferenceListeners.forEach((listener) => listener());
}

const preferencesContext = createContext<{
  open: (trigger: HTMLButtonElement) => void;
  visible: boolean;
} | null>(null);

export function FooterPrivacyLinks() {
  const preferences = useContext(preferencesContext);

  return (
    <div
      className={cn(
        container,
        "flex flex-wrap items-center justify-center gap-x-3 border-t border-rule bg-paper py-1 font-reading text-[14px] leading-[1.28] font-normal max-phone:text-[13px]",
      )}
    >
      <nav className="flex items-center gap-3" aria-label="Website policies">
        <Link className={policyLink} href="/privacy/">
          Privacy Policy
        </Link>
        <span className={separator} aria-hidden="true" />
        <Link className={policyLink} href="/terms/">
          Terms of Service
        </Link>
      </nav>
      {preferences && (
        <>
          <span
            className={cn(separator, "max-[561px]:hidden")}
            aria-hidden="true"
          />
          <button
            type="button"
            className={settingsButton}
            aria-controls="analytics-consent"
            aria-expanded={preferences.visible}
            onClick={(event) => preferences.open(event.currentTarget)}
          >
            Cookie Settings
          </button>
        </>
      )}
    </div>
  );
}

export function AnalyticsConsentProvider({
  children,
}: {
  children: ReactNode;
}) {
  const choice = useSyncExternalStore(subscribe, readChoice, () => undefined);
  const [preferencesOpen, setPreferencesOpen] = useState(false);
  const opener = useRef<HTMLButtonElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const visible = choice === null || preferencesOpen;

  useEffect(() => {
    if (preferencesOpen) title.current?.focus();
  }, [preferencesOpen]);

  function openPreferences(trigger: HTMLButtonElement) {
    opener.current = trigger;
    setPreferencesOpen(true);
  }

  function closePreferences() {
    setPreferencesOpen(false);
    opener.current?.focus();
    opener.current = null;
  }

  function choose(nextChoice: ConsentChoice) {
    saveChoice(nextChoice);
    closePreferences();
  }

  return (
    <preferencesContext.Provider value={{ open: openPreferences, visible }}>
      {children}
      <aside
        id="analytics-consent"
        aria-labelledby="analytics-consent-title"
        className={cn(
          "fixed inset-x-gutter bottom-[max(16px,env(safe-area-inset-bottom))] z-20 mx-auto grid max-h-[calc(100dvh_-_32px)] max-w-[72rem] grid-cols-[minmax(0,_1fr)_auto] items-center gap-[clamp(16px,3vw,40px)] overflow-y-auto border border-t-[3px] border-rule border-t-link bg-paper p-[clamp(16px,2.5vw,28px)] text-ink shadow-[0_8px_28px_rgb(0_0_0/22%)] max-[721px]:grid-cols-[minmax(0,_1fr)]",
        )}
        hidden={!visible}
        onKeyDown={(event) => {
          if (event.key === "Escape" && preferencesOpen && choice !== null) {
            closePreferences();
          }
        }}
      >
        <div>
          <h2
            id="analytics-consent-title"
            ref={title}
            tabIndex={-1}
            className="mb-[6px] font-display text-[18px] leading-[1.04] font-bold tracking-normal max-phone:text-[17.1px]"
          >
            {preferencesOpen ? "Cookie Settings" : "Optional Analytics"}
          </h2>
          <p className="m-0 font-reading text-[15.4px] leading-[1.28] font-normal text-muted max-phone:text-[14.3px]">
            Help us understand visits and improve site performance by allowing
            Google Analytics and Cloudflare Web Analytics. See our{" "}
            <Link
              className="text-ink underline underline-offset-[3px]"
              href="/privacy/"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </div>
        <div className="grid grid-cols-[repeat(2,_1fr)] gap-2">
          <button
            type="button"
            className={actionButton}
            onClick={() => choose("accepted")}
          >
            Accept analytics
          </button>
          <button
            type="button"
            className={actionButton}
            onClick={() => choose("rejected")}
          >
            Reject analytics
          </button>
        </div>
      </aside>
      {choice === "accepted" && (
        <Suspense fallback={null}>
          <SiteAnalytics />
        </Suspense>
      )}
    </preferencesContext.Provider>
  );
}
