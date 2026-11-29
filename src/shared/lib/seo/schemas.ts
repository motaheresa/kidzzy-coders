import { site } from "@/shared/config/site";

const orgId = `${site.url}/#organization`;

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "@id": orgId,
    name: site.nameAr,
    alternateName: [site.name, `${site.name} Academy`, site.shortName],
    url: site.url,
    logo: `${site.url}/images/logo.png`,
    image: `${site.url}/og.png`,
    description: site.description,
    email: site.email,
    telephone: site.phoneIntl,
    areaServed: { "@type": "Country", name: "Egypt" },
    sameAs: [site.facebook],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: site.phoneIntl,
      contactType: "customer service",
      availableLanguage: ["Arabic"],
    },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: site.nameAr,
    inLanguage: "ar-EG",
    publisher: { "@id": orgId },
  };
}

export type CourseInfo = { name: string; description: string; ages: string };

export function coursesSchema(courses: CourseInfo[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: courses.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Course",
        name: c.name,
        description: c.description,
        inLanguage: "ar",
        educationalLevel: c.ages,
        provider: { "@id": orgId },
        hasCourseInstance: { "@type": "CourseInstance", courseMode: "online" },
      },
    })),
  };
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };
}
