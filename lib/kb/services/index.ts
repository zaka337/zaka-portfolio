import type { ServicePage } from "../types";
import audit from "./website-health-audit";
import tests from "./playwright-test-automation";
import website from "./nextjs-marketing-website";
import automation from "./n8n-workflow-automation";
import aiQuality from "./ai-feature-quality-testing";

/* The detail page of each offer on /services, in the order of the offers (lib/services.ts). The wording of an offer
   (what you get, what is needed, what is not included, the timeline) stays in lib/services.ts, so the two pages cannot
   disagree; a file here only adds what a longer page can say. */
export const SERVICE_PAGES: ServicePage[] = [audit, tests, website, automation, aiQuality];

export const getServicePage = (slug: string) => SERVICE_PAGES.find((s) => s.slug === slug);
export const pageForService = (id: string) => SERVICE_PAGES.find((s) => s.id === id);
