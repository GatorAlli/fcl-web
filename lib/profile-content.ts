/** Body copy from the supplied Company Profile. Page numbers include the cover.
 * Solution pages (brochure pages 8 to 18) are rewritten from the brochure for search:
 * same facts, plain English, inline links. Unsupported brochure claims (unsourced
 * statistics, "world leader" wording) are left out. Everything else in this file is
 * verbatim; only paragraph wrapping and typographic quotation marks are normalized.
 *
 * Solution copy may contain inline links written as `[label](href)`. Internal links
 * start with `/`; external links go to manufacturers, standards bodies and official
 * project sites only. `ProfileProse` renders them; `stripLinks` gives plain text.
 */
export type ProfileSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type ProfileSolution = {
  page: number;
  title: string;
  brands: string[];
  paragraphs: string[];
  bullets?: string[];
  sections?: ProfileSection[];
};

export const inlineLinkPattern = /\[([^\]]+)\]\(([^)\s]+)\)/g;

/** Replaces `[label](href)` with `label`, for search text and metadata. */
export const stripLinks = (text: string) =>
  text.replace(inlineLinkPattern, "$1");

/** All visible text of a solution, links stripped, for site search. */
export const solutionPlainText = (copy: ProfileSolution) =>
  [
    ...copy.paragraphs,
    ...(copy.bullets ?? []),
    ...(copy.sections ?? []).flatMap((section) => [
      section.heading,
      ...(section.paragraphs ?? []),
      ...(section.bullets ?? []),
    ]),
  ]
    .map(stripLinks)
    .join("\n\n");

const nfpa = (code: number) =>
  `https://www.nfpa.org/codes-and-standards/nfpa-${code}-standard-development/${code}`;
const bacnet = "https://www.ashrae.org/technical-resources/bookstore/bacnet";
const modbus = "https://modbus.org/";
const ashrae901 =
  "https://www.ashrae.org/technical-resources/bookstore/standard-90-1";

export const profileSolutions: Record<string, ProfileSolution> = {
  "building-management": {
    page: 8,
    title: "Integrated Building Management System",
    brands: ["honeywell", "trend"],
    paragraphs: [
      "An integrated building management system (IBMS, or BMS) is the computer-based layer that monitors and controls a building’s technical services, such as HVAC, lighting and utilities, and records how much energy each of them uses. It gives facility managers the information and the controls they need to understand their building’s energy use and improve its performance.",
      "Felix Controls designs, programs, commissions and maintains BMS in Bangladesh using the [Trend](/partners/honeywell-trend) and [WEBs-N4](/partners/honeywell-webs-n4) building energy management systems from [Honeywell](https://buildings.honeywell.com/gb/en/products/by-brand/honeywell-bms/webs-n4). Since December 2010 our engineers have completed more than 400 projects for over 100 customers, according to our [2025 company profile](/resources), including the [station BMS for Dhaka Metro Rail MRT Line 6, package CP 05](/projects/mrt-line-6) for [Dhaka Mass Transit Company Limited](https://dmtcl.gov.bd/).",
    ],
    sections: [
      {
        heading: "What a Felix BMS monitors and controls",
        paragraphs: [
          "Trend and WEBs-N4 reduce energy waste and running costs while keeping occupants comfortable. Both integrate with the other systems in a building, including [fire detection](/solutions/fire-detection), [security and access control](/solutions/security) and [lighting control](/solutions/lighting-control), so operators work from one interface instead of several.",
        ],
        bullets: [
          "Chillers, air handling units, fan coil units and ventilation, controlled through [HVAC valves and actuators](/solutions/hvac-controls) and [variable frequency drives](/solutions/variable-frequency-drives)",
          "Energy and utility metering, with trend logs and dashboards for each plant item",
          "Schedules, setpoints and alarms from field controllers, room thermostats and [sensors](/solutions/sensors)",
          "Fire, security, access and lighting systems brought onto a shared operator workstation",
        ],
      },
      {
        heading: "Open protocols that keep your building future-ready",
        paragraphs: [
          "WEBs-N4 is built on the [Niagara Framework](https://www.tridium.com/), and both platforms communicate over open protocols such as [BACnet](" +
            bacnet +
            ") (ASHRAE Standard 135) and [Modbus](" +
            modbus +
            "). That lets us connect plant from different manufacturers and extend the system as the building changes, without locking the owner into a single supplier. Both platforms are designed with building cybersecurity in mind.",
        ],
      },
      {
        heading: "Where we install building management systems",
        paragraphs: [
          "Typical BMS projects include [commercial offices](/sectors/commercial), [hospitals](/sectors/healthcare), [pharmaceutical plants](/sectors/life-sciences), [data centres](/sectors/data-centers), [hotels](/sectors/hospitality) and transport infrastructure. We cover the whole lifecycle from our Dhaka office: design, supply, installation, commissioning, and [operation and maintenance](/services). [Tell us about your building](/contact) to discuss your project.",
        ],
      },
    ],
  },
  scada: {
    page: 9,
    title: "Supervisory Control & Data Acquisition System",
    brands: ["siemens"],
    paragraphs: [
      "A supervisory control and data acquisition (SCADA) system collects data from PLCs, meters and instruments across a plant, shows operators what is happening in real time, and lets them control the process from a central point. As plants digitalize, the volume of data keeps growing: SCADA has to archive it for the long term while keeping production monitored, reliable and efficient.",
      "Felix Controls delivers [SIMATIC SCADA](https://www.siemens.com/global/en/products/automation/industry-software/automation-software/scada.html) from [Siemens](/partners/siemens) for industrial plants and infrastructure in Bangladesh. It is an open, scalable platform that carries data from the production floor up to MES and ERP systems and on to the cloud, ready for the challenges of today and tomorrow.",
    ],
    sections: [
      {
        heading: "What SIMATIC SCADA does",
        bullets: [
          "Acquires data from controllers, drives and instruments across the plant",
          "Visualizes the process, raises alarms and gives operators control from one or many workstations",
          "Archives production, quality and energy data for reporting and long-term analysis",
          "Integrates vertically with MES and ERP systems, following the [ISA-95](https://www.isa.org/standards-and-publications/isa-standards/isa-95-standard) model, and with cloud platforms",
        ],
      },
      {
        heading: "Open and secure connectivity",
        paragraphs: [
          "SIMATIC SCADA supports open interfaces such as [OPC UA](https://opcfoundation.org/about/opc-technologies/opc-ua/), so it can read data from equipment made by other manufacturers as well as from Siemens controllers. Plants that connect their control network to the corporate network should also be designed against the [ISA/IEC 62443](https://www.isa.org/standards-and-publications/isa-standards/isa-iec-62443-series-of-standards) industrial cybersecurity standards.",
        ],
      },
      {
        heading: "Where SCADA fits",
        paragraphs: [
          "SCADA suits [manufacturing and process plants](/sectors/industry), [pharmaceutical facilities](/sectors/life-sciences), utilities and other sites where many processes need to be watched from one place. It often runs alongside a [building management system](/solutions/building-management) and [variable frequency drives](/solutions/variable-frequency-drives) on the same site. [Discuss your plant with our engineers](/contact).",
        ],
      },
    ],
  },
  "home-automation": {
    page: 10,
    title: "Home Automation System",
    brands: ["control4"],
    paragraphs: [
      "When you choose a smart home system, look for the right functions, broad compatibility with the equipment you already own, and dependable local technical support. Above all, choose a system that suits how your household actually lives.",
      "Felix Controls designs and installs [Control4](https://www.control4.com/) home automation in Dhaka and across Bangladesh. Control4 makes the electronics you already use every day work together seamlessly: lighting, music, video, climate and security, controlled from a smartphone, tablet, touchscreen or keypad. The result is a home that is more comfortable, more convenient and easier to keep secure.",
    ],
    sections: [
      {
        heading: "What you can control with Control4",
        bullets: [
          "Entertainment: music and video in every room, run from one remote or app",
          "Smart lighting: scenes and schedules for each room; for larger lighting projects, see [Lutron lighting control](/solutions/lighting-control)",
          "Comfort and convenience: climate, shades and daily routines that run automatically",
          "Safety and security: cameras, door locks and alarms you can check from anywhere",
        ],
      },
      {
        heading: "Planned around your home",
        paragraphs: [
          "We plan each system around the home and the people who live in it, from single apartments to villas, and our dedicated service team supports it after handover. For [residential buildings](/sectors/residential), Control4 can sit alongside building-wide [access control and security](/solutions/security). [Plan your smart home with us](/contact).",
        ],
      },
    ],
  },
  "lighting-control": {
    page: 11,
    title: "Residential & Commercial Lighting Control System",
    brands: ["lutron"],
    paragraphs: [
      "Lighting is one of the simplest places to save energy, yet it is often overlooked. Dimming, occupancy sensing and daylight control use less electricity than lights left at full output, and they make a space more comfortable at the same time.",
      "Felix Controls supplies and commissions [Lutron](https://www.lutron.com/) lighting control systems in Bangladesh for homes and commercial buildings. Lutron’s light, shade and temperature controls adapt to changing needs, with solutions for every type of space, budget and performance requirement.",
    ],
    sections: [
      {
        heading: "Residential and commercial lighting control",
        paragraphs: [
          "In homes, Lutron systems such as RadioRA and HomeWorks combine wall keypads, motorized shades and app control. In offices, hotels and other [commercial buildings](/sectors/commercial), commercial systems such as Quantum and Vive manage whole floors with occupancy and daylight sensing, and can connect to the [building management system](/solutions/building-management) so lighting follows the building’s schedules.",
        ],
      },
      {
        heading: "What lighting control delivers",
        bullets: [
          "Lower energy costs, by dimming and switching off lights that are not needed",
          "More comfort, with light levels and shades that suit the time of day and the task",
          "Flexible control from keypads, sensors, schedules and mobile apps",
        ],
        paragraphs: [
          "Energy standards such as [ASHRAE Standard 90.1](" +
            ashrae901 +
            ") call for automatic shutoff and daylight-responsive lighting in many commercial spaces, and a Lutron system provides both. For whole-home control of music, video and climate, see [home automation](/solutions/home-automation). [Contact us to plan your system](/contact).",
        ],
      },
    ],
  },
  "fire-detection": {
    page: 12,
    title: "Fire Detection & Protection",
    brands: ["fike"],
    paragraphs: [
      "When fire threatens a building or mission-critical equipment, every second counts. Fike fire protection systems are designed to detect a fire in its earliest stages and suppress it within seconds, without the collateral damage that water can cause to electronics, records and stored goods.",
      "Felix Controls designs, supplies and installs [Fike](/partners/fike) fire detection and suppression systems in Bangladesh. [Fike’s products](https://www.fike.com/) protect data centres, telecommunications facilities, chemical processing plants, manufacturing sites and power stations around the world, and Felix has been engineering building systems in Bangladesh since 2010.",
    ],
    sections: [
      {
        heading: "Fike fire detection and suppression systems",
        bullets: [
          "Intelligent (addressable) and conventional fire detection and alarm control panels",
          "Automatic suppression systems for server rooms, control rooms, archives and other high-value spaces",
          "Linear heat detection for cable trays, conveyors and other hard-to-reach areas",
          "Early warning smoke detection for spaces where the first signs of fire matter most",
          "Emergency power-off (EPO) systems that isolate equipment when fire is detected",
        ],
      },
      {
        heading: "How we design a fire protection system",
        paragraphs: [
          "Our design process starts with understanding the building and how each area is used, because occupancy decides the detection, alarm and suppression each space needs. We implement the codes and standards that apply to the project, commonly [NFPA 72](" +
            nfpa(72) +
            ") for fire alarm and signaling, [NFPA 2001](" +
            nfpa(2001) +
            ") for clean agent suppression and [NFPA 75](" +
            nfpa(75) +
            ") for IT equipment rooms, alongside the Bangladesh National Building Code and the requirements of the [Bangladesh Fire Service and Civil Defence](https://fireservice.gov.bd/). You can be as involved in the design as you want to be.",
        ],
      },
      {
        heading: "Why automatic fire protection matters",
        paragraphs: [
          "Once a fire starts, it will eventually go out. What happens to the building between ignition and extinguishment decides the loss, and a well-designed automatic system can save your stock, your building and your business. It matters most in [data centres](/sectors/data-centers), [hospitals](/sectors/healthcare) and [pharmaceutical plants](/sectors/life-sciences). Fire alarm panels can report to the [building management system](/solutions/building-management) and release doors through [access control](/solutions/security). [Speak to our fire safety engineers](/contact).",
        ],
      },
    ],
  },
  security: {
    page: 13,
    title: "Integrated Security Management System",
    brands: ["rbh"],
    paragraphs: [
      "Protecting people, buildings and intellectual property takes more than a lock on the door. An integrated security system connects readers, alarms and cameras into one ecosystem, so operators can see events and respond from one place, and deal with both existing and emerging security challenges.",
      "Felix Controls designs and installs access control and integrated security management systems in Bangladesh on [RBH Access](https://rbh-access.com/) technology. The platform combines access control, alarm monitoring and video surveillance, and is built for multi-site and multi-tenant applications.",
    ],
    sections: [
      {
        heading: "What an integrated security system includes",
        bullets: [
          "Access control for doors, lifts and restricted areas, managed by card or PIN",
          "Alarm monitoring and intrusion detection",
          "Video surveillance linked to access and alarm events",
          "Turnstiles, telephone entry and IP intercoms for lobbies and gates",
        ],
      },
      {
        heading: "Built for multi-site and multi-tenant buildings",
        paragraphs: [
          "One system can manage several buildings, or many tenants in a single tower, from a common platform. We tailor each design to the site and its users, now and as they grow, for [commercial offices and banks](/sectors/commercial), [hospitals](/sectors/healthcare) and [data centres](/sectors/data-centers).",
          "Security works best alongside the rest of the building: doors can release on a [fire alarm](/solutions/fire-detection), events can appear on the [building management system](/solutions/building-management), and car park entry can link to [parking guidance](/solutions/parking). [Contact our team](/contact) to plan your system.",
        ],
      },
    ],
  },
  "variable-frequency-drives": {
    page: 14,
    title: "Variable Frequency Drives",
    brands: ["danfoss"],
    paragraphs: [
      "A variable frequency drive (VFD) controls the speed of an AC electric motor to match the actual demand, instead of running it at full speed and throttling the output. For fans and pumps, the power drawn falls roughly with the cube of the speed, so even a modest speed reduction can cut energy use substantially.",
      "Felix Controls supplies [Danfoss](/partners/danfoss) [VLT® and VACON® drives](https://www.danfoss.com/en/about-danfoss/our-businesses/drives/) in Bangladesh, with application support from selection to commissioning. Danfoss has made AC drives since 1968, and its drives are independent of motor manufacturers and adapt to any motor technology.",
    ],
    sections: [
      {
        heading: "Where variable frequency drives are used",
        bullets: [
          "HVAC: air handling unit and cooling tower fans, chilled-water and condenser pumps",
          "Water and wastewater pumping",
          "Industrial processes such as conveyors, compressors and mixers",
          "Food and beverage, marine and heavy industry applications",
        ],
      },
      {
        heading: "Choosing and installing a drive",
        paragraphs: [
          "The right drive depends on the motor, the load and the power supply. We help size the drive and its options, and plan for supply-side harmonics, for which [IEEE 519](https://standards.ieee.org/ieee/519/10677/) sets limits at the point of connection. Drives can report speed, energy use and faults to a [building management system](/solutions/building-management) or a [SCADA system](/solutions/scada).",
          "Drives are common in [industrial plants](/sectors/industry) and [commercial buildings](/sectors/commercial), usually alongside [HVAC control products](/solutions/hvac-controls). [Ask our engineers to help you choose a drive](/contact).",
        ],
      },
    ],
  },
  "hvac-controls": {
    page: 15,
    title: "HVAC Control Products",
    brands: ["belimo"],
    paragraphs: [
      "The comfort and energy use of an HVAC system depend on the valves, actuators and sensors that control water and air flow at each coil and damper. Correctly selected, these field products keep temperatures stable and stop chillers, pumps and fans from working harder than they need to.",
      "Felix Controls supplies [Belimo](/partners/belimo) HVAC control products in Bangladesh. A standard product range and our local presence let us offer contractors and building owners customized solutions for demanding applications in modern buildings.",
    ],
    sections: [
      {
        heading: "Our HVAC control product range",
        bullets: [
          "Field-configurable stand-alone controllers",
          "Pressure-independent control and balancing valves (PICV)",
          "2-way and 3-way control valves and actuators",
          "Damper actuators for air handling units and ductwork",
          "Manual balancing valves",
          "Sensors and transmitters",
          "Thermostat controllers",
          "Energy meters for chilled and hot water",
          "Manual valves",
        ],
      },
      {
        heading: "Why pressure-independent valves matter",
        paragraphs: [
          "In a chilled-water system, pressure changes as other valves open and close. A pressure-independent control valve holds the set flow regardless of those changes, which keeps coils balanced and helps the plant run at its design temperature difference. Energy standards such as [ASHRAE Standard 90.1](" +
            ashrae901 +
            ") call for variable-flow hydronic systems in many buildings, which makes stable valve control even more important.",
          "Belimo products connect to the [building management system](/solutions/building-management) and work alongside [variable frequency drives](/solutions/variable-frequency-drives), [sensors](/solutions/sensors) and [manual valves](/solutions/manual-valves). [Send us your requirement for a proposal](/contact).",
        ],
      },
    ],
  },
  sensors: {
    page: 16,
    title: "Sensor Technology & Field Devices",
    brands: ["ss"],
    paragraphs: [
      "Every control decision in a building starts with a measurement. Temperature, humidity, pressure and air quality sensors tell the building management system what is happening in each room and duct, so accurate and stable field devices are the foundation of comfort, energy savings and compliance.",
      "Felix Controls supplies [S+S Regeltechnik](https://www.spluss.com/) sensors and field devices in Bangladesh. As customers expect easier use, easier networking and more sustainable sensor technology, the German manufacturer has accelerated its innovations without compromising on proven functionality.",
    ],
    sections: [
      {
        heading: "Sensor and field device range",
        bullets: [
          "Temperature sensors (THERMASGARD®) for rooms, ducts, pipes and outdoor air",
          "Humidity sensors (HYGRASGARD®)",
          "Air quality and CO₂ sensors (AERASGARD®) for demand-controlled ventilation",
          "Differential pressure sensors and switches (PREMASGARD®) for filters, fans and room pressure",
          "Room control units and networked devices that connect over [Modbus](" +
            modbus +
            ") or [BACnet](" +
            bacnet +
            ")",
        ],
      },
      {
        heading: "Sensors for cleanrooms and critical spaces",
        paragraphs: [
          "In [pharmaceutical](/sectors/life-sciences) and [healthcare](/sectors/healthcare) facilities, room pressure, temperature and humidity often have to be recorded to show that cleanrooms stay within their classification under [ISO 14644-1](https://www.iso.org/standard/14644-1). Choosing sensors with the right accuracy and calibration is part of meeting those requirements.",
          "Sensors feed the [building management system](/solutions/building-management) and drive [HVAC control valves and actuators](/solutions/hvac-controls). [Ask us about your measurement points](/contact).",
        ],
      },
    ],
  },
  "manual-valves": {
    page: 17,
    title: "Manual Valves & Accessories",
    brands: ["tecofi"],
    paragraphs: [
      "Isolation, balancing and protection valves keep water systems safe to operate and easy to maintain. They let a plant room isolate a chiller or pump for service, set the flow between circuits, and stop debris before it reaches coils and heat exchangers.",
      "Felix Controls supplies [Tecofi](https://www.tecofi.fr/) manual valves and accessories in Bangladesh. The French manufacturer builds its valves to current European and international standards, and its dedicated sales teams work closely with partners to respond quickly to project needs.",
    ],
    sections: [
      {
        heading: "Valves and accessories we supply",
        bullets: [
          "Butterfly valves for isolating large chilled-water and condenser lines",
          "Ball valves and other isolation valves for smaller pipework",
          "Manual balancing valves to set the flow in each circuit",
          "Strainers that protect pumps, coils and control valves",
          "Related accessories for installation and maintenance",
        ],
      },
      {
        heading: "Applications",
        paragraphs: [
          "Tecofi valves serve fluid transfer, [pharmaceutical](/sectors/life-sciences), chemical and air-conditioning systems. In HVAC plant rooms they work alongside [control valves and actuators](/solutions/hvac-controls) and [variable frequency drives](/solutions/variable-frequency-drives) on pumps. [Send us your valve schedule](/contact).",
        ],
      },
    ],
  },
  parking: {
    page: 18,
    title: "Parking Guidance & Management System",
    brands: ["parkhelp"],
    paragraphs: [
      "In commercial and mixed-use properties, the car park is often a visitor’s first impression of the building. Drivers who cannot find a space waste time and add to congestion, and tenants, shoppers and patients notice.",
      "Felix Controls designs and installs [ParkHelp](https://www.parkhelp.com/) parking guidance and management systems in Bangladesh. The systems are customizable, expandable and adaptable to every type of property, and they help owners run parking more efficiently, improve the visitor experience and protect the image and value of the property.",
    ],
    sections: [
      {
        heading: "How parking guidance works",
        bullets: [
          "Sensors monitor whether each space is free or occupied",
          "Guidance displays at entrances and junctions show drivers where spaces are available",
          "Central management software records occupancy and reports on how the car park is used",
          "The system expands from a single level to a whole multi-storey car park",
        ],
      },
      {
        heading: "Where parking guidance fits",
        paragraphs: [
          "Parking guidance suits [shopping centres](/sectors/retail), [office buildings](/sectors/commercial), [hospitals](/sectors/healthcare) and [hotels](/sectors/hospitality). Car park entry can link to [access control](/solutions/security), and ventilation fans to the [building management system](/solutions/building-management). [Talk to us about your car park project](/contact).",
        ],
      },
    ],
  },
};

export const profileServiceStages = [
  {
    title: "Design & implement a high-performance solution",
    text: "We put all the necessary expertise, time, and resources behind your specific project making sure you come away with the best, most efficient design. From there we see things through all the way to the full performing system exactly as you expect it.",
  },
  {
    title: "Provide Service",
    text: "We’ll help with the design and supply of the latest control technology for all your projects and installations. We’ll tackle your HVAC, fire safety, Security and building performance head on, and deliver the financial and environmental results you need to get ahead... and stay ahead!",
  },
  {
    title: "Operate and maintain your new system",
    text: "We stay with you through the entire life-cycle of your system to make sure performance stays on target no matter what. Our diagnostics and predictive maintenance allow us to identify problems before they can compromise your building and comfort.",
  },
];

export const profileResources = [
  "Trained & Experienced Technical Team",
  "24/7 Service Support Arrangement",
  "Dedicated Service Support Team",
  "Dedicated Transportation Facility",
  "Adequate Tools and Equipment",
  "Available Spare Parts",
];

export const profileSectorFocus = [
  "Reliability",
  "Energy and cost efficiency",
  "Environmental responsibility",
  "Technological expertise",
  "Meeting or exceeding environmental standards",
  "Fulfilling the individual business need of a client no matter how simple or complex",
];

export const profileSectorIntro =
  "We understand the needs of the different market segments and partner with you to develop and deliver the right system and services for your success.";

export const profileAbout = [
  "A group of highly qualified engineers with a decade of industry experience in Building Management Systems, Fire Detection and Protection Systems, and Security Systems in Bangladesh conceived the idea of an engineering firm that would render its expertise to the building services business",
  "Felix Controls Limited was founded in the month of December 2010 duly incorporated under the Company Act (Act XVIII) of 1994 by the Government of the People's Republic of Bangladesh vide Certificates of Incorporation No # C88761/10 issued by the Registrar of Joint Stock Companies & Firms, Bangladesh.",
  "Felix offers a collective systems knowledgebase with the application's expertise to create truly comprehensive solutions. With our broad product and service offerings, we can help customers achieve their business objectives. Our integrated solutions help reduce energy use & costs while meeting the high levels of comfort & performance critical to our customer's business operations.",
  "We are now a visual communication company specializing in Building Management Systems. We have established ourselves as one of the leading System integrators in Bangladesh.",
  "We are one of the market leaders in executing BMS Systems for reputable organizations in the public & private sectors in Bangladesh.",
  "We provide clients with a complete service package, from inception & planning to design, commissioning, & management for a diverse range of projects. By keeping a professional & pragmatic approach, we have successfully executed a multitude of projects of unquestionable quality, thus offering services in various roles and accumulating comprehensive industry knowledge about building business as a whole.",
  "Felix is about commitment to excellence, building relationships, expanding horizon, evaluating standards, redefining quality, & being devoted to providing the highest level of customer service. It is our customer care professionals and product application engineers that continue to make Felix the top choice for engineers, architects, & contractors in the building construction process in Bangladesh.",
];

export const profilePurpose = [
  [
    "Our mission",
    "Our mission is to provide quality & innovative solution to our valued customers, maintain stringently ethical standard in business operation also ensuring benefit to the shareholders and the society at large.",
  ],
  [
    "Our vision",
    "Our vision is to establish Felix Controls Limited as Solution Integrator in Bangladesh leading to accretion of wealth through excellent performance, products, services and efficient use of resources.",
  ],
  [
    "Our objective",
    "Our objective are to conduct transparent business operation based on market mechanism within the legal & social frame work with aim to attain the mission reflected by our vision.",
  ],
];

export const profileReasons = [
  {
    title: "We’ll provide the answers you need and put them into effect.",
    text: "Our team has experience working for major corporations as well as for small businesses. We understand the pressures weighing on business owners and senior decision-makers, whether it’s the daily decisions faced by a small family firm or a key change to a portfolio of products worth millions of dollars. We know what works and what doesn’t. We put our proposals into action for you. Our solutions are fully integrated so building owners can save time and money by installing any combination of HVAC, lighting, and security systems as fit their needs and",
  },
  {
    title: "Our experts are multi-skilled, and we can take a holistic view.",
    text: "Our skill set extends across many overlapping areas of business expertise: HVAC Control, Building Automation, SCADA, Fire Detection and suppression, Integrated Security, Home Automation and Lighting Control, and Parking Management. This means you can make smarter decisions faster, without endless meetings with large groups of people. However, on the rare occasions you may need additional help, we can access specialists from our Strategic partners.",
  },
  {
    title: "We’re committed experts not ‘consultants’.",
    text: "We don’t suddenly appear, make a few general observations, and then vanish, leaving you with a large bill. We’re willing to work hand-in-hand with your business at a deeper, design level. You can trust us. We’re open, honest, knowledgeable, committed, and genuinely care about making your company a success. We’ll stay for as long as you need us.",
  },
  {
    title: "We can make success sustainable.",
    text: "If something goes wrong on a project, as things sometimes do, Our commitment is to make every reasonable effort to correct the situation to ensure that we have satisfied customers when the project is complete. Be it providing technical support remotely or dispatching personnel to a job site. Every member of our staff, at some point, should be involved in our customer support system. Whether it is the project manager checking and rechecking the installation process, the logistics department that ensures goods reach retail points on time, or the front-desk executive answering phone calls & emails, several persons are involved in their own capacity to lend customer support.",
  },
];

export const profilePartnerCopy: Record<string, string> = {
  honeywell:
    "Honeywell a Fortune 100 company creates solutions to improve the quality of life of people around the globe: generating clean, healthy energy - and using it more efficiently. Increasing our safety and security. With more than 127,000 employees worldwide, including more than 22,000 engineers and scientists, we have an unrelenting commitment to quality and delivering results in everything we make and do.",
  siemens:
    "Siemens AG, 175-year-long history is the largest multinational engineering company in Europe. Its main international branches are in Berlin, Munich and Erlangen, Germany. The company has 15 business segments, with three main ones: industrial, energy and healthcare. Siemens has businesses in 190 countries, employing an estimated 402,000 people. Siemens' revenue in 2009 was €76,651 billion.",
  trane:
    "Trane Inc. is a subsidiary of Ingersoll Rand and is the successor company to the American Standard Companies. It is a global provider of heating, ventilating and air conditioning (HVAC) systems and building management systems and controls. A global, diversified manufacturing and services organization, Trane employs more than 29,000 people at 104 manufacturing locations in 28 countries and has annual sales of more than $8 billion.",
  control4:
    "Control4 develops smart home automation systems to control lighting, entertainment, security, energy, and other connected devices. Founded in 2003 by Eric Smith, Wil West and Mark Morgan, Control4 debuted at the CEDIA 2004 home technology trade show and released its first products later that year.",
  lutron:
    "The Lutron story began in the late 1950s in Joel Spira’s makeshift lab in New York City. That all changed in 1959 when Spira emerged from his lab with a solid-state dimmer that could replace the light switch in a standard residential wall box. By 1961, when Joel and Ruth Spira incorporated Lutron Electronics, they knew that lighting control could contribute to society in multiple ways. Dimmers were both elegant & useful, & they allowed people to control their lights as never before.",
  fike: "Founded in 1945 and headquartered in Blue Springs, Missouri, USA, Fike has grown to become a globally recognized supplier doing business with Fortune 500 companies. We design and build precision-engineered solutions and provide a personalized customer service experience for businesses around the world that want peace of mind from experiencing the consequences of serious financial loss or a devastating disaster.",
  danfoss:
    "The Danfoss Group is a global producer of products & services used in areas such as cooling food, air conditioning, heating buildings, controlling electric motors and powering mobile machinery. Danfoss was founded in 1933 by Mads Clausen, and is today almost entirely owned by The Bitten and Mads Clausen Foundation",
  rbh: "Since 1995 RBH Access Technologies has been known for quality and innovative design. Product design and manufacturing takes place at their Brampton, Ontario facility in Canada. Sales, distribution, and support centers around the world provide services tailored to local customers' RBH needs as they market their products through an international network of security dealers and systems integrators.",
  belimo:
    "Belimo is a listed technology company with a staff of close to 1400 worldwide. They have developed, manufactured and distributed electric actuators for air dampers and valve technology for heating, ventilation and air conditioning systems since 1975. With their comprehensive range of products, we have become world leaders in this specific mark.",
  ss: "S+S Regeltechnik is a European leader in advanced sensor technology for instrumentation and control in facility automation and mechanical engineering. With headquarters in Nuremberg, Germany, we develop and manufacture a comprehensive portfolio high-performance precision transducers. Controllers and switches for heating, air conditioning and ventilation, refrigeration and cleanroom engineering, flow and limit value control as well as light and motion detection.",
  tecofi:
    "Founded in 1985 in the Rhône-Alpes region, we design, manufacture and distribute taps in France and around the world. As a member of French Fab, we are a key player in the water and industry sectors. Established around the world with 5 subsidiaries and an extensive network of partners, we are present in more than 80 countries.",
  parkhelp:
    "ParkHelp looks back on two decades of pioneering excellence in the realm of parking guidance technology. With a global presence spanning offices in the United States, Spain, Brazil, and New Zealand, ParkHelp stands at the forefront of innovation, serving over 500,000 parking spaces worldwide.",
};

export const profilePartnerIntro =
  "Felix is happy to announce it has the unique distinction of being associated with Multinational Organizations that are global leaders in their business areas. These organizations have entrusted Felix with the responsibility of handling their products, systems, services and solutions to the Bangladesh market; needless to say, this was only after the organizations had examined & were satisfied with the levels of technical expertise and managerial competence required to meet their exacting international quality standards.";
