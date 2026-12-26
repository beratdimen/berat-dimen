import { services } from "@/data/services";
import { site } from "@/data/site";

// Google'ın okuduğu yapılandırılmış veriler (schema.org).
// Yalnızca sitede de yazan, doğru bilgiler eklenmeli; uydurma puan ya da yorum ceza sebebidir.
const url = (path) => `${site.url}${path}`;
const personId = url("/#person");
const businessId = url("/#business");

export function siteSchema(lang, t) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: site.name,
        url: url(`/${lang}/about`),
        image: url("/images/berat-dimen.webp"),
        jobTitle: t.footer.text,
        sameAs: [site.github, site.linkedin],
      },
      {
        "@type": "LocalBusiness",
        "@id": businessId,
        name: site.name,
        alternateName: "berat.dev",
        description: t.meta.description,
        url: url(`/${lang}`),
        logo: url("/icon.png"),
        image: url(`/images/og-${lang}.jpg`),
        telephone: site.phone,
        email: site.email,
        founder: { "@id": personId },
        address: { "@type": "PostalAddress", addressLocality: site.city[lang], addressCountry: "TR" },
        areaServed: { "@type": "City", name: site.city[lang] },
        makesOffer: services.map((service) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: service.title[lang], url: url(`/${lang}/services/${service.slug}`) },
        })),
      },
      {
        "@type": "WebSite",
        "@id": url("/#website"),
        name: site.name,
        alternateName: "berat.dev",
        url: url(`/${lang}`),
        inLanguage: lang,
        publisher: { "@id": personId },
      },
    ],
  };
}

export function breadcrumbSchema(lang, t, crumbs) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: t.common.home, path: "" }, ...crumbs].map(({ name, path }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: url(`/${lang}${path}`),
    })),
  };
}

export function serviceSchema(lang, service, description) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title[lang],
    serviceType: service.title[lang],
    description,
    url: url(`/${lang}/services/${service.slug}`),
    provider: { "@id": businessId },
    areaServed: { "@type": "City", name: site.city[lang] },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: service.title[lang],
      itemListElement: service.items[lang].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
    },
  };
}

export function faqSchema(questions) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions.map(([name, text]) => ({
      "@type": "Question",
      name,
      acceptedAnswer: { "@type": "Answer", text },
    })),
  };
}

export function projectSchema(lang, project) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.description[lang],
    url: url(`/${lang}/projects/${project.slug}`),
    image: project.images.map(url),
    creator: { "@id": personId },
    ...(project.live && { sameAs: project.live }),
  };
}
