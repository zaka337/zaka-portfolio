import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { PROJECTS } from "@/lib/projects";
import { TERMS } from "@/lib/kb/glossary";
import { GUIDES } from "@/lib/kb/guides";
import { SERVICE_PAGES } from "@/lib/kb/services";
import { dateOf } from "@/lib/pageDates";

/* lastModified is the date the page's own content really changed (lib/pageDates.ts, written from the git history by
   scripts/page-dates.mjs), not a date shared by every page and not "now". A crawler that sees every page change on
   every visit learns to ignore the field, and one date for every page says nothing either. The date has no time of
   day on purpose: the history only knows the day.

   Every address that is listed here must have a date in lib/pageDates.ts: run `node scripts/page-dates.mjs` after you
   add a page or change one (docs/SEO-PAGES.md). */
export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, changeFrequency: "weekly" | "monthly" | "yearly", priority: number) => ({
    url: `${SITE_URL}${path}`,
    lastModified: dateOf(path || "/"),
    changeFrequency,
    priority,
  });
  return [
    page("", "monthly", 1.0),
    page("/about", "monthly", 0.9),
    page("/projects", "weekly", 0.85),
    ...PROJECTS.map((p) => page(`/projects/${p.slug}`, "monthly", 0.8)),
    page("/resume", "monthly", 0.8),
    page("/certificates", "monthly", 0.7),
    // the two pages that also exist in Urdu: each entry names its other-language twin (hreflang)
    ...(["hire", "tldr"] as const).flatMap((slug) => [
      { ...page(`/${slug}`, "monthly", 0.8), alternates: { languages: { en: `${SITE_URL}/${slug}`, ur: `${SITE_URL}/ur/${slug}` } } },
      { ...page(`/ur/${slug}`, "monthly", 0.7), alternates: { languages: { en: `${SITE_URL}/${slug}`, ur: `${SITE_URL}/ur/${slug}` } } },
    ]),
    page("/tools", "monthly", 0.85),
    page("/services", "monthly", 0.8),
    ...SERVICE_PAGES.map((s) => page(`/services/${s.slug}`, "monthly", 0.7)),
    page("/tools/site-check", "monthly", 0.7),
    page("/tools/site-solar", "monthly", 0.6),
    page("/guides", "monthly", 0.7),
    ...GUIDES.map((g) => page(`/guides/${g.slug}`, "monthly", 0.6)),
    page("/tools/llmcheck", "monthly", 0.7),
    page("/glossary", "monthly", 0.6),
    ...TERMS.map((t) => page(`/glossary/${t.slug}`, "monthly", 0.5)),
    page("/contact-me", "yearly", 0.8),
    page("/mini-mayhem", "monthly", 0.7),
    page("/contact", "yearly", 0.6),
    page("/qa-challenge", "yearly", 0.6),
    page("/projects/all", "weekly", 0.6),
    page("/privacy", "yearly", 0.3),
  ];
}
