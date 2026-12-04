import { CHECKS } from "@/lib/sitepulse/checks";
import type { Guide } from "../types";
import title from "./title-tag-and-meta-description-length";
import altText from "./image-alt-text-form-labels-and-link-names";
import headings from "./one-h1-heading-order-and-main-landmark";
import headTags from "./viewport-canonical-lang-open-graph-and-favicon-tags";
import indexing from "./page-not-indexed-robots-txt-sitemap-and-noindex";
import jsonLd from "./json-ld-structured-data-errors";
import links from "./what-counts-as-a-broken-link";
import speed from "./slow-server-response-compression-and-redirect-chains";
import https from "./https-redirect-hsts-and-mixed-content";
import headers from "./security-headers-and-cookie-flags";
import csp from "./content-security-policy-unsafe-inline-and-nonces";

/* The guides to the checks of the free website health check, in the order of the ladder: from the fixes that take a minute
   (a title, an alt text) to the ones that take thought (a Content-Security-Policy). Each page links to the one before and the
   one after it. Add a guide here, then run scripts/page-dates.mjs. Every check id must belong to exactly one guide; the
   test script (docs/SEO-PAGES.md) checks that. */
export const GUIDES: Guide[] = [title, altText, headings, headTags, indexing, jsonLd, links, speed, https, headers, csp];

export const getGuide = (slug: string) => GUIDES.find((g) => g.slug === slug);

export function neighbours(slug: string): { prev?: Guide; next?: Guide; n: number } {
  const i = GUIDES.findIndex((g) => g.slug === slug);
  return { prev: GUIDES[i - 1], next: GUIDES[i + 1], n: i + 1 };
}

/** The guide that explains a check, by check id */
export const guideForCheck = (id: string): Guide | undefined => GUIDES.find((g) => g.checks.includes(id));

export const CATEGORY_NAME: Record<string, string> = {
  security: "Security",
  seo: "Search",
  performance: "Speed",
  accessibility: "Accessibility",
  links: "Links",
};

/** The scanner's checks that a guide explains, with their weights (taken from the scanner itself, so they cannot drift) */
export const checksOf = (g: Guide) => CHECKS.filter((c) => g.checks.includes(c.id));

export const TOTAL_WEIGHT = CHECKS.reduce((n, c) => n + c.weight, 0);
export const CHECK_COUNT = CHECKS.length;
