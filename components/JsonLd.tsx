import { CONTACT_EMAIL, GOOGLE_MAPS_URL, SITE_DESCRIPTION, SITE_NAME, SITE_URL, SOCIAL_LINKS } from "@/lib/siteConfig";

// Root-level structured data: Organization + WebSite, linked via @id so
// crawlers resolve them as one graph. Route-specific schema (Service,
// FAQPage, BreadcrumbList) is emitted per-page via JsonLdScript instead.
export default function JsonLd() {
  const orgId = `${SITE_URL}/#organization`;

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService", "LocalBusiness"],
        "@id": orgId,
        name: SITE_NAME,
        // Spellings people search for, so Google stops correcting "ftechworks" to "freshworks".
        alternateName: ["FTechworks", "Ftech Works", "F Tech Works", "FTW"],
        description: SITE_DESCRIPTION,
        url: SITE_URL,
        logo: `${SITE_URL}/logo-mark-dark.png`,
        image: `${SITE_URL}/logo-mark-dark.png`,
        email: CONTACT_EMAIL,
        telephone: "+919061894005",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Malappuram",
          addressRegion: "Kerala",
          addressCountry: "IN",
        },
        areaServed: "Worldwide",
        // Google Business Profile, so Google ties the site and the Maps listing together.
        hasMap: GOOGLE_MAPS_URL,
        sameAs: [GOOGLE_MAPS_URL, ...SOCIAL_LINKS.map((s) => s.href)],
        makesOffer: [
          "Web Design & Development",
          "AI & Intelligent Systems",
          "UI/UX & App Development",
          "Branding & Logo Design",
          "Marketing",
          "Video Editing",
        ].map((name) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name },
        })),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: SITE_URL,
        publisher: { "@id": orgId },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
