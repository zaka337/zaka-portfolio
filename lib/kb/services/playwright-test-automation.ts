import type { ServicePage } from "../types";

const page: ServicePage = {
  slug: "playwright-test-automation",
  id: "tests",
  title: "Playwright Test Automation for Web Apps, Run on Every Push",
  description: "Automated Playwright tests for the journeys that matter most (sign-up, login, checkout), running in your CI on every push with a clear pass or fail.",
  h1: "Playwright test automation for web apps",
  lead: "A Playwright test suite for the few user journeys that matter most to your web app, running automatically in your CI on every push, with a clear pass or fail and reports your whole team can read.",
  blocks: [
    { t: "h2", x: "What gets tested" },
    { t: "p", x: "We agree the journeys first: usually sign-up, login, checkout and whatever else would hurt most if it broke without anyone noticing. Each one becomes a test that opens a real browser, does what a person would do and checks what a person would expect to see. Playwright drives real Chromium, Firefox and WebKit browsers, which is why it is the tool I work with." },
    { t: "p", x: "Two checks from this site's own [QA challenge](/qa-challenge), a made-up checkout with six hidden bugs, show the style. The first catches a quantity that can go below zero. The second catches a button that places two orders when it is double-clicked:" },
    {
      t: "code",
      cap: "Two of the six checks shown after the QA challenge",
      x: `// the quantity must never make the total negative
await page.getByLabel('Notebook quantity').fill('-1');
await expect(page.getByTestId('total')).not.toContainText('-');

// a quick double-click must place one order, not two
await page.getByRole('button', { name: 'Place order' }).dblclick();
await expect(page.getByTestId('orders')).toHaveCount(1);`,
    },
    { t: "p", x: "The ideas behind them have names in testing, and the [QA glossary](/glossary) explains the ones this site can show with its own examples: [boundary value analysis](/glossary/boundary-value-analysis), the [double-submit bug](/glossary/double-submit-bug) and the [flaky test](/glossary/flaky-test)." },
    { t: "h2", x: "What you have when it is done" },
    {
      t: "ul",
      x: [
        "Automated tests for the critical journeys we agreed.",
        "A CI job that runs them on every push, with a clear pass or fail.",
        "A readable structure, so your team can add tests later without starting over.",
        "A short guide to running and extending them.",
      ],
    },
    { t: "h2", x: "The same approach, in projects you can read" },
    { t: "p", x: "The [Zong Health Scanner](/projects/zong-health-scanner) was built during a QA automation internship at Zong 5G. It loads a page in a real browser with Playwright and runs eight checks, including a visual comparison with an approved baseline screenshot: if more than 0.5% of the page changed, it flags it and saves a difference image showing where. The [QA with Zaka](/projects/qa-with-zaka) case study covers a learning platform that teaches Playwright, Selenium, Python and Appium." },
    { t: "h2", x: "What tests can and cannot do" },
    { t: "p", x: "A test finds the things you thought to test. It is a net with a mesh you choose, and the work is choosing the journeys that matter. Load and performance testing, fixing the bugs the tests find, and native mobile apps are not part of this piece. It is for web apps." },
  ],
  faq: [
    {
      q: "Why Playwright and not another tool?",
      a: "Playwright is the browser-testing tool I work with. It runs real Chromium, Firefox and WebKit browsers and waits for the page to be ready instead of relying on fixed pauses. If your team already uses another tool, say so in your brief and we will talk about it.",
    },
    {
      q: "How many tests will I get?",
      a: "That depends on the journeys we agree. The written scope says which journeys are covered before any work starts, so you know what you are paying for and what is left out.",
    },
    {
      q: "Will the tests run in my own CI?",
      a: "Yes. The tests run in your CI on every push, with a clear pass or fail result.",
    },
    {
      q: "What is a flaky test, and will mine be flaky?",
      a: "A [flaky test](/glossary/flaky-test) passes on one run and fails on the next with no change to the code, so people stop trusting it. The suite is written to be readable, so a flaky test is easy to find and fix, but no one can honestly promise that a test will never be flaky.",
    },
    {
      q: "Can you test my mobile app?",
      a: "Not in this piece: it is for web apps only. Native mobile apps are not included.",
    },
    {
      q: "How long does it take?",
      a: "Typically {time}. I confirm or adjust that once I have read your brief and seen how many journeys are involved.",
    },
  ],
  see: [
    { label: "QA challenge: find six bugs in a made-up checkout", href: "/qa-challenge" },
    { label: "QA glossary", href: "/glossary" },
    { label: "A guide to catching broken links with a test", href: "/guides/what-counts-as-a-broken-link" },
  ],
};

export default page;
