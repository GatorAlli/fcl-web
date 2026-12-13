import { networkInterfaces } from "node:os";
import type { NextConfig } from "next";
import imageWidths from "./lib/image-widths.json";

const cpanelExport = process.env.FCL_CPANEL_EXPORT === "1";

// `next dev` blocks its scripts and live-reload socket for hostnames other than
// localhost, so other devices on the network get a page with no interactivity.
const lanAddresses = Object.values(networkInterfaces())
  .flatMap((addresses) => addresses ?? [])
  .filter(({ family, internal }) => family === "IPv4" && !internal)
  .map(({ address }) => address);

const nextConfig: NextConfig = {
  allowedDevOrigins: lanAddresses,
  distDir: cpanelExport ? ".next" : (process.env.FCL_DIST_DIR ?? ".next"),
  output: cpanelExport ? "export" : undefined,
  trailingSlash: cpanelExport,
  // The host only serves files, so images are resized before the build and the
  // loader picks a copy. Both use the widths in lib/image-widths.json.
  images: {
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
    ...imageWidths,
  },
  // Static export cannot redirect; the cPanel host needs its own rule.
  redirects: cpanelExport
    ? undefined
    : async () => [
        {
          source: "/sectors/lodging",
          destination: "/sectors/hospitality",
          permanent: true,
        },
      ],
  experimental: {
    agentFeedback: true,
    agentUpgrade: "security",
    ...(cpanelExport ? { cpus: 2 } : {}),
  },
  cacheComponents: !cpanelExport,
  partialPrefetching: !cpanelExport,
};

export default nextConfig;
