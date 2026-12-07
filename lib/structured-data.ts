import { businessDetails } from "./business-details";
import { canonicalSiteUrl, siteName, siteOrigin } from "./site-metadata";

const organizationId = `${siteOrigin}/#organization`;
const bangladesh = { "@type": "Country", name: "Bangladesh" };

export const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "LocalBusiness"],
      "@id": organizationId,
      name: siteName,
      url: `${siteOrigin}/`,
      logo: `${siteOrigin}/assets/felix-logo.png`,
      image: `${siteOrigin}/assets/felix-social-preview.jpg`,
      foundingDate: businessDetails.founded,
      email: businessDetails.email,
      telephone: businessDetails.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress: businessDetails.street,
        addressLocality: businessDetails.city,
        postalCode: businessDetails.postalCode,
        addressCountry: businessDetails.countryCode,
      },
      contactPoint: [
        businessDetails.secondaryPhone,
        ...businessDetails.otherPhones,
      ].map((telephone) => ({
        "@type": "ContactPoint",
        contactType: "customer service",
        telephone,
      })),
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: businessDetails.openDays,
        opens: businessDetails.opens,
        closes: businessDetails.closes,
      },
      sameAs: [businessDetails.facebook],
      areaServed: bangladesh,
    },
    {
      "@type": "WebSite",
      "@id": `${siteOrigin}/#website`,
      name: siteName,
      url: `${siteOrigin}/`,
      publisher: { "@id": organizationId },
    },
  ],
};

/** Pass the trail below the home page, ending with the current page. */
export function breadcrumbJsonLd(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...trail].map(
      ({ name, path }, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name,
        item: canonicalSiteUrl(path),
      }),
    ),
  };
}

export function serviceJsonLd({
  path,
  name,
  description,
  brands,
}: {
  path: string;
  name: string;
  description: string;
  brands: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType: name,
    description,
    url: canonicalSiteUrl(path),
    provider: { "@id": organizationId },
    areaServed: bangladesh,
    brand: brands.map((brand) => ({ "@type": "Brand", name: brand })),
  };
}
