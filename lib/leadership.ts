export type LeadershipMember = {
  name: string;
  role: string;
  photo: string;
  /** "cover" fills the circle (real portrait); "contain" pads it (logo/placeholder). */
  photoFit: "cover" | "contain";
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
  photo: "/assets/ceo_logo.jpg",
  photoFit: "contain",
  intro: [
    "As the founder of Felix Controls Limited, Mohammad Jubaer Hossain leads the company with a clear vision: to deliver reliable, intelligent and energy-efficient solutions that create lasting value for clients. That vision rests on a belief that technology, innovation and engineering excellence drive sustainable progress, and that well-engineered systems can contribute to a smarter, safer and more sustainable future.",
    "Under this leadership, Felix Controls works across building management systems, industrial automation, HVAC controls, fire detection and protection, and integrated security. Strategic partnerships with globally recognised technology leaders, including Danfoss, Honeywell and Siemens, bring world-class technologies, engineering expertise and international standards to the local market. The aim is to match each project with solutions that are dependable, efficient and suited to the way a facility operates.",
    "The company's commitment goes beyond supplying products. Clients receive comprehensive support covering engineering, design, supply, installation, commissioning and after-sales service. Every project is treated as both a responsibility and an opportunity to demonstrate quality, integrity, innovation and customer satisfaction. This approach has helped build lasting trust with clients, consultants, technology partners and business associates, supported by a dedicated team.",
    "Looking ahead, Mohammad Jubaer Hossain remains focused on embracing new technologies, strengthening technical capabilities and improving the quality of service. The goal is to further establish Felix Controls as a leading engineering solutions provider in Bangladesh, while building long-term partnerships founded on trust, transparency and mutual success. Clients, partners and colleagues are central to that journey, and their continued confidence inspires the company to achieve more.",
  ],
  moreLabel: "More about the Managing Director",
  more: {
    paragraphs: [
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
