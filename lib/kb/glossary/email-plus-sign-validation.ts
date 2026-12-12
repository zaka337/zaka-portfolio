import type { Term } from "../types";

const term: Term = {
  slug: "email-plus-sign-validation",
  term: "Email validation (the plus sign bug)",
  title: "Email Validation: Why a Valid Plus Sign Gets Rejected",
  description: "Many checkouts reject jane+shop@mail.com although it is a valid address. The real pattern from a QA challenge, why it fails, a safer check and the test.",
  h1: "Email validation: the plus sign bug",
  lead: "This bug is a form that tells a real customer their email address is wrong. The usual cause is a pattern that lists the characters allowed before the @ and leaves out a valid one, most often the plus sign in an address like jane+shop@mail.com. In this site's QA challenge it is BUG-03.",
  blocks: [
    { t: "h2", x: "What the plus sign is for" },
    { t: "p", x: "The plus sign is allowed in the part of an address before the @ (the standard that defines email addresses, RFC 5322, lists it, and so does the HTML definition of a valid email address that browsers use for `type=\"email\"` fields). Gmail and a number of other providers treat `jane+shop@mail.com` as the same mailbox as `jane@mail.com`, so people use a tag after the plus to sort mail or to see which shop sold on their address. A form that refuses it loses those customers at the last step." },
    { t: "h2", x: "The pattern from the challenge" },
    { t: "p", x: "The checkout in the [QA challenge](/qa-challenge) validates the email with this pattern. The plus sign is simply missing from the characters it allows before the @:" },
    {
      t: "code",
      cap: "The check the challenge uses (the bug is on purpose)",
      x: `/^[A-Za-z0-9._-]+@[A-Za-z0-9-]+\\.[A-Za-z]{2,}$/`,
    },
    { t: "p", x: "Running it against a few valid addresses shows how much it refuses, not only the plus sign:" },
    {
      t: "table",
      cap: "What the challenge's pattern says about valid addresses",
      head: ["Address", "Valid in real life", "Accepted by the pattern"],
      rows: [
        ["jane@mail.com", "Yes", "Yes"],
        ["jane+shop@mail.com", "Yes", "No"],
        ["jane@mail.co.uk", "Yes", "No (a dot in the domain before the ending)"],
        ["o'brien@mail.com", "Yes", "No (the apostrophe)"],
      ],
    },
    { t: "h2", x: "A safer way to check an email address" },
    {
      t: "ul",
      x: [
        "**Check the shape, not the alphabet.** One @, something before it, something after it with at least one dot. A loose pattern such as anything-without-spaces, an @, a domain with a dot and an ending refuses only what cannot be an address.",
        "**Let the browser help.** An input with `type=\"email\"` already follows the HTML rules for a valid address, including the plus sign.",
        "**Prove it by sending a message.** Only a confirmation link tells you that the address exists and belongs to the person. No pattern can.",
        "**Never tell the customer an address is wrong unless you are sure.** A message that says \"check your address\" and still lets them continue costs less than a lost order.",
      ],
    },
    { t: "h2", x: "The test that catches it" },
    { t: "p", x: "Try valid but unusual input in every field: a plus sign, a subdomain, a long ending, capital letters. As an automated check with [Playwright](/services/playwright-test-automation), the tool this site's author works with:" },
    {
      t: "code",
      cap: "A Playwright check for the plus sign",
      x: `await page.getByLabel('Email').fill('jane+shop@mail.com');
await page.getByRole('button', { name: 'Place order' }).click();
await expect(page.getByText('Enter a valid email')).toBeHidden();`,
    },
    { t: "p", x: "This is [boundary value analysis](/glossary/boundary-value-analysis) applied to text: the edges of what is allowed, not only the typical case." },
  ],
  faq: [
    {
      q: "Is a plus sign valid in an email address?",
      a: "Yes. It is allowed in the part before the @ by RFC 5322 and by the HTML definition of a valid email address, and providers such as Gmail use it for tags.",
    },
    {
      q: "Should I validate email addresses with a regular expression?",
      a: "Only a loose one, that refuses what cannot be an address. A strict pattern that lists allowed characters will reject real customers sooner or later. To know that an address works, send a confirmation message.",
    },
    {
      q: "Which other addresses do strict patterns reject?",
      a: "Addresses with a longer domain such as jane@mail.co.uk, names with an apostrophe such as o'brien@mail.com, and addresses in new or non-Latin domain endings, depending on the pattern.",
    },
  ],
  sources: [
    { label: "RFC 5322: Internet Message Format (addresses)", href: "https://www.rfc-editor.org/rfc/rfc5322" },
    { label: "HTML Standard: the valid email address definition used by input type=email", href: "https://html.spec.whatwg.org/multipage/input.html#valid-e-mail-address" },
  ],
  see: [
    { label: "The QA challenge: find BUG-03 yourself", href: "/qa-challenge" },
    { label: "Automated tests for your web app, run on every push", href: "/services/playwright-test-automation" },
  ],
};

export default term;
