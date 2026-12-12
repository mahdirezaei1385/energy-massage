import {
  ACTIVE_SOCIALS,
  EAST_TEHRAN_AREAS,
  PHONES,
  SITE,
  SITE_IMAGES,
  SITE_URL,
} from "@/data/site";
import { SERVICES, type ServiceItem } from "@/data/services";
import { INITIAL_REVIEWS, computeReviewStats } from "@/data/reviews";
import type { FaqItemData } from "@/data/faqs";

export function buildLocalBusinessSchema() {
  const stats = computeReviewStats(INITIAL_REVIEWS);

  return {
    "@context": "https://schema.org",
    "@type": ["HealthAndBeautyBusiness", "DaySpa"],
    "@id": `${SITE_URL}/#organization`,
    name: SITE.brandFullFa,
    alternateName: ["انرژی ماساژ", "Energy Massage", "ماساژ شرق تهران انرژی ماساژ"],
    description: SITE.defaultDescription,
    url: SITE_URL,
    image: [
      `${SITE_URL}${SITE_IMAGES.salonReal}`,
      `${SITE_URL}${SITE_IMAGES.spaLounge}`,
      `${SITE_URL}${SITE_IMAGES.tokSen}`,
      `${SITE_URL}${SITE_IMAGES.hotStones}`,
      `${SITE_URL}${SITE_IMAGES.heroSanctuary}`,
      `${SITE_URL}${SITE_IMAGES.signatureOils}`,
    ],
    telephone: PHONES[0].tel,
    priceRange: "300,000 - 2,950,000 IRR (Toman)",
    currenciesAccepted: "IRR",
    paymentAccepted: "Cash, Card",
    address: {
      "@type": "PostalAddress",
      streetAddress: "تهرانپارس، فرجام شرقی، بین گلشنی و باغدارنیا، پلاک ۱۵۶",
      addressLocality: "تهرانپارس",
      addressRegion: "تهران",
      addressCountry: "IR",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE.geo.latitude,
      longitude: SITE.geo.longitude,
    },
    areaServed: [
      { "@type": "Place", name: "شرق تهران" },
      ...EAST_TEHRAN_AREAS.map((a) => ({ "@type": "Place", name: a.name })),
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: SITE.opens,
        closes: SITE.closes,
      },
    ],
    sameAs: ACTIVE_SOCIALS.map((s) => s.href),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: stats.average,
      bestRating: 5,
      worstRating: 1,
      reviewCount: stats.count,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "خدمات ماساژ و فیشیال مرکز انرژی ماساژ شرق تهران",
      itemListElement: SERVICES.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: `${s.name} (${s.duration})`,
          description: s.desc,
          url: `${SITE_URL}/services/${s.slug}`,
        },
        priceCurrency: "IRR",
        // قیمت در سایت به تومان است؛ معادل ریالی استاندارد ISO (تومان × ۱۰)
        price: s.price * 10,
        availability: "https://schema.org/InStock",
      })),
    },
  };
}

export function buildWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE.brandFullFa,
    description: SITE.defaultDescription,
    inLanguage: "fa-IR",
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

export function buildFaqSchema(faqs: FaqItemData[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };
}

export function buildBreadcrumbSchema(
  items: { name: string; url: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url.startsWith("http") ? item.url : `${SITE_URL}${item.url}`,
    })),
  };
}

export function buildServiceSchema(service: ServiceItem) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${service.name} — ${service.duration}`,
    description: service.seoDescription,
    url: `${SITE_URL}/services/${service.slug}`,
    image: `${SITE_URL}${service.image}`,
    serviceType: service.name,
    areaServed: [
      { "@type": "Place", name: "شرق تهران" },
      { "@type": "Place", name: "تهرانپارس" },
    ],
    provider: {
      "@id": `${SITE_URL}/#organization`,
      "@type": "HealthAndBeautyBusiness",
      name: SITE.brandFullFa,
      telephone: PHONES[0].tel,
      address: {
        "@type": "PostalAddress",
        streetAddress: "تهرانپارس، فرجام شرقی، بین گلشنی و باغدارنیا، پلاک ۱۵۶",
        addressLocality: "تهران",
        addressCountry: "IR",
      },
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "IRR",
      price: service.price * 10,
      availability: "https://schema.org/InStock",
      url: `${SITE_URL}/services/${service.slug}`,
    },
  };
}

export function buildArticleSchema(article: {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  publishedAt: string;
  updatedAt: string;
  category: string;
  keywords: string[];
  readMinutes?: number;
  wordCount?: number;
  sources?: { label: string; detail: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.excerpt,
    image: `${SITE_URL}${article.image}`,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    inLanguage: "fa-IR",
    articleSection: article.category,
    keywords: article.keywords.join("، "),
    ...(article.readMinutes ? { timeRequired: `PT${article.readMinutes}M` } : {}),
    ...(article.wordCount ? { wordCount: article.wordCount } : {}),
    about: [
      { "@type": "Thing", name: "ماساژ شرق تهران" },
      { "@type": "Thing", name: article.category },
    ],
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", "#quick-answer"],
    },
    ...(article.sources?.length
      ? {
          citation: article.sources.map((s) => `${s.label} — ${s.detail}`),
        }
      : {}),
    author: {
      "@type": "Organization",
      name: "تیم تخصصی انرژی ماساژ (دارای مدارک فدراسیون جهانی و فنی‌وحرفه‌ای)",
      url: SITE_URL,
    },
    publisher: {
      "@id": `${SITE_URL}/#organization`,
      "@type": "Organization",
      name: SITE.brandFullFa,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}${SITE_IMAGES.logoCustom || SITE_IMAGES.salonReal}`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/blog/${article.slug}`,
    },
  };
}
