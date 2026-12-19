import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { breadcrumbNode, personRef } from "@/lib/seo";
import { SITE_URL, SITE_NAME } from "@/lib/site";

// Title near 60 characters, description under 160 (longer is cut off in search results).
const TITLE = "Website Health Check as a 3D Solar System";
const DESC = "Type a web address and watch a scanner satellite check it. Five planets show security, SEO, speed, accessibility and links, with a fix for each storm. Free.";

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | ${SITE_NAME}` },
  description: DESC,
  alternates: { canonical: `${SITE_URL}/tools/site-solar` },
  openGraph: {
    title: "Your website, as a solar system",
    description: "A free website health check drawn as a live 3D solar system: one planet per group of checks, a storm for every problem.",
    url: `${SITE_URL}/tools/site-solar`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Website health check as a solar system by Zaka Ullah Waheed" }],
  },
};

export default function SiteSolarLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbNode([["Website solar system", "/tools/site-solar"]]),
          {
            "@type": "WebApplication",
            name: "Website health check as a solar system",
            url: `${SITE_URL}/tools/site-solar`,
            description: DESC,
            applicationCategory: "DeveloperApplication",
            operatingSystem: "Any (runs in the browser)",
            browserRequirements: "Requires JavaScript and WebGL",
            isAccessibleForFree: true,
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
            author: personRef(),
          },
        ]}
      />
      {children}
    </>
  );
}
