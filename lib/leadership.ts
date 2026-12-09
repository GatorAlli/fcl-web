export type LeadershipMember = {
  name: string;
  role: string;
  photo: string;
  /** "cover" fills the circle (real portrait); "contain" pads it (logo/placeholder). */
  photoFit: "cover" | "contain";
  zoomPhoto?: boolean;
  /** Always visible next to the photo. */
  intro: readonly string[];
  /** Revealed by "Read More". Omit for no button. */
  more?: {
    paragraphs: readonly string[];
    signOff?: readonly string[];
  };
  /** Accessible label for the expandable message. */
  moreLabel?: string;
};

export const managingDirector: LeadershipMember = {
  name: "Mohammad Jubaer Hossain",
  role: "Managing Director",
  photo: "/assets/managing-director-jubaer-hossain-restored.webp",
  photoFit: "cover",
  zoomPhoto: true,
  intro: [
    "As founder and Managing Director of Felix Controls Limited, Mohammad Jubaer Hossain leads with a clear vision: to make intelligent, energy-efficient and safe facilities the standard in Bangladesh. He believes that well-engineered automation, applied with discipline and measured against international standards, creates lasting value for clients and moves the country towards a smarter, safer and more sustainable built environment.",
    "That vision is grounded in more than 25 years of hands-on engineering. A graduate in Electrical and Electronic Engineering from BIT Khulna, and a member of the Institution of Engineers, Bangladesh, IEEE and ASHRAE, he began his career designing, programming and commissioning DDC/PLC-based building automation and HVAC control systems. That work covered sequences of operation for AHUs, FAHUs, pumps and motors, and PID control tuned to hold comfort while cutting energy use. He has since delivered more than 100 automation and control projects across commercial, industrial, institutional and residential sites, spanning building management systems, fire detection, access control, intrusion detection and home automation.",
    "His technical depth was built alongside the manufacturers whose platforms Felix Controls delivers. He worked at Siemens Bangladesh before founding the company, and has trained with Siemens, Honeywell, Danfoss, Fike, Trane, Johnson Controls and Control4, including open-protocol integration over BACnet, Modbus and OPC. It shapes how Felix works: every system is specified to suit the way a facility operates, engineered to international standards and commissioned with care, whether it serves a pharmaceutical plant, a hospital or a home.",
  ],
  moreLabel: "More about the Managing Director",
  more: {
    paragraphs: [
      "He also brings experience in regulated environments, having led environmental monitoring system implementations for pharmaceutical manufacturing and validation work in line with FDA 21 CFR Part 11, where accurate control, data integrity and audit-ready documentation matter as much as the hardware itself.",
      "Looking ahead, he is focused on embracing new technologies such as IoT and smart infrastructure, deepening the team's technical capability, and extending Felix's reach across Southeast Asia through Felix Controls Pte. Limited, while building long-term partnerships founded on trust, transparency and mutual success.",
      "In closing, Mohammad Jubaer Hossain extends sincere thanks to the clients, partners, consultants, suppliers and dedicated team members whose support has shaped the company's journey in Bangladesh. Their trust encourages Felix Controls to pursue excellence in everything it does, and to help build a smarter, safer and more sustainable tomorrow.",
    ],
  },
};

export const director: LeadershipMember = {
  name: "Mostafa Kamal Ahmed",
  role: "Director",
  photo: "/assets/director-mostafa-kamal-ahmed.webp",
  photoFit: "cover",
  moreLabel: "Message from the Director",
  // Roughly the first 200 words of the director's message.
  intro: [
    "At Felix Controls Limited, we believe that technology, innovation and engineering excellence are the driving forces behind sustainable progress. Our journey has been guided by a clear vision: to deliver reliable, intelligent and energy-efficient solutions that create lasting value for our clients and contribute to a smarter, safer and more sustainable future.",
    "Over the years, we have established ourselves as a trusted name in building management systems (BMS), industrial automation, HVAC controls, fire detection and protection, and integrated security solutions in Bangladesh. Through our strategic partnerships with globally recognized technology leaders, including Danfoss, Honeywell and Siemens, we bring world-class technologies, engineering expertise and international standards to the local market.",
    "Our success is built on the trust of our valued clients, the dedication of our employees and the strong relationships we have developed with our technology partners and business associates. We take pride not only in delivering products and systems but also in providing comprehensive solutions encompassing engineering, design, supply, installation, commissioning and after-sales support.",
    "As the industry continues to evolve, we remain committed to embracing new technologies, strengthening our technical capabilities and continuously improving the quality of our services. We recognize that every project represents a responsibility and an opportunity to demonstrate our commitment to quality, integrity, innovation and customer satisfaction.",
  ],
  more: {
    paragraphs: [
      "Looking ahead, our goal is to further strengthen our position as a leading engineering solutions provider in Bangladesh while building long-term partnerships based on trust, transparency and mutual success.",
      "I sincerely thank our clients, partners, consultants, suppliers and, above all, our dedicated team for their continued confidence and support. Your trust inspires us to achieve more and motivates us to pursue excellence in everything we do.",
      "Together, we look forward to building a smarter, safer and more sustainable tomorrow.",
    ],
    signOff: ["Director", "Felix Controls Limited"],
  },
};
