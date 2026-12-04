import type { Term } from "../types";

const term: Term = {
  slug: "visual-regression-testing",
  term: "Visual regression testing",
  title: "Visual Regression Testing: Baselines, Diffs and Thresholds",
  description: "Visual regression testing compares a screenshot with an approved baseline and fails if too much changed. How the Zong scanner does it, and a Playwright test.",
  h1: "Visual regression testing",
  lead: "Visual regression testing compares a screenshot of a page with an approved earlier screenshot, the baseline, and fails when too much of it has changed. The Zong Health Scanner works this way: if more than 0.5% of the page changed, it flags it and saves a difference image that shows exactly where.",
  blocks: [
    { t: "h2", x: "How it works" },
    {
      t: "ol",
      x: [
        "**Take a screenshot** of a page in a known state, and approve it as the baseline.",
        "**On every later run, take a new one** in the same conditions and compare the two pixel by pixel.",
        "**If the changed part is bigger than a threshold,** the test fails, and a difference image is saved with the changed pixels marked.",
        "**If the change was meant,** approve a new baseline. If it was not, fix the page.",
      ],
    },
    { t: "p", x: "It catches what a normal test cannot. A page can still do everything it should and look broken: a button pushed off the screen, text overlapping, a missing image, a layout that falls apart at the width of a phone. It is a kind of [regression testing](/glossary/regression-testing) for the look of a page." },
    { t: "h2", x: "The scanner as an example" },
    { t: "p", x: "The [Zong Health Scanner](/projects/zong-health-scanner) was built during a QA automation internship. Each scan is compared with an approved baseline screenshot, pixel by pixel. The threshold is 0.5% of the page. Above it the scan flags the change and saves a difference image. The scanner's interface can also approve a new baseline, which is step four above, done on purpose." },
    { t: "h2", x: "Why there is a threshold" },
    { t: "p", x: "A threshold of zero would fail on differences that are not bugs: how text is smoothed can change a few pixels even on a page that is the same. Too low a threshold gives false alarms, and people stop believing the test. Too high a threshold misses real changes. The Zong scanner uses 0.5%, and the right number for your page is found by looking at what the harmless differences look like." },
    { t: "h2", x: "The same idea in Playwright" },
    { t: "p", x: "Playwright has the idea built in. The first run saves the baseline next to the test, and every later run compares with it. The allowed difference is set as a share of the pixels, so 0.5% is `0.005`:" },
    {
      t: "code",
      cap: "A visual check in Playwright",
      x: `await expect(page).toHaveScreenshot("services.png", {
  maxDiffPixelRatio: 0.005,   // up to 0.5% of the pixels may differ
  animations: "disabled",     // freeze animations so they do not cause false alarms
  mask: [page.getByTestId("clock")],   // leave out something that always changes
});`,
    },
    { t: "h2", x: "Why visual tests turn flaky" },
    { t: "p", x: "A screenshot test fails when the page differs for a reason that is not a bug: an animation caught half way, a date or time on the page, an advert, a font that loads late, or a different machine drawing text slightly differently. The cure is the same as for any [flaky test](/glossary/flaky-test): remove the cause. Freeze the animation, mask the part that changes, wait until the fonts are in, and always take baselines on the same kind of machine that runs the checks." },
  ],
  faq: [
    {
      q: "What is a baseline?",
      a: "The approved screenshot that later ones are compared with. It is the answer to \"what should this page look like\", so it needs to be approved by a person, not just saved.",
    },
    {
      q: "Does a failing visual test always mean a bug?",
      a: "No. It means the page changed. Sometimes the change was meant, such as a new design, and the baseline just needs to be approved again. The test cannot tell the two apart; a person decides.",
    },
    {
      q: "Do I have to save the screenshots in the repository?",
      a: "Playwright saves them in a folder next to the test, and most teams keep them in the repository so a change to a baseline is reviewed like any other change.",
    },
  ],
  sources: [
    { label: "Playwright: visual comparisons", href: "https://playwright.dev/docs/test-snapshots" },
  ],
  see: [
    { label: "Zong Health Scanner: case study of a scanner with a visual check", href: "/projects/zong-health-scanner" },
    { label: "Automated tests for your web app, run on every push", href: "/services/playwright-test-automation" },
  ],
};

export default term;
