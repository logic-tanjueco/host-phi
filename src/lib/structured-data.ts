import { services, site } from "@/content/site";
import { isWebLink, linkedChannels } from "@/lib/contact";
import { siteUrl } from "@/lib/site-url";

const confirmedLinks = linkedChannels.filter(({ isDraft }) => !isDraft).map(({ href }) => href);
const phone = confirmedLinks.find((href) => href.startsWith("tel:"));

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  description: site.description,
  url: siteUrl,
  image: `${siteUrl}/opengraph-image`,
  telephone: phone?.replace("tel:", ""),
  address: {
    "@type": "PostalAddress",
    addressLocality: site.city,
    addressCountry: site.countryCode,
  },
  areaServed: { "@type": "City", name: site.city },
  sameAs: [...confirmedLinks.filter(isWebLink), site.facebook],
  makesOffer: services.items.map(({ name, description }) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name, description },
  })),
};

// Escaping "<" keeps content from closing the script tag early.
export const serializedStructuredData = JSON.stringify(structuredData).replace(/</g, "\\u003c");
