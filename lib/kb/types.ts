/* The shapes of the explainer pages: the guides (/guides/*), the glossary (/glossary/*) and the service detail pages
   (/services/*). Each page is one file of plain data in its own folder, so a page's last-change date in the sitemap
   (scripts/page-dates.mjs) is the date of that one file.

   Text is plain strings with a tiny inline markup (components/kb/Inline.tsx): **bold**, `code` and [label](address).
   An address that starts with / is a page of this site. Nothing here is a template with blanks to fill: every page says
   things that are true of the tool, the checks or the work it is about (see docs/SEO-PAGES.md for the rules). */

export type Block =
  | { t: "p"; x: string }
  | { t: "h2"; x: string; id?: string }
  | { t: "h3"; x: string }
  | { t: "ul"; x: string[] }
  | { t: "ol"; x: string[] }
  | { t: "code"; x: string; cap?: string }
  | { t: "table"; head: string[]; rows: string[][]; cap: string }
  | { t: "note"; title?: string; x: string };

export interface Faq { q: string; a: string }
export interface Ref { label: string; href: string }

/** One explainer for a group of checks of the free website health check (and of sitepulse, the scanner behind it) */
export interface Guide {
  /** the address: /guides/<slug>. Must equal the file name. */
  slug: string;
  /** the <title>: no brand name, 60 characters or fewer */
  title: string;
  /** the meta description: 70 to 160 characters */
  description: string;
  h1: string;
  /** the answer first, in two or three sentences */
  lead: string;
  /** the sitepulse check ids this page explains (each check belongs to exactly one guide) */
  checks: string[];
  /** a few short lines for the box under the lead: the numbers a reader came for */
  glance: string[];
  blocks: Block[];
  faq: Faq[];
  /** where the facts come from outside this site (standards and documentation) */
  sources: Ref[];
  /** other pages of this site worth opening next to this one */
  see: Ref[];
}

/** One glossary term: only terms this site can explain with its own examples */
export interface Term {
  slug: string;
  /** the name of the thing, as people search it */
  term: string;
  title: string;
  description: string;
  h1: string;
  /** the plain definition, first */
  lead: string;
  blocks: Block[];
  faq: Faq[];
  sources: Ref[];
  see: Ref[];
}

/** What a service page adds to the offer in lib/services.ts */
export interface ServicePage {
  /** the address: /services/<slug>. Must equal the file name. */
  slug: string;
  /** the id of the offer in lib/services.ts */
  id: string;
  title: string;
  description: string;
  h1: string;
  /** the answer first: what the work is, for whom, in two or three sentences */
  lead: string;
  /** sections that say how this piece of work goes, in terms of things that are true (tools, checks, files) */
  blocks: Block[];
  faq: Faq[];
  /** pages of this site that show the thinking or the tools behind it */
  see: Ref[];
}
