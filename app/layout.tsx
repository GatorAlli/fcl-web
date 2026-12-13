import "./globals.css";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { AnalyticsConsentProvider } from "@/components/site/analytics-consent";
import { elementDefaults } from "@/components/site/element-defaults";
import { JsonLd } from "@/components/site/json-ld";
import { StudioShell } from "@/components/site/studio-shell";
import {
  homeDescription,
  homeTitle,
  siteOrigin,
  siteShareMetadata,
  titleSuffix,
} from "@/lib/site-metadata";
import { siteJsonLd } from "@/lib/structured-data";

// Latin-only copies made by scripts/subset-fonts.py. Only the fonts that show on
// first view across the site (body, headings, hero headline) are preloaded.
const manrope = localFont({
  src: [
    { path: "./fonts/manrope-variable.woff2", weight: "400" },
    { path: "./fonts/manrope-variable.woff2", weight: "700" },
  ],
  variable: "--font-manrope",
  display: "swap",
});
const poppins = localFont({
  src: [
    { path: "./fonts/poppins-400.woff2", weight: "400" },
    { path: "./fonts/poppins-700.woff2", weight: "700" },
  ],
  variable: "--font-poppins",
  display: "swap",
});
const archivo = localFont({
  src: "./fonts/archivo-black.woff2",
  weight: "400",
  variable: "--font-archivo",
  display: "swap",
});
const plexMono = localFont({
  src: "./fonts/ibm-plex-mono-400.woff2",
  weight: "400",
  variable: "--font-plex-mono",
  display: "swap",
  preload: false,
});
const publicSans = localFont({
  src: "./fonts/public-sans-variable.woff2",
  weight: "100 900",
  variable: "--font-public-sans",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.FCL_PUBLIC_URL ?? siteOrigin),
  robots:
    process.env.FCL_STATIC_EXPORT === "1"
      ? { index: false, follow: true }
      : undefined,
  title: { default: homeTitle, template: `%s${titleSuffix}` },
  description: homeDescription,
  ...siteShareMetadata,
};

export const viewport: Viewport = { themeColor: "#186636" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${poppins.variable} ${archivo.variable} ${plexMono.variable} ${publicSans.variable} ${elementDefaults}`}
    >
      <body className="m-0 bg-paper font-reading text-[18.7px] leading-[1.32] font-normal text-ink [--control-text:17px] selection:bg-brand selection:text-surface max-narrow:text-[17.6px] max-narrow:[--control-text:16px] phone:text-[15.4px] phone:[--control-text:14px]">
        <JsonLd data={siteJsonLd} />
        <AnalyticsConsentProvider>
          <StudioShell>{children}</StudioShell>
        </AnalyticsConsentProvider>
      </body>
    </html>
  );
}
