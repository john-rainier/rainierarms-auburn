import {
  GUNSMITHING_PRICE_CATALOG_ID,
  GUNSMITHING_PRICE_GROUPS,
  type GunsmithPrice,
  type GunsmithPriceRow,
} from "@/lib/gunsmithing-prices";
import {
  MAPS_URL,
  SITE_NAME,
  SITE_URL,
  SOCIAL_LINKS,
  STORE_ADDRESS,
  STORE_EMAIL,
  STORE_GEO,
  STORE_HOURS,
  STORE_METRO_CITIES,
  STORE_PHONE_TEL,
} from "@/lib/site-config";
import type { FaqItem } from "@/lib/faqs";
import { absoluteUrl } from "@/lib/metadata";
import type { BlogPost } from "@/lib/posts";

export function localBusinessSchema(contact?: {
  telephone?: string;
  email?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": ["SportingGoodsStore", "LocalBusiness"],
    "@id": `${SITE_URL}/#store`,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    image: `${SITE_URL}/images/showroom/auburn-storefront-exterior.jpg`,
    telephone: contact?.telephone ?? STORE_PHONE_TEL,
    email: contact?.email ?? STORE_EMAIL,
    foundingDate: "2005",
    description:
      "Rainier Arms HQ in Auburn, WA — Washington Headquarters, Est. 2005. The Premier Enthusiast Store at 2504 Auburn Way N.",
    address: {
      "@type": "PostalAddress",
      streetAddress: STORE_ADDRESS.street,
      addressLocality: STORE_ADDRESS.city,
      addressRegion: STORE_ADDRESS.state,
      postalCode: STORE_ADDRESS.zip,
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: STORE_GEO.latitude,
      longitude: STORE_GEO.longitude,
    },
    hasMap: MAPS_URL,
    openingHours: STORE_HOURS.openingHours,
    openingHoursSpecification: STORE_HOURS.schema.map((entry) => ({
      "@type": "OpeningHoursSpecification",
      ...entry,
    })),
    areaServed: STORE_METRO_CITIES.map((name) => ({
      "@type": "City",
      name,
    })),
    parentOrganization: {
      "@type": "Organization",
      "@id": "https://www.rainierarms.com/#organization",
      name: "Rainier Arms",
      url: "https://www.rainierarms.com/",
    },
    sameAs: [
      ...SOCIAL_LINKS.map((link) => link.href),
      "https://g.page/rainier-arms-llc",
    ],
  };
}

export function faqSchema(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function blogPostingSchema(post: BlogPost) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    datePublished: post.date,
    dateModified: post.modified,
    description: post.excerpt,
    image: post.featuredImage.startsWith("http")
      ? post.featuredImage
      : `${SITE_URL}${post.featuredImage}`,
    author: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/brand/rainier-arms-seattle-logo-black.png`,
      },
    },
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}/`,
  };
}

function offerFromPrice(name: string, price: GunsmithPrice) {
  const itemOffered = {
    "@type": "Service",
    name,
  };

  if (price.kind === "range") {
    return {
      "@type": "Offer",
      itemOffered,
      priceCurrency: "USD",
      priceSpecification: {
        "@type": "PriceSpecification",
        minPrice: price.min,
        maxPrice: price.max,
        priceCurrency: "USD",
      },
    };
  }

  if (price.kind === "hourly") {
    return {
      "@type": "Offer",
      itemOffered,
      priceCurrency: "USD",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: price.amount,
        priceCurrency: "USD",
        unitText: "hour",
      },
    };
  }

  return {
    "@type": "Offer",
    itemOffered,
    price: price.kind === "free" ? 0 : price.amount,
    priceCurrency: "USD",
  };
}

function offersFromRow(row: GunsmithPriceRow) {
  return [
    offerFromPrice(row.name, row.price),
    ...(row.addons ?? []).map((addon) => offerFromPrice(addon.name, addon.price)),
  ];
}

export function gunsmithingServiceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Gunsmithing",
    serviceType: "Gunsmithing",
    url: absoluteUrl("/gunsmithing/"),
    provider: {
      "@id": `${SITE_URL}/#store`,
    },
    areaServed: "Auburn, WA",
    hasOfferCatalog: {
      "@id": GUNSMITHING_PRICE_CATALOG_ID,
    },
  };
}

export function gunsmithingPriceCatalogSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Gunsmithing",
    serviceType: "Gunsmithing",
    url: absoluteUrl("/gunsmithing/pricing/"),
    provider: {
      "@id": `${SITE_URL}/#store`,
    },
    areaServed: "Auburn, WA",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      "@id": GUNSMITHING_PRICE_CATALOG_ID,
      name: "Gunsmithing Price List",
      itemListElement: GUNSMITHING_PRICE_GROUPS.map((group) => ({
        "@type": "OfferCatalog",
        name: group.title,
        itemListElement: group.rows.flatMap(offersFromRow),
      })),
    },
  };
}

export function breadcrumbListSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function webPageSchema({
  name,
  description,
  path,
}: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name,
    description,
    url: absoluteUrl(path),
    isPartOf: {
      "@type": "WebSite",
      name: SITE_NAME,
      url: `${SITE_URL}/`,
    },
    about: {
      "@id": `${SITE_URL}/#store`,
    },
  };
}

export function itemListSchema({
  name,
  items,
}: {
  name: string;
  items: readonly string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item,
    })),
  };
}
