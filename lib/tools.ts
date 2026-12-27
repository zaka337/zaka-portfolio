import { LLMCHECK, SITEPULSE } from "@/lib/sitepulseLinks";

/* Everything a visitor can use or open on the portfolio, in one list: the source for the /tools page (the hub, so nobody has
   to know an address), for its structured data and for its tests. When a new tool or page is added to the site, add it here
   and it is findable. Keep the blurbs as plain and exact as the pages themselves.

   `tags` are short facts shown on the card ("FREE", "10 SECONDS"). A card that is not published yet says so and links
   to the page that does exist. */

export interface HubItem {
  id: string;
  title: string;
  blurb: string;
  href: string;
  tags: string[];
}

export interface HubGroup {
  id: string;
  title: string;
  lead: string;
  items: HubItem[];
}

const soon = (published: boolean) => (published ? "OPEN SOURCE" : "OPEN SOURCE, BEING PUBLISHED");
// The source is public once it is on GitHub, even before the npm package exists (sitepulse is in that state).
const sitepulseOpen = SITEPULSE.onGitHub || SITEPULSE.published;

export const HUB: HubGroup[] = [
  {
    id: "tools",
    title: "Free tools",
    lead: "Use them now. Nothing to install, no account, nothing stored.",
    items: [
      { id: "site-check", title: "Website health check", blurb: "Paste an address and get a score and a fix for 36 checks of security, SEO, speed, accessibility and links.", href: "/tools/site-check", tags: ["FREE", "ABOUT 10 SECONDS"] },
      { id: "site-solar", title: "Website solar system", blurb: "The same health check as a live 3D solar system: type an address, watch a scanner satellite check it, and see a storm on every planet that has a problem.", href: "/tools/site-solar", tags: ["FREE", "3D", "ABOUT 10 SECONDS"] },
      { id: "fit", title: "Job-fit check", blurb: "Paste a job description and see how my skills match it, and where they do not.", href: "/hire#fit", tags: ["FREE", "RUNS IN YOUR BROWSER"] },
      { id: "call", title: "Find a call time", blurb: "See the hours we are both working in your own time zone, and send a call request.", href: "/hire#call", tags: ["FREE"] },
      { id: "estimate", title: "Project estimate", blurb: "Say what you need and how big it is, and get a rough timeline.", href: "/hire#estimate", tags: ["FREE", "TIMELINE, NOT A PRICE"] },
      { id: "qa", title: "QA challenge", blurb: "Six bugs are hidden in a made-up checkout. Find them, then see the Playwright check that would catch each one.", href: "/qa-challenge", tags: ["A GAME FOR TESTERS"] },
      { id: "portrait", title: "Get drawn", blurb: "Five cursors draw your portrait in ink, live, and you can save it as a card. Your camera or photo stays on your device: nothing is uploaded.", href: "/?portrait", tags: ["FREE", "STAYS ON YOUR DEVICE"] },
    ],
  },
  {
    id: "open-source",
    title: "Open source, made by me",
    lead: sitepulseOpen && LLMCHECK.published
      ? "Tools I wrote and use, with the source on GitHub."
      : "Tools I wrote and use. The code is being published; the pages explain what each one does.",
    items: [
      { id: "sitepulse", title: "sitepulse", blurb: "The scanner behind the health check: a command line, an MCP server so an AI assistant can use it, and a library.", href: sitepulseOpen ? SITEPULSE.repo : "/tools/site-check", tags: [soon(sitepulseOpen), "TYPESCRIPT"] },
      { id: "llmcheck", title: "llmcheck", blurb: "Test an AI feature in CI: YAML test cases, repeated runs that catch flaky answers, a pass rate you choose, and JUnit reports.", href: "/tools/llmcheck", tags: [soon(LLMCHECK.published), "PYTHON"] },
    ],
  },
  {
    id: "work",
    title: "Work with me",
    lead: "Fixed-scope pieces of work, the hiring tools, and the quickest way to reach me.",
    items: [
      { id: "services", title: "Services", blurb: "Five fixed-scope offers, each with a written scope and timeline before any work starts.", href: "/services", tags: ["AUDIT", "TESTS", "WEBSITE", "AUTOMATION", "AI QUALITY"] },
      { id: "hire", title: "Hire me", blurb: "The job-fit check, the call helper and the estimator together, with my current availability.", href: "/hire", tags: ["ALSO IN URDU"] },
      { id: "brief", title: "Send a project brief", blurb: "Tell me what you need in a short form. It sends me your brief, or opens your mail app if sending is not possible.", href: "/contact-me", tags: ["A SHORT FORM"] },
      { id: "phone", title: "Contact, on a phone", blurb: "Pick up a Nokia, an iPhone, a Pixel or a Nothing phone, each a small working one, and reach me by email, WhatsApp, LinkedIn, GitHub or Instagram.", href: "/contact", tags: ["SNAKE ON THE NOKIA"] },
      { id: "resume", title: "Resume", blurb: "Printable, with a PDF to download.", href: "/resume", tags: ["PDF"] },
    ],
  },
  {
    id: "explore",
    title: "Look around",
    lead: "The rest of the portfolio.",
    items: [
      { id: "projects", title: "Projects", blurb: "Six featured projects, each with a case study of what was built and how.", href: "/projects", tags: ["CASE STUDIES"] },
      { id: "all-projects", title: "All repositories", blurb: "Every public GitHub repository in a 3D carousel.", href: "/projects/all", tags: ["3D"] },
      { id: "tesseract", title: "Tesseract: projects in 4D", blurb: "The projects, plus About and Contact, as the eight cells of a four-dimensional cube. Drag to turn it, pick a cell to open it.", href: "/labs/tesseract", tags: ["PROTOTYPE", "3D"] },
      { id: "boutique", title: "Satti Dior: a walkable perfume boutique", blurb: "A made-up luxury perfume shop you can walk through in 3D. Pick up ten invented fragrances, read their notes and fill a demo bag. Nothing is for sale.", href: "/labs/boutique", tags: ["DEMO", "3D", "HAS SOUND"] },
      { id: "guides", title: "Website health check guides", blurb: "What each of the 36 checks means, how it is scored and how to fix it, with the exact rules the scanner uses.", href: "/guides", tags: ["TO READ", "FREE"] },
      { id: "glossary", title: "QA glossary", blurb: "Testing terms explained with real examples from the QA challenge, the Zong scanner and llmcheck.", href: "/glossary", tags: ["TO READ", "FREE"] },
      { id: "about", title: "About", blurb: "My story, toolkit and journey from first HTML to production apps.", href: "/about", tags: [] },
      { id: "certificates", title: "Certificates and internships", blurb: "Courses, internship letters and recognition, each with who issued it, when, and a link to check it.", href: "/certificates", tags: ["WITH PROOF"] },
      { id: "tldr", title: "The short version", blurb: "What I do, three projects worth opening, and how to work with me, on one screen.", href: "/tldr", tags: ["THIRTY SECONDS", "ALSO IN URDU"] },
      { id: "mini-mayhem", title: "MINI MAYHEM", blurb: "A playable 3D racing game in the browser. Four tiny cars, giant cartoon heads, one island.", href: "/mini-mayhem", tags: ["FREE GAME"] },
      { id: "racer", title: "Satti Racer: Islamabad", blurb: "A 3D race through the real street map of Islamabad, past the Centaurus and the metro stations, by day or night. A mountain valley is the second map. Keyboard or touch.", href: "/labs/racer", tags: ["FREE GAME", "3D", "HAS SOUND"] },
      { id: "privacy", title: "Privacy", blurb: "What this site keeps on your device, what it measures, and what happens to a message you send, in plain words.", href: "/privacy", tags: [] },
    ],
  },
];

export const HUB_COUNT = HUB.reduce((n, g) => n + g.items.length, 0);

/** The short line the home page shows beside its entry to the hub */
export const HUB_TEASER = "FREE TOOLS & SERVICES";
