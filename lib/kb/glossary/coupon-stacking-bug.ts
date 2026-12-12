import type { Term } from "../types";

const term: Term = {
  slug: "coupon-stacking-bug",
  term: "Coupon stacking bug",
  title: "Coupon Stacking Bug: Why a Code Works More Than Once",
  description: "A coupon that can be applied again and again takes more off every time. A real example from a QA challenge, the fix on the server and the test that catches it.",
  h1: "Coupon stacking bug",
  lead: "A coupon stacking bug is when a one-time discount can be applied again and again, so every use takes more off the price. It is a business-logic bug: nothing crashes and every screen looks fine, but the shop loses money. In this site's QA challenge it is BUG-02.",
  blocks: [
    { t: "h2", x: "What happens in the challenge" },
    { t: "p", x: "In the [QA challenge](/qa-challenge) checkout the code SAVE10 takes 10% off. Applying it a second time takes another 10% off instead of being refused. The code that does it simply counts every use, without asking whether it was used already:" },
    {
      t: "code",
      cap: "The behaviour in the challenge (on purpose)",
      x: `if (code === "SAVE10") { setSaves((s) => s + 1); setCouponMsg("Coupon applied: 10% off"); }
// no check that it was already used`,
    },
    { t: "h2", x: "Why this kind of bug is easy to miss" },
    {
      t: "ul",
      x: [
        "**It works the first time.** A tester who applies the coupon once sees the right result and moves on.",
        "**It needs a repeat.** The bug only shows when the same action is done twice, three times, or from two tabs at once.",
        "**The page cannot be trusted to enforce it.** If the only limit is in the browser, anyone can send the request again by hand. The server that calculates the price has to keep the rule.",
      ],
    },
    { t: "h2", x: "The fix" },
    {
      t: "ol",
      x: [
        "**Remember what was applied.** Keep the coupon on the order and refuse to add it twice, or replace the old one.",
        "**Decide the rule in words first.** One coupon per order? Can coupons be combined? How many uses per customer? A bug is only a bug against a rule.",
        "**Enforce it where the price is calculated,** on the server, and recalculate the total from the order each time instead of adding to a running number.",
        "**Make the action safe to repeat** (what developers call idempotent): applying the same code twice has the same result as applying it once. See the [double-submit bug](/glossary/double-submit-bug) for the same idea on the order button.",
      ],
    },
    { t: "h2", x: "The test that catches it" },
    { t: "p", x: "Repeat every one-time action: apply the same coupon twice, then three times. As an automated check with [Playwright](/services/playwright-test-automation):" },
    {
      t: "code",
      cap: "A Playwright check for the coupon",
      x: `await applyCoupon(page, 'SAVE10');
await applyCoupon(page, 'SAVE10');
await expect(page.getByTestId('discount')).toHaveText('10%');`,
    },
    { t: "p", x: "Then try the neighbours: an expired code, a code in lower case, two different codes at once, and the same code in a second browser tab. Each is a place where the rule can break. Put the check in the suite so it runs on every change, which is [regression testing](/glossary/regression-testing): a fixed bug stays fixed." },
  ],
  faq: [
    {
      q: "What is coupon stacking?",
      a: "Applying more than one discount to the same order. It is sometimes allowed on purpose. It is a bug when the same one-time code can be applied again and again, so the discount grows with every use.",
    },
    {
      q: "Is a stacking bug a security problem?",
      a: "It is a business-logic flaw: the software does what it was written to do, but the rule behind it is missing. It is listed under business logic testing in the OWASP Web Security Testing Guide, because it can be used to take money from the shop.",
    },
    {
      q: "How do I test a coupon without breaking real data?",
      a: "Use a test environment or a test shop, and check the rule on the server's response, not only on what the page shows.",
    },
  ],
  sources: [
    { label: "OWASP Web Security Testing Guide: business logic testing", href: "https://owasp.org/www-project-web-security-testing-guide/latest/4-Web_Application_Security_Testing/10-Business_Logic_Testing/00-Introduction_to_Business_Logic" },
  ],
  see: [
    { label: "The QA challenge: find BUG-02 yourself", href: "/qa-challenge" },
    { label: "Automated tests for your web app, run on every push", href: "/services/playwright-test-automation" },
  ],
};

export default term;
