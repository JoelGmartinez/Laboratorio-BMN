import { SERVICES } from "../scripts/servicios";

export const SITE_URL = "https://bmn.com.co";
export const SITE_NAME = "Laboratorio Clínico Betty Mercado Niebles";
export const SITE_LOCALE = "es_CO";
export const SITE_LANGUAGE = "es-CO";

export const BUSINESS = {
  id: `${SITE_URL}/#organization`,
  name: SITE_NAME,
  shortName: "BMN Laboratorio Clínico",
  alternateName: [
    "BMN Laboratorio Clínico",
    "BMN",
    "Laboratorio Clínico Betty Mercado Niebles",
  ],
  description:
    "Laboratorio clínico en el Centro Histórico de Santa Marta con más de 35 años de experiencia en exámenes de laboratorio, chequeos médicos y pruebas especiales.",
  foundingDate: "1988-11-28",
  telephone: "+576054216795",
  telephoneDisplay: "+57 605 421 6795",
  whatsapp: "+573008897527",
  whatsappDisplay: "+57 300 889 7527",
  email: "bettymerlab2011@hotmail.com",
  streetAddress: "Calle 21 # 3-73",
  addressLocality: "Santa Marta",
  addressRegion: "Magdalena",
  postalCode: "470004",
  addressCountry: "CO",
  latitude: 11.241284,
  longitude: -74.212353,
  googleMapsUrl: "https://maps.app.goo.gl/tpjYBw6adgBWpaGW7",
  facebookUrl: "https://www.facebook.com/bmnlaboratorioclinico",
  instagramUrl: "https://www.instagram.com/bmnlaboratorio/",
  ratingValue: 4.9,
  reviewCount: 28,
  openingHours: [
    {
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "07:00",
      closes: "12:00",
    },
    {
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "14:30",
      closes: "17:00",
    },
    {
      days: ["Saturday"],
      opens: "08:00",
      closes: "12:00",
    },
  ],
} as const;

export const SHEQ = {
  id: `${SITE_URL}/sheq/#organization`,
  name: "Sheq - Salud Ocupacional Integral",
  url: `${SITE_URL}/sheq/`,
  description:
    "Asesoría y acompañamiento en Salud Ocupacional Integral para empresas en Santa Marta: SG-SST, PESV, ISO 45001, ISO 9001 e ISO 14001.",
  telephone: "+573005511329",
  secondaryTelephone: "+573014176815",
  email: "rafaelquinterom1@hotmail.com",
  secondaryEmail: "giovannihincapie@hotmail.com",
  instagramUrl: "https://www.instagram.com/sheq_saludocupacionalintegral/",
  services: [
    {
      code: "SG-SST",
      description:
        "Asesorías en el diseño, ejecución y administración del Sistema de Gestión de Seguridad y Salud en el Trabajo.",
    },
    {
      code: "PESV",
      description:
        "Asesorías en el diseño, ejecución y control del PESV (Plan Estratégico de Seguridad Vial).",
    },
    {
      code: "ISO 45001:2018",
      description: "Asesorías en el diseño y ejecución de la norma ISO 45001:2018.",
    },
    {
      code: "ISO 9001:2015",
      description: "Asesorías en el diseño y ejecución de la norma ISO 9001:2015.",
    },
    {
      code: "ISO 14001:2015",
      description: "Asesorías en el diseño y ejecución de la norma ISO 14001:2015.",
    },
  ],
} as const;

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function absoluteUrl(path = "/"): string {
  if (/^https?:\/\//i.test(path)) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return new URL(normalized, SITE_URL).href;
}

export function organizationSchema(logoUrl: string, imageUrl?: string) {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "DiagnosticLab"],
    "@id": BUSINESS.id,
    name: BUSINESS.name,
    alternateName: BUSINESS.alternateName,
    description: BUSINESS.description,
    url: `${SITE_URL}/`,
    logo: {
      "@type": "ImageObject",
      url: logoUrl,
    },
    ...(imageUrl ? { image: [imageUrl] } : {}),
    foundingDate: BUSINESS.foundingDate,
    founder: {
      "@type": "Person",
      name: "Betty Mercado Niebles",
      jobTitle: "Bacterióloga",
    },
    telephone: BUSINESS.telephone,
    email: BUSINESS.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.streetAddress,
      addressLocality: BUSINESS.addressLocality,
      addressRegion: BUSINESS.addressRegion,
      postalCode: BUSINESS.postalCode,
      addressCountry: BUSINESS.addressCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BUSINESS.latitude,
      longitude: BUSINESS.longitude,
    },
    hasMap: BUSINESS.googleMapsUrl,
    areaServed: {
      "@type": "City",
      name: "Santa Marta",
    },
    openingHoursSpecification: BUSINESS.openingHours.map((block) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [...block.days],
      opens: block.opens,
      closes: block.closes,
    })),
    sameAs: [BUSINESS.facebookUrl, BUSINESS.instagramUrl, BUSINESS.googleMapsUrl],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: BUSINESS.telephone,
        contactType: "customer service",
        availableLanguage: ["Spanish"],
        areaServed: "CO",
      },
      {
        "@type": "ContactPoint",
        telephone: BUSINESS.whatsapp,
        contactType: "reservations",
        availableLanguage: ["Spanish"],
        areaServed: "CO",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: BUSINESS.ratingValue,
      reviewCount: BUSINESS.reviewCount,
      bestRating: 5,
      worstRating: 1,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Servicios de laboratorio clínico",
      itemListElement: SERVICES.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.accessibleName,
          description: service.subtitle,
          provider: { "@id": BUSINESS.id },
        },
      })),
    },
  };
}

export function websiteSchema(publisherId: string = BUSINESS.id) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    alternateName: BUSINESS.shortName,
    url: `${SITE_URL}/`,
    inLanguage: SITE_LANGUAGE,
    publisher: { "@id": publisherId },
  };
}

export function webPageSchema({
  type = "WebPage",
  name,
  description,
  path,
  aboutId = BUSINESS.id,
  publisherId = BUSINESS.id,
}: {
  type?: string;
  name: string;
  description: string;
  path: string;
  aboutId?: string;
  publisherId?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": type,
    name,
    description,
    url: absoluteUrl(path),
    inLanguage: SITE_LANGUAGE,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": aboutId },
    publisher: { "@id": publisherId },
  };
}

export function breadcrumbSchema(items: BreadcrumbItem[]) {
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

export function faqSchema(items: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function servicesItemListSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Servicios de laboratorio clínico en Santa Marta",
    itemListElement: SERVICES.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        name: service.accessibleName,
        description: service.subtitle,
        url: absoluteUrl("/servicios/"),
        provider: { "@id": BUSINESS.id },
        areaServed: {
          "@type": "City",
          name: "Santa Marta",
        },
      },
    })),
  };
}

export function sheqOrganizationSchema(logoUrl: string, imageUrl?: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": SHEQ.id,
    name: SHEQ.name,
    alternateName: ["Sheq", "SHEQ Salud Ocupacional Integral"],
    description: SHEQ.description,
    url: SHEQ.url,
    logo: {
      "@type": "ImageObject",
      url: logoUrl,
    },
    ...(imageUrl ? { image: [imageUrl] } : {}),
    telephone: SHEQ.telephone,
    email: SHEQ.email,
    areaServed: {
      "@type": "City",
      name: "Santa Marta",
    },
    sameAs: [SHEQ.instagramUrl],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: SHEQ.telephone,
        contactType: "customer service",
        name: "Rafael Quintero Morinelly",
        availableLanguage: ["Spanish"],
      },
      {
        "@type": "ContactPoint",
        telephone: SHEQ.secondaryTelephone,
        contactType: "customer service",
        name: "Giovanni Hincapie Quintero",
        availableLanguage: ["Spanish"],
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Servicios de Salud Ocupacional Integral",
      itemListElement: SHEQ.services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.code,
          description: service.description,
          provider: { "@id": SHEQ.id },
        },
      })),
    },
  };
}

export const SITEMAP_PAGES = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/servicios/", changefreq: "monthly", priority: "0.9" },
  { path: "/nosotros/", changefreq: "yearly", priority: "0.7" },
  { path: "/sede/", changefreq: "yearly", priority: "0.7" },
  { path: "/preguntasFrecuentes/", changefreq: "monthly", priority: "0.6" },
  { path: "/sheq/", changefreq: "monthly", priority: "0.8" },
] as const;
