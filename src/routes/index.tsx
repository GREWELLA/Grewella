import { createFileRoute } from "@tanstack/react-router";
import { About, Analytics, BeforeAfter, Capabilities, FinalCTA, Hero, LeadFlow, Portfolio, Pricing, Problem, Process, Services } from "@/components/site/Sections";
import { PUBLIC_SITE_URL, seo } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => ({
    ...seo(
      "Grewella — Websites, Lead Capture & Business Automation for Growing Businesses",
      "Grewella builds custom, mobile-first websites, lead capture systems, practical business automation and website care for small businesses in India.",
      "/",
      `${PUBLIC_SITE_URL}/og-grewella.jpg`,
    ),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "ProfessionalService",
              "@id": `${PUBLIC_SITE_URL}/#business`,
              name: "Grewella",
              url: PUBLIC_SITE_URL,
              description: "A small-business web studio in India offering website design and development, lead capture, practical automation and website care.",
              areaServed: { "@type": "Country", name: "India" },
              audience: { "@type": "BusinessAudience", audienceType: "Small businesses" },
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Grewella services",
                itemListElement: [
                  "Website Design & Development",
                  "Lead Capture Systems",
                  "Business Automation",
                  "Website Care",
                ].map((name) => ({
                  "@type": "Offer",
                  itemOffered: { "@type": "Service", name },
                })),
              },
            },
            {
              "@type": "WebSite",
              "@id": `${PUBLIC_SITE_URL}/#website`,
              url: PUBLIC_SITE_URL,
              name: "Grewella",
              inLanguage: "en-IN",
              publisher: { "@id": `${PUBLIC_SITE_URL}/#business` },
            },
          ],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <Capabilities />
      <Problem />
      <Services />
      <Portfolio />
      <BeforeAfter />
      <Process />
      <Pricing />
      <LeadFlow />
      <Analytics />
      <About />
      <FinalCTA />
    </>
  );
}
