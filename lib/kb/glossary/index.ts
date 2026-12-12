import type { Term } from "../types";
import regression from "./regression-testing";
import boundary from "./boundary-value-analysis";
import offByOne from "./off-by-one-error";
import coupon from "./coupon-stacking-bug";
import emailPlus from "./email-plus-sign-validation";
import card from "./card-number-validation";
import doubleSubmit from "./double-submit-bug";
import visual from "./visual-regression-testing";
import flaky from "./flaky-test";

/* The QA glossary: only terms this site can explain with its own examples (the QA challenge's six bugs, the Zong Health
   Scanner, llmcheck). In the order of the ladder, from the idea that is easiest to the one that takes the most thought.
   A term is added here only when the site has something of its own to show for it, so the list stays short on purpose. */
export const TERMS: Term[] = [regression, boundary, offByOne, coupon, emailPlus, card, doubleSubmit, visual, flaky];

export const getTerm = (slug: string) => TERMS.find((t) => t.slug === slug);

export function termNeighbours(slug: string): { prev?: Term; next?: Term; n: number } {
  const i = TERMS.findIndex((t) => t.slug === slug);
  return { prev: TERMS[i - 1], next: TERMS[i + 1], n: i + 1 };
}
