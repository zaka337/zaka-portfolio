import type { Term } from "../types";

const term: Term = {
  slug: "card-number-validation",
  term: "Card number validation (Luhn check)",
  title: "Card Number Validation: The Luhn Check and What It Misses",
  description: "A card field that only checks it is not empty accepts letters and '123'. How the Luhn check works, what it cannot tell you, and the test that catches the bug.",
  h1: "Card number validation and the Luhn check",
  lead: "Card number validation is checking, before anything is sent, that what was typed can be a card number at all: digits only, a plausible length and a correct check digit (the Luhn check). It catches typos early. It does not tell you that the card exists or has money. In this site's QA challenge the missing check is BUG-04.",
  blocks: [
    { t: "h2", x: "The bug in the challenge" },
    { t: "p", x: "The [QA challenge](/qa-challenge) checkout only asks that the card field is not empty. Letters and a number far too short go through and the order is confirmed. The code that decides is one line:" },
    {
      t: "code",
      cap: "What the challenge's card check does (on purpose)",
      x: `if (!card.trim()) errs.card = "Enter your card number";`,
    },
    { t: "h2", x: "The three cheap checks" },
    {
      t: "ol",
      x: [
        "**Digits only.** Remove spaces and dashes first (people type `4242 4242 4242 4242`), then refuse anything that is not a digit.",
        "**A plausible length.** Most card numbers are 13 to 19 digits long (the challenge's own order logic uses that range to decide that a card is bad).",
        "**The Luhn check.** The last digit of a card number is a check digit, calculated from the others, so a mistyped digit is caught on the spot.",
      ],
    },
    { t: "h2", x: "How the Luhn check works" },
    {
      t: "ol",
      x: [
        "Start from the rightmost digit and move left. Double every second digit (the one next to the last, and so on).",
        "If doubling gives a number above 9, subtract 9.",
        "Add all the digits. If the sum is a multiple of 10, the number passes.",
      ],
    },
    {
      t: "code",
      cap: "The Luhn check in JavaScript, with the published test number for card payments",
      x: `function luhn(num) {
  let sum = 0, double = false;
  for (let i = num.length - 1; i >= 0; i--) {
    let d = Number(num[i]);
    if (double) { d *= 2; if (d > 9) d -= 9; }
    sum += d;
    double = !double;
  }
  return sum % 10 === 0;
}
luhn("4242424242424242") // true  (a well-known test number, not a real card)
luhn("4242424242424241") // false (one digit changed)`,
    },
    { t: "h2", x: "What it does not tell you" },
    {
      t: "ul",
      x: [
        "**That the card exists.** Many invented numbers pass the Luhn check. Only the payment provider can say whether a card is real, active and has the money.",
        "**That it belongs to the person.** Nothing in the number says so.",
        "**That your page is a safe place to type it.** A real shop should not handle card numbers itself: the payment provider's own hosted field takes them, so the number never touches the shop's code. Providers publish test numbers for trying a checkout without a real card.",
      ],
    },
    { t: "h2", x: "The test that catches it" },
    { t: "p", x: "Put the wrong kind of input in every field: letters in a number box, too short, too long. As an automated check with [Playwright](/services/playwright-test-automation):" },
    {
      t: "code",
      cap: "A Playwright check for the card field",
      x: `await page.getByLabel('Card number').fill('abcd');
await placeOrder(page);
await expect(page.getByText('Enter a valid card number')).toBeVisible();`,
    },
    { t: "p", x: "It is the same idea as [boundary value analysis](/glossary/boundary-value-analysis): the edges of what a field should take, here the length and the kind of characters." },
  ],
  faq: [
    {
      q: "What is the Luhn algorithm?",
      a: "A simple check-digit formula used by payment card numbers. Double every second digit from the right, subtract 9 from any result above 9, add everything up, and the total must be a multiple of 10.",
    },
    {
      q: "Does a number that passes the Luhn check mean the card is real?",
      a: "No. It only means the digits are consistent. Many made-up numbers pass. Whether a card is real and can pay is for the payment provider to decide.",
    },
    {
      q: "Should my own site validate card numbers?",
      a: "A shop that takes cards should use the payment provider's hosted fields, which validate the number for you and keep it away from the shop's own code. A hand-made form is only for a demo or a practice exercise like the QA challenge.",
    },
  ],
  sources: [
    { label: "Luhn algorithm (Wikipedia)", href: "https://en.wikipedia.org/wiki/Luhn_algorithm" },
    { label: "Stripe: test card numbers", href: "https://docs.stripe.com/testing" },
  ],
  see: [
    { label: "The QA challenge: find BUG-04 yourself", href: "/qa-challenge" },
    { label: "Automated tests for your web app, run on every push", href: "/services/playwright-test-automation" },
  ],
};

export default term;
