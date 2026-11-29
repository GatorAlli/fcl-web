// Brand pages at /partners/[brand]/. Every claim restates wording already on the
// site (lib/profile-content.ts and the company profile summaries). Add a project,
// distributor status or product line only once the owner confirms it.
export type BrandPage = {
  slug: string;
  name: string;
  /** Key into `manufacturers` in lib/official-sites.ts. */
  manufacturer: string;
  /** Logo key of the /partners/ entry this brand sits under. */
  partner: string;
  solution: string;
  image: string;
  title: string;
  description: string;
  heading: string;
  relationship: string;
  about: string[];
  products: string[];
};

export const brandPages: BrandPage[] = [
  {
    slug: "honeywell-trend",
    name: "Honeywell Trend",
    manufacturer: "trend",
    partner: "honeywell",
    solution: "building-management",
    image: "solution-bms",
    title: "Honeywell Trend in Bangladesh",
    description:
      "Honeywell Trend building energy management systems in Bangladesh from Felix Controls, with design, installation and support. Contact our engineers.",
    heading: "Honeywell Trend in Bangladesh",
    relationship:
      "Felix represents Trend™ Building Energy Management Systems (BEMS) in Bangladesh.",
    about: [
      "Trend™ systems help reduce energy waste and costs while still maintaining occupant comfort.",
      "Trend™ is able to integrate with many other building systems, including fire, security, lighting and access.",
      "Installing a Trend™ system helps to futureproof your building by intelligently monitoring and controlling your building services.",
    ],
    products: [
      "Building controllers",
      "Building monitoring and operator interfaces",
      "Room temperature control interfaces",
    ],
  },
  {
    slug: "honeywell-webs-n4",
    name: "Honeywell WEBs-N4",
    manufacturer: "honeywell",
    partner: "honeywell",
    solution: "building-management",
    image: "technology-bms",
    title: "Honeywell WEBs-N4 in Bangladesh",
    description:
      "Honeywell WEBs-N4 building management in Bangladesh: monitor and control HVAC, lighting and energy use. Discuss your building with Felix Controls.",
    heading: "Honeywell WEBs-N4 in Bangladesh",
    relationship:
      "Felix represents WEBs-N4™ Building Energy Management Systems (BEMS) in Bangladesh.",
    about: [
      "A building management system monitors and controls technical services such as HVAC and lighting, and the energy used by building devices.",
      "It gives building managers the information and tools to understand energy use, and to control and improve the building’s energy performance.",
      "WEBs-N4™ is able to integrate with many other building systems, including fire, security, lighting and access.",
    ],
    products: [
      "Building energy management",
      "Integration with fire, security, lighting and access systems",
      "Building monitoring and operator interfaces",
    ],
  },
  {
    slug: "siemens",
    name: "Siemens SIMATIC",
    manufacturer: "siemens",
    partner: "siemens",
    solution: "scada",
    image: "controls",
    title: "Siemens SIMATIC in Bangladesh",
    description:
      "Siemens SIMATIC SCADA in Bangladesh from Felix Controls, for data acquisition, archiving and industrial process control. Talk to our engineers.",
    heading: "Siemens SIMATIC SCADA in Bangladesh",
    relationship: "Felix offers SIMATIC SCADA from Siemens in Bangladesh.",
    about: [
      "Data volumes in modern industrial plants grow continuously and must be managed and archived for the long term.",
      "Production processes must be monitored and controlled reliably and efficiently, and constantly optimised.",
      "SIMATIC SCADA is a scalable, open system for integrating data from production to the MES and ERP level and on to cloud solutions.",
    ],
    products: [
      "SIMATIC SCADA",
      "SIMATIC HMI",
      "Industrial controllers",
      "Data acquisition and long-term archiving",
    ],
  },
  {
    slug: "danfoss",
    name: "Danfoss",
    manufacturer: "danfoss",
    partner: "danfoss",
    solution: "variable-frequency-drives",
    image: "technology-drives",
    title: "Danfoss Drives in Bangladesh",
    description:
      "Danfoss VLT and VACON drives in Bangladesh from Felix Controls, for HVAC, water treatment and industrial motors. Ask us to help select your drive.",
    heading: "Danfoss drives in Bangladesh",
    relationship: "Felix represents Danfoss drives in Bangladesh.",
    about: [
      "VLT® and VACON® drives are independent of motor manufacturers and adapt to any motor technology.",
      "Applications include HVAC, water treatment, energy, marine and offshore, mining and minerals, food and beverage, and heavy industries.",
      "The aim is reliable, user-friendly drives that fit the application and reduce total cost of ownership.",
    ],
    products: [
      "VLT® drives",
      "VACON® drives",
      "Variable speed motor control",
      "Power converters",
    ],
  },
  {
    slug: "belimo",
    name: "Belimo",
    manufacturer: "belimo",
    partner: "belimo",
    solution: "hvac-controls",
    image: "technology-hvac",
    title: "Belimo in Bangladesh",
    description:
      "Belimo actuators, control valves and HVAC field devices in Bangladesh through Felix Controls. Send us your valve and actuator schedule for a quote.",
    heading: "Belimo actuators and valves in Bangladesh",
    relationship:
      "Felix handles Belimo products, systems and services for the Bangladesh market.",
    about: [
      "Belimo has developed, manufactured and distributed electric actuators for air dampers and valve technology for heating, ventilation and air conditioning since 1975.",
    ],
    products: [
      "Controllers",
      "Balancing and control valves",
      "Actuators",
      "Sensors and thermostats",
      "Energy meters",
    ],
  },
  {
    slug: "fike",
    name: "Fike",
    manufacturer: "fike",
    partner: "fike",
    solution: "fire-detection",
    image: "technology-fire",
    title: "Fike in Bangladesh",
    description:
      "Fike fire detection and suppression systems in Bangladesh, designed and supported by Felix Controls. Speak to our engineers about your fire risks.",
    heading: "Fike fire protection in Bangladesh",
    relationship:
      "Felix handles Fike products, systems and services for the Bangladesh market.",
    about: [
      "Fike’s fire protection systems can detect a fire in its earliest stages and suppress it without causing collateral damage.",
      "They protect data centres, telecommunications facilities, chemical processing and manufacturing facilities, and power plants.",
      "Felix’s design process starts with understanding the building and its occupancies. We implement the applicable codes and standards and keep you involved in the design.",
    ],
    products: [
      "Intelligent and conventional detection and suppression control systems",
      "Linear heat detection",
      "Early warning detection",
      "Emergency power-off systems",
    ],
  },
];
