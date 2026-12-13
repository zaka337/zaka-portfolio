import { SITE_URL, SITE_NAME, SOCIAL } from "@/lib/site";

/* One place for the structured data every page shares. The ids are stable so a page can point at
   the person or the site by id instead of repeating them. */

export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

/** A page's date (YYYY-MM-DD, as lib/pageDates.ts gives it) as the full date and time that Google's structured data asks for.
    Search Console rejected the bare date on the About page ("Invalid datetime value for 'dateModified'", Profile page, 2026-12-05).
    The day is the real information; the time is the start of that day in Pakistan (UTC+5), the time zone the dates are taken in.
    Every dateModified in a page's JSON-LD goes through this (scripts/check-seo-pages.mjs fails the build check if one does not). */
export const isoDateTime = (day: string): string => `${day}T00:00:00+05:00`;

/** JSON for a <script type="application/ld+json">. "<" is escaped so the data can never close the tag. */
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function personNode() {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: SITE_NAME,
    /* "zakaullahwaheed" is the name as one word, the way it is written in the address and the handle, so a search for it
       finds the same person as the three-word name (owner's wish, 2026-12-04). */
    alternateName: ["Zaka Waheed", "Zakaullah Waheed", "Zaka", "zakaullahwaheed"],
    url: SITE_URL,
    image: { "@type": "ImageObject", url: `${SITE_URL}/opengraph-image`, width: 1200, height: 630 },
    sameAs: [SOCIAL.github, SOCIAL.linkedin, SOCIAL.instagram],
    jobTitle: "Full-Stack Developer and QA Automation Engineer",
    description:
      "Full-stack developer and QA automation engineer from Islamabad, Pakistan. Builds web apps with React and Next.js, mobile apps with Flutter, and automated tests with Playwright. Creator of QA with Zaka. Open to remote work.",
    email: SOCIAL.email,
    address: { "@type": "PostalAddress", addressLocality: "Islamabad", addressCountry: "PK" },
    affiliation: { "@type": "CollegeOrUniversity", name: "Air University", url: "https://www.au.edu.pk" },
    hasOccupation: {
      "@type": "Occupation",
      name: "Full-Stack Developer",
      description: "Builds production web apps, mobile apps and QA automation tools with React, Next.js, Flutter, Firebase and TypeScript.",
      occupationalCategory: "15-1252.00",
      skills: "React, Next.js, TypeScript, Flutter, Firebase, QA Automation, Playwright, Selenium, n8n, Three.js, WebGL",
    },
    knowsAbout: [
      "React", "Next.js", "TypeScript", "Flutter", "Firebase", "QA automation", "Playwright",
      "Selenium", "n8n", "Three.js", "WebGL", "REST APIs", "Tailwind CSS", "FastAPI",
    ],
  };
}

export function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: SITE_NAME,
    alternateName: [`${SITE_NAME} Portfolio`, "Zaka Portfolio", "zakaullahwaheed.com"],
    description: "The 3D interactive portfolio of Zaka Ullah Waheed, full-stack developer and QA automation engineer from Islamabad, Pakistan.",
    inLanguage: "en",
    publisher: { "@id": PERSON_ID },
  };
}

/** trail: the pages below Home, in order, as [name, path] pairs. */
export function breadcrumbNode(trail: [string, string][]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      ...trail.map(([name, path], i) => ({ "@type": "ListItem", position: i + 2, name, item: `${SITE_URL}${path}` })),
    ],
  };
}

/** A light pointer to the person, safe to repeat inside other nodes (author, creator). */
export function personRef() {
  return { "@type": "Person", "@id": PERSON_ID, name: SITE_NAME, url: SITE_URL };
}
