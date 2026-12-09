/**
 * Product artwork taken from the supplied company profile (see
 * `public/assets/brochure/manifest.json` for each crop's source page). These are
 * documentary images of the ranges Felix supplies, shown on the solution pages.
 */
export const brochureProducts: Record<string, { file: string; alt: string }[]> =
  {
    "building-management": [
      {
        file: "bms-dashboard",
        alt: "IQ Vision building-management dashboards on a desktop, laptop and tablet",
      },
      {
        file: "bms-thermostats",
        alt: "Room thermostats and wall controllers for building management",
      },
      {
        file: "bms-controllers",
        alt: "Trend and Honeywell building-management controllers",
      },
    ],
    scada: [
      {
        file: "scada-controllers",
        alt: "Siemens SIMATIC controllers and operator panels",
      },
    ],
    "home-automation": [
      {
        file: "home-products",
        alt: "Control4 touchscreens, remotes and controllers",
      },
      {
        file: "home-keypads",
        alt: "Control4 keypads in a range of finishes",
      },
    ],
    "lighting-control": [
      {
        file: "lighting-mobile",
        alt: "Lutron lighting control app on a phone and tablet",
      },
      {
        file: "lighting-panel",
        alt: "Lutron lighting control panel",
      },
      {
        file: "lighting-products",
        alt: "Lutron keypads, dimmers and sensors",
      },
    ],
    "fire-detection": [
      {
        file: "fire-equipment",
        alt: "Fike fire detection control equipment",
      },
      {
        file: "fire-sprinkler",
        alt: "Fire sprinkler head",
      },
      {
        file: "fire-suppression",
        alt: "Fike clean-agent suppression cylinder",
      },
    ],
    security: [
      {
        file: "security-interfaces",
        alt: "RBH Access software on screens, with card readers and door controllers",
      },
    ],
    "variable-frequency-drives": [
      {
        file: "drive-range",
        alt: "The Danfoss VLT and VACON drive range, from compact drives to cabinets",
      },
    ],
    "hvac-controls": [
      {
        file: "hvac-actuators",
        alt: "Belimo damper and valve actuators",
      },
      {
        file: "hvac-control-interfaces",
        alt: "Belimo HVAC control interfaces",
      },
    ],
    sensors: [
      {
        file: "sensor-interfaces",
        alt: "S+S Regeltechnik room controller and touchscreen interfaces",
      },
    ],
    "manual-valves": [
      {
        file: "manual-valves",
        alt: "Tecofi manual valves with handwheels on plant-room pipework",
      },
    ],
    parking: [
      {
        file: "parking-dashboard",
        alt: "ParkHelp parking guidance dashboard",
      },
    ],
  };
