// Search titles and descriptions (docs/seo-plan.md, section 5). Titles get the
// " | Felix Controls" suffix. Descriptions run 140 to 155 characters.
// docs/seo-copy-review.md lists them for the owner's review.
type PageCopy = { title: string; description: string };

export const pageCopy = {
  about: {
    title: "About Us",
    description:
      "Felix Controls Limited is a Dhaka engineering company delivering building automation since 2010. Meet our leaders and see how we work on your project.",
  },
  services: {
    title: "BMS Design & Maintenance",
    description:
      "Design, installation, commissioning and maintenance of building systems in Bangladesh, with a 24/7 service support arrangement. Discuss your project.",
  },
  solutions: {
    title: "Building Automation Solutions",
    description:
      "Building management, SCADA, fire protection, security, parking, lighting and HVAC control solutions in Bangladesh. Find the system your building needs.",
  },
  sectors: {
    title: "Building Automation by Sector",
    description:
      "Building automation in Bangladesh for offices, hospitals, pharmaceuticals, industry, data centres, hotels and homes. See the systems for your sector.",
  },
  partners: {
    title: "Technology Partners",
    description:
      "Honeywell, Siemens, Danfoss, Belimo, Fike and other technology partners behind our building systems in Bangladesh. Ask us which platform suits you.",
  },
  clients: {
    title: "Our Clients in Bangladesh",
    description:
      "Banks, pharmaceutical makers, hospitals, developers and multinationals are among Felix Controls’ 100+ customers in Bangladesh. See our client list.",
  },
  projects: {
    title: "BMS & Fire Safety Projects",
    description:
      "Reference projects across Bangladesh in transport, pharmaceuticals, healthcare, commercial developments and institutions. Discuss your own with us.",
  },
  contact: {
    title: "Contact Us",
    description:
      "Call +880 1713080002, email info@felixbd.com or visit Felix Controls at 113/B Tejgaon Industrial Area, Dhaka. Tell us about your building systems.",
  },
  careers: {
    title: "Engineering Careers in Dhaka",
    description:
      "Engineering careers in Dhaka across building management, automation, HVAC controls, fire protection and security. Contact us about opportunities.",
  },
  resources: {
    title: "Company Profile (PDF)",
    description:
      "Download the Felix Controls company profile (PDF): systems, technology partners, client references and project photographs from our work in Bangladesh.",
  },
} satisfies Record<string, PageCopy>;

// `lead` is the visible opening sentence that names the service and the country.
export const solutionCopy: Record<string, PageCopy & { lead: string }> = {
  "building-management": {
    title: "BMS in Bangladesh",
    description:
      "Building management systems (BMS) in Bangladesh with Honeywell Trend and WEBs-N4: design, installation and 24/7 support. Talk to our Dhaka engineers.",
    lead: "Felix Controls designs, installs and maintains building management systems (BMS) in Bangladesh.",
  },
  scada: {
    title: "SCADA Systems in Bangladesh",
    description:
      "SCADA systems in Bangladesh built on Siemens SIMATIC for data acquisition, monitoring and process control. Ask our Dhaka engineers about your plant.",
    lead: "Felix Controls delivers SCADA systems in Bangladesh for industrial monitoring and control.",
  },
  "home-automation": {
    title: "Home Automation in Dhaka",
    description:
      "Home automation in Dhaka with Control4: lighting, music, video, climate and security working together. Plan your smart home with our engineering team.",
    lead: "Felix Controls provides home automation systems in Dhaka and across Bangladesh.",
  },
  "lighting-control": {
    title: "Lighting Control in Bangladesh",
    description:
      "Lutron lighting control systems in Bangladesh for homes and commercial buildings, with shade and temperature control. Contact us to plan your system.",
    lead: "Felix Controls supplies lighting control systems in Bangladesh for homes and commercial buildings.",
  },
  "fire-detection": {
    title: "Fire Detection & Suppression",
    description:
      "Fire detection and suppression systems in Bangladesh with Fike: early warning, suppression and protection design. Speak to our fire safety engineers.",
    lead: "Felix Controls designs and installs fire detection and suppression systems in Bangladesh.",
  },
  security: {
    title: "Access Control & Security",
    description:
      "Access control, alarm monitoring and video surveillance in Bangladesh on RBH Access technology, for single and multi-site buildings. Contact our team.",
    lead: "Felix Controls provides access control and integrated security systems in Bangladesh.",
  },
  "variable-frequency-drives": {
    title: "Variable Frequency Drives",
    description:
      "Variable frequency drives in Bangladesh: Danfoss VLT and VACON drives for HVAC, water and industry motors. Ask our engineers to help you choose one.",
    lead: "Felix Controls supplies variable frequency drives (VFD) in Bangladesh.",
  },
  "hvac-controls": {
    title: "HVAC Controls & Actuators",
    description:
      "HVAC controls in Bangladesh: control and balancing valves, actuators, sensors, thermostats and energy meters. Send us your requirement for a proposal.",
    lead: "Felix Controls supplies HVAC control products, valves and actuators in Bangladesh.",
  },
  sensors: {
    title: "Building Sensors in Bangladesh",
    description:
      "Building sensors and field devices in Bangladesh from S+S Regeltechnik, for heating, ventilation and cleanroom measurement. Ask us about your points.",
    lead: "Felix Controls supplies building sensors and field devices in Bangladesh.",
  },
  "manual-valves": {
    title: "Butterfly & Balancing Valves",
    description:
      "Tecofi valves and accessories in Bangladesh for fluid transfer, pharmaceutical, chemical and air-conditioning systems. Send us your valve schedule.",
    lead: "Felix Controls supplies manual valves and accessories in Bangladesh.",
  },
  parking: {
    title: "Parking Guidance Systems",
    description:
      "Parking guidance systems in Bangladesh with ParkHelp sensors, availability displays and central management. Talk to us about your car park project.",
    lead: "Felix Controls provides parking guidance and management systems in Bangladesh.",
  },
};

export const sectorCopy: Record<string, PageCopy> = {
  commercial: {
    title: "Commercial Building Automation",
    description:
      "Building automation for offices and commercial towers in Bangladesh: BMS, lighting, security, HVAC control and parking. Discuss your building with us.",
  },
  "district-cooling": {
    title: "District Cooling Controls",
    description:
      "District cooling automation in Bangladesh: building management, SCADA, variable speed drives, HVAC controls and valves. Talk to our engineering team.",
  },
  retail: {
    title: "Retail Building Automation",
    description:
      "Building automation for shopping centres and retail sites in Bangladesh: parking guidance, lighting, BMS and security. Plan your project with Felix.",
  },
  healthcare: {
    title: "Hospital BMS & Fire Safety",
    description:
      "Hospital building management and fire safety in Bangladesh, with HVAC control, sensors and access security. Speak to our engineers about your site.",
  },
  "life-sciences": {
    title: "Pharma BMS & GMP Monitoring",
    description:
      "BMS and environmental monitoring for pharmaceutical and biotech facilities in Bangladesh, with SCADA, sensors and valves. Discuss your GMP needs.",
  },
  industry: {
    title: "Industrial Automation",
    description:
      "Industrial automation in Bangladesh: Siemens SCADA, Danfoss drives, fire detection and suppression, and process valves. Talk to us about your plant.",
  },
  "data-centers": {
    title: "Data Centre BMS & Monitoring",
    description:
      "Data centre building management and monitoring in Bangladesh, with HVAC control, sensors, fire protection and security. Discuss your site with us.",
  },
  hospitality: {
    title: "Hotel Building Automation",
    description:
      "Hotel building automation in Bangladesh: home automation, lighting control, BMS and HVAC controls for guest comfort. Talk to our engineers about yours.",
  },
  residential: {
    title: "Residential Automation",
    description:
      "Residential automation in Bangladesh: Control4 smart home systems, Lutron lighting control and security. Plan your home with our engineering team.",
  },
};

// Only claim a system where the project record names one.
export const projectCopy: Record<string, PageCopy> = {
  "mrt-line-6": {
    title: "Dhaka Metro Rail Line 6: Station BMS",
    description:
      "Station building management system (BMS) for Dhaka Metro Rail, MRT Line 6 CP 05: a Felix Controls reference project. Talk to us about transport work.",
  },
  beximco: {
    title: "Beximco Pharmaceuticals PLC",
    description:
      "Beximco Pharmaceuticals PLC, a pharmaceutical facility among Felix Controls’ reference projects in Bangladesh. Talk to us about your own facility.",
  },
  square: {
    title: "Square Pharmaceuticals PLC",
    description:
      "Square Pharmaceuticals PLC, a pharmaceutical facility among Felix Controls’ reference projects in Bangladesh. Talk to us about your own facility.",
  },
  eskayef: {
    title: "Eskayef Pharmaceuticals Limited",
    description:
      "Eskayef Pharmaceuticals Limited, a pharmaceutical facility among Felix Controls’ reference projects in Bangladesh. Talk to us about your facility.",
  },
  dbl: {
    title: "DBL Pharmaceuticals Limited",
    description:
      "DBL Pharmaceuticals Limited, a pharmaceutical facility among Felix Controls’ reference projects in Bangladesh. Talk to us about your own facility.",
  },
  beacon: {
    title: "Beacon Pharmaceuticals Limited",
    description:
      "Beacon Pharmaceuticals Limited, a pharmaceutical facility among Felix Controls’ reference projects in Bangladesh. Talk to us about your own facility.",
  },
  "essential-drugs": {
    title: "Essential Drugs Company Limited",
    description:
      "Essential Drugs Company Limited, a pharmaceutical facility among Felix Controls’ reference projects in Bangladesh. Talk to us about your facility.",
  },
  evercare: {
    title: "Evercare Hospital Chottogram",
    description:
      "Evercare Hospital Chottogram, a healthcare facility among Felix Controls’ reference projects in Bangladesh. Talk to us about your hospital project.",
  },
  "ship-hospital": {
    title: "Ship International Hospital",
    description:
      "Ship International Hospital, a healthcare facility among Felix Controls’ reference projects in Bangladesh. Talk to us about your hospital project.",
  },
  "liberation-war-museum": {
    title: "Liberation War Museum",
    description:
      "The Liberation War Museum, a cultural institution among Felix Controls’ reference projects in Bangladesh. Talk to us about your institution’s needs.",
  },
  "bays-edgewater": {
    title: "Bay’s Edgewater",
    description:
      "Bay’s Edgewater, a commercial development among Felix Controls’ reference projects in Bangladesh. Talk to our engineers about your next development.",
  },
  "eastern-bank": {
    title: "Eastern Bank Head Office",
    description:
      "Eastern Bank Head Office, a corporate headquarters among Felix Controls’ reference projects in Bangladesh. Talk to us about your office building.",
  },
  "shahjalal-bank": {
    title: "Shahjalal Islami Bank Head Office",
    description:
      "Shahjalal Islami Bank Head Office, a corporate headquarters among Felix Controls’ reference projects in Bangladesh. Talk to us about your building.",
  },
  "shanta-forum": {
    title: "Shanta Forum",
    description:
      "Shanta Forum, a commercial development among Felix Controls’ reference projects in Bangladesh. Talk to our engineers about your next development.",
  },
  "shanta-pinnacle": {
    title: "Shanta Pinnacle",
    description:
      "Shanta Pinnacle, a commercial development among Felix Controls’ reference projects in Bangladesh. Talk to our engineers about your next development.",
  },
};
