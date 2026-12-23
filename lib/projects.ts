import { SITE_URL } from "@/lib/site";

/* Single source of truth for the featured projects page and the case studies.
   Every claim below comes from the project's own repository or live site. */

export interface Project {
  slug: string;
  title: string;
  kind: string;
  year: string;
  status: string;
  role: string;
  bg: string;

  /* Featured page */
  pitch: string;
  points: string[];
  chips: string[];

  /* Case study */
  summary: string;
  goal: string;
  built: { title: string; text: string }[];
  stack: { group: string; items: string[] }[];
  facts: { value: string; label: string }[];
  outcome: string[];
  note?: string;
  /** Optional: what the work taught, written from what actually happened (shown as "What I learned" when present) */
  learned?: { title: string; text: string }[];

  live?: string;
  repo?: string;
  repoName?: string;
  language?: string;
  shot?: string;
}

const GH = "https://github.com/zaka337";

export const PROJECTS: Project[] = [
  {
    slug: "momcare-solutions",
    title: "MomCare Solutions",
    kind: "Final year project: hospital portal and patient app",
    year: "2026",
    status: "Live",
    role: "Web portal and patient app (team project)",
    bg: "#e9c9c3",
    pitch: "Remote maternal health monitoring for hospitals: a web portal for clinical staff and a mobile app for the mother.",
    points: ["Hospital portal in Next.js with views for each staff role", "Patient app in Flutter, in English and Urdu, for Android and iOS", "Django API with risk grading and timed alerts"],
    chips: ["Next.js", "Flutter", "Django REST", "PostgreSQL"],
    summary:
      "MomCare is my final year project at Air University, built with a small team: a remote maternal health platform for hospitals. A mother wears a band that takes readings, the platform grades each reading as low, medium or high risk with the reason why, and an alert climbs a timed ladder of staff until somebody answers. I built the hospital web portal and the patient mobile app, and worked on the Django backend behind both.",
    goal:
      "Make sure a warning sign between two hospital visits does not wait to be noticed: give clinical staff one place to watch their patients, and give each mother a simple app for her week, her readings and a quick way to get help.",
    built: [
      {
        title: "Hospital web portal",
        text: "A Next.js and React site with a marketing part and one signed-in portal at /dashboard. The same page shows different views depending on who signed in: hospital admin, provider, nurse or care manager. It is a client of the Django API only; the site has no database of its own.",
      },
      {
        title: "Sign-in that survives a reload without keeping a token on disk",
        text: "The access token is held in memory only and the refresh token lives in an HttpOnly cookie that JavaScript never reads, so a reload or a new tab restores the session from the cookie. A request that gets a 401 refreshes once and retries, and the portal signs out after 30 minutes of inactivity.",
      },
      {
        title: "Registration that is an application",
        text: "A hospital applies at /register and cannot sign in until a platform admin approves it. Clinical staff never sign themselves up: a hospital admin invites them and they set their own password from a link.",
      },
      {
        title: "Patient mobile app",
        text: "A Flutter app for one woman: her pregnancy week, her readings, her risk, her appointments and a nearby-care map. It runs on Android and iOS, in English and Urdu (right-to-left included), with Riverpod for state, go_router for navigation and the sign-in token in secure storage.",
      },
      {
        title: "The API behind both",
        text: "A multi-tenant Django REST API with PostgreSQL, where many hospitals share one deployment and each hospital's data stays separate. It covers hospital registration with a review step, six roles, staff invitations, patients and pregnancy tracking, vitals from devices, a rules-based risk engine and alerts with a three-level escalation ladder. I contributed to this part together with a teammate who owns most of it.",
      },
    ],
    stack: [
      { group: "Web portal", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "TanStack Query", "Vitest"] },
      { group: "Patient app", items: ["Flutter", "Dart", "Riverpod", "go_router", "Firebase Cloud Messaging"] },
      { group: "Backend", items: ["Django REST Framework", "PostgreSQL", "Celery", "Redis"] },
      { group: "Hosting", items: ["Vercel", "Railway"] },
    ],
    facts: [
      { value: "2", label: "apps: hospital portal and patient app" },
      { value: "6", label: "user roles in the platform" },
      { value: "3", label: "levels in the alert ladder" },
      { value: "2", label: "languages in the patient app" },
    ],
    outcome: [
      "The hospital portal and the API are live at momcare.solutions and api.momcare.solutions.",
      "The patient app runs on Android and iOS; its source is in a private repository.",
      "A team project: the backend and the patient app are shared with teammates.",
    ],
    note: "A student project, not a medical device. The risk rules still need review by a practising obstetrician before any real clinical use, and the machine learning model is not connected to the live risk engine yet.",
    live: "https://momcare.solutions",
    repo: "https://github.com/MomCare-AI/momcare_web",
    repoName: "momcare_web",
    language: "TypeScript",
    shot: "/projects/momcare-solutions.jpg",
  },
  {
    slug: "qa-with-zaka",
    title: "QA with Zaka",
    kind: "QA automation learning platform",
    year: "2026",
    status: "Live",
    role: "Design and full-stack development",
    bg: "#d4c9b0",
    pitch: "A full-stack learning platform for QA automation, built and shipped end to end.",
    points: ["4 courses, 24 modules, 80 lessons", "Stripe payments and protected lessons", "AI assistant, admin tools and CI"],
    chips: ["React", "TypeScript", "Vite", "Supabase", "Stripe"],
    summary:
      "QA with Zaka teaches QA automation through four structured courses: Python, Selenium, Playwright and Appium. Students sign up, work through lessons in a distraction-free player, track their progress and unlock the full courses with a paid plan.",
    goal:
      "Give people one place to learn QA automation from start to finish: structured courses, progress they can see, and a clear path from a free first module to full access.",
    built: [
      {
        title: "Courses and content",
        text: "Four courses covering 24 modules and 80 lessons. Course content is authored as JSON and loaded into the platform through an import tool, so adding a course does not need a code change.",
      },
      {
        title: "Student experience",
        text: "A dashboard with live progress bars, a \"Cinema Mode\" course player for distraction-free lessons, account settings and a full sign-up, login and password-reset flow.",
      },
      {
        title: "Payments and protected content",
        text: "Stripe Checkout runs through Supabase Edge Functions. A webhook verifies Stripe's signature and, once a payment succeeds, sets the student's plan (lifetime or monthly) and enrols them. The paywall is enforced in the database, not just the interface: a database view hides paid lesson content from anyone without access, so it cannot be bypassed by calling the API directly. Videos are served through signed links that expire after 15 minutes.",
      },
      {
        title: "Admin tools",
        text: "An admin dashboard to manage students and enrolments and to import new courses, backed by an audit log of admin actions.",
      },
      {
        title: "AI assistant",
        text: "A built-in chat assistant, served by an Edge Function and a hosted language model, that knows the site and the course catalogue and helps students find their way around.",
      },
      {
        title: "Quality checks",
        text: "Linting, unit tests and a production build run automatically on every push through GitHub Actions.",
      },
    ],
    stack: [
      { group: "Frontend", items: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "GSAP", "Framer Motion", "React Router"] },
      { group: "Backend", items: ["Supabase (Auth, Postgres, Edge Functions)"] },
      { group: "Payments", items: ["Stripe Checkout and webhooks"] },
      { group: "AI", items: ["Groq-hosted language model"] },
      { group: "Quality and hosting", items: ["Vitest", "ESLint", "GitHub Actions", "Vercel"] },
    ],
    facts: [
      { value: "4", label: "courses" },
      { value: "24", label: "modules" },
      { value: "80", label: "lessons" },
      { value: "4", label: "serverless functions" },
    ],
    outcome: [
      "Live in production on Vercel.",
      "Every course opens with a free first module; the rest unlocks with a paid plan, enforced in the database.",
      "Lint, tests and build run on every push, so changes are checked before they ship.",
    ],
    live: "https://qa-with-zaka-4pc9.vercel.app/",
    repo: `${GH}/QA_with_ZAKA`,
    repoName: "QA_with_ZAKA",
    language: "TypeScript",
    shot: "/projects/qa-with-zaka.jpg",
  },
  {
    slug: "zong-health-scanner",
    title: "Zong Health Scanner",
    kind: "QA automation tool",
    year: "2026",
    status: "Internship project",
    role: "Design and development",
    bg: "#b0c9d4",
    pitch: "A website health scanner, built during my QA Automation internship at Zong 5G.",
    points: ["8 checks per scan, one emailed report", "Visual regression against an approved baseline", "Runs from a no-code n8n form"],
    chips: ["Python", "Flask", "Playwright", "axe-core", "Docker", "n8n"],
    summary:
      "A website health scanner built during my QA Automation internship at Zong 5G. Give it a URL and it loads the page in a real browser, then runs eight checks: visual changes, broken links, console errors, load time, SEO basics, security headers, mobile layout and accessibility. The results come back as one emailed report.",
    goal:
      "Catch problems on staging sites before users do, without someone checking every page by hand: pages that changed visually, links that no longer work, slow loads, weak SEO, missing security headers, mobile overflow and accessibility issues.",
    built: [
      {
        title: "Scanner engine",
        text: "A headless browser driven by Playwright loads each page, takes screenshots and inspects it, so the checks run against what a real user would see.",
      },
      {
        title: "Visual regression",
        text: "Each scan is compared with an approved baseline screenshot pixel by pixel. If more than 0.5% of the page changed, the scan flags it and saves a difference image showing exactly where.",
      },
      {
        title: "Links, SEO and security headers",
        text: "Links on the page are checked, with known bot-blocking sites such as LinkedIn handled so they do not raise false alarms. SEO signals are read from the page (title, meta description, a single h1, canonical link, Open Graph title and robots), and six security headers are verified: Content-Security-Policy, Strict-Transport-Security, X-Frame-Options, X-Content-Type-Options, Referrer-Policy and Permissions-Policy.",
      },
      {
        title: "Performance, mobile and accessibility",
        text: "Each scan records console errors and how long the page takes to become ready and to finish loading. It reloads the page at a 375px phone width to catch horizontal overflow, and runs axe-core to collect accessibility violations, rated by impact.",
      },
      {
        title: "API and dashboard",
        text: "A Flask API with endpoints to run a scan, approve a new baseline and list reports, which can be protected with an API key, plus a small web dashboard and a health endpoint. Results get a severity rating and go out as an HTML email report.",
      },
      {
        title: "Automation with n8n",
        text: "An n8n workflow starts with a form and calls the scanner API, so non-developers can run a scan without touching code.",
      },
      {
        title: "Packaging and documentation",
        text: "The scanner ships as a Docker image built on the official Playwright image and served by Gunicorn, so it runs the same everywhere. A slide deck and a product document sit alongside the code.",
      },
    ],
    stack: [
      { group: "Scanner", items: ["Python", "Playwright", "axe-core", "Pillow", "NumPy"] },
      { group: "API", items: ["Flask", "Gunicorn"] },
      { group: "Automation", items: ["n8n"] },
      { group: "Packaging", items: ["Docker"] },
    ],
    facts: [
      { value: "8", label: "checks per scan" },
      { value: "6", label: "security headers" },
      { value: "0.5%", label: "visual change threshold" },
    ],
    outcome: [
      "Packaged as a Docker image that runs the same on any machine.",
      "Can be triggered from a no-code n8n form by people who do not write code.",
      "Documented with a slide deck and a product document.",
    ],
    repo: `${GH}/Zong-health-scanner`,
    repoName: "Zong-health-scanner",
    language: "JavaScript",
  },
  {
    slug: "momcare-ai",
    title: "MomCare AI",
    kind: "Machine learning API",
    year: "2026",
    status: "Prototype",
    role: "Model training and API",
    bg: "#d4b0c9",
    pitch: "A machine-learning backend that predicts maternal health risk.",
    points: ["Random Forest model on 17 inputs", "Low, mid or high risk with confidence scores", "FastAPI with validated requests"],
    chips: ["Python", "FastAPI", "scikit-learn"],
    summary:
      "The backend for MomCare AI: a FastAPI service that takes a patient's vitals, lifestyle and background details and predicts maternal health risk as low, mid or high, with a confidence score for each class.",
    goal:
      "Turn a set of everyday health and lifestyle measurements into an early risk signal that a maternal-care app can show.",
    built: [
      {
        title: "The model",
        text: "A Random Forest classifier with 200 trees and balanced class weights, trained on a dataset of about 1,000 records using a stratified 80/20 train and test split.",
      },
      {
        title: "17 input features",
        text: "Vitals (age, blood pressure, blood sugar, body temperature, heart rate), lifestyle (sleep, physical activity, stress), nutrition (diet quality and adherence, hemoglobin, iron and folic supplements) and background (education, income, urban or rural).",
      },
      {
        title: "Preprocessing",
        text: "Categorical answers such as income level or diet adherence are mapped to ordered numbers, and the three risk labels are encoded for training and decoded back for the response.",
      },
      {
        title: "Prediction API",
        text: "A FastAPI endpoint, POST /predict, validates every field with typed models and returns clear error messages for bad input. It responds with the predicted risk level and a confidence percentage for each class, and allows cross-origin requests so a frontend can call it.",
      },
      {
        title: "Model packaging",
        text: "The trained model and label encoder are saved with joblib and loaded once when the service starts.",
      },
    ],
    stack: [
      { group: "Machine learning", items: ["Python", "scikit-learn (Random Forest)", "pandas", "NumPy", "joblib"] },
      { group: "API", items: ["FastAPI", "Pydantic", "Gunicorn"] },
    ],
    facts: [
      { value: "17", label: "input features" },
      { value: "3", label: "risk classes" },
      { value: "200", label: "trees in the forest" },
      { value: "~1,000", label: "records in the dataset" },
    ],
    outcome: [
      "A working prediction API with a clearly defined request and response.",
      "Model and encoder ship with the backend, ready for an app to call.",
    ],
    note: "A prototype for demonstration. It is not a medical device and its predictions are not medical advice.",
    repo: `${GH}/momcare-ai-backend`,
    repoName: "momcare-ai-backend",
    language: "Python",
  },
  {
    slug: "glamourhub",
    title: "GlamourHub",
    kind: "E-commerce web app",
    year: "2024",
    status: "Live",
    role: "Design and development",
    bg: "#c9d4b0",
    pitch: "A premium e-commerce web app for the Pakistani market.",
    points: ["Makeup, dressing and jewelry collections", "Cart and account", "Live on Netlify"],
    chips: ["Vite", "JavaScript", "Netlify"],
    summary:
      "GlamourHub is a premium e-commerce web app for the Pakistani market, with separate collections for makeup, dressing and jewelry, a shopping cart, an account area and a rotating featured-collection hero.",
    goal:
      "A fashion and beauty storefront that feels premium, is quick to browse, and lets shoppers move from a featured collection to their cart in a few clicks.",
    built: [
      {
        title: "Storefront",
        text: "A home page with a rotating hero that showcases the latest collection, plus dedicated pages for Makeup, Dressing and Jewelry and an About page.",
      },
      {
        title: "Cart and account",
        text: "A cart with a live item count in the header and an account entry point, so shopping and sign-in are one tap away.",
      },
      {
        title: "Design",
        text: "A clean, premium look with soft gradients and generous spacing.",
      },
      {
        title: "Deployment",
        text: "Built with Vite and deployed on Netlify.",
      },
    ],
    stack: [
      { group: "Frontend", items: ["Vite", "JavaScript", "CSS"] },
      { group: "Hosting", items: ["Netlify"] },
    ],
    facts: [
      { value: "5", label: "pages" },
      { value: "3", label: "product collections" },
    ],
    outcome: [
      "Live and public on Netlify.",
      "Three product collections, a cart and an account entry point.",
    ],
    live: "https://glamourhubpk.netlify.app/",
    shot: "/projects/glamourhub.jpg",
  },
  {
    slug: "bazaarbox",
    title: "BazaarBox",
    kind: "Mobile e-commerce app",
    year: "2024",
    status: "Source on GitHub",
    role: "Design and development",
    bg: "#d4d0b0",
    pitch: "A cross-platform e-commerce app built in Flutter.",
    points: ["Firebase sign-in, including Google", "Cart, checkout and order confirmation", "Store registration and dashboard"],
    chips: ["Flutter", "Dart", "Firebase", "Riverpod"],
    summary:
      "A complete e-commerce app built with Flutter. Shoppers browse products, add them to a cart and check out, and store owners can register a store and manage it from a dashboard. Sign-in and data sync run on Firebase.",
    goal:
      "One mobile codebase that covers the whole shopping journey for customers and gives sellers a place to run their own store.",
    built: [
      {
        title: "Shopping flow",
        text: "Landing, home and category screens lead into product details, a cart, checkout and an order confirmation screen.",
      },
      {
        title: "Accounts",
        text: "Sign-up and login with Firebase Authentication, including Google sign-in, and a settings screen.",
      },
      {
        title: "Stores",
        text: "Store registration and a store dashboard, so sellers can set up and manage a shop inside the same app.",
      },
      {
        title: "Data and state",
        text: "Products and stores are saved in Firebase Realtime Database, which the app reads and writes over its REST API, and Riverpod providers manage authentication, cart, products and stores.",
      },
    ],
    stack: [
      { group: "App", items: ["Flutter", "Dart", "Riverpod"] },
      { group: "Backend", items: ["Firebase Authentication", "Firebase Realtime Database", "Google Sign-In"] },
    ],
    facts: [
      { value: "13", label: "screens" },
      { value: "4", label: "state providers" },
    ],
    outcome: [
      "The shopping flow from landing page to an order confirmation screen.",
      "Seller tools in the same app: store registration and a dashboard.",
    ],
    note: "Checkout is a demo: it ends on a confirmation screen, no payment is taken and the order is not saved.",
    repo: `${GH}/ECOMMERCE-PLATFORM`,
    repoName: "ECOMMERCE-PLATFORM",
    language: "Dart",
  },
  {
    slug: "portfolio",
    title: "This Portfolio",
    kind: "3D interactive portfolio",
    year: "2026",
    status: "Live",
    role: "Design and development",
    bg: "#c4b0d4",
    pitch: "The 3D portfolio you are standing inside.",
    points: ["Cursor-tracking WebGL avatar", "Scroll-driven About and Projects pages", "A working Nokia 3310 contact page"],
    chips: ["Next.js", "React", "Three.js", "TypeScript"],
    summary:
      "This portfolio. A rigged 3D avatar follows your cursor, five labelled cursors build the home screen in front of you, the contact page is a working Nokia 3310, and a camera feature draws your portrait in ink without your picture ever leaving your device.",
    goal:
      "A portfolio that shows the work by being the work: real-time 3D, careful motion and interaction details, while staying fast, accessible, private and easy to find in search.",
    built: [
      {
        title: "3D avatar",
        text: "A rigged avatar rendered with React Three Fiber. The head tracks the cursor, breathes and drifts while idle, nods when clicked, and the lighting and materials are tuned so it looks like a person rather than a flat model.",
      },
      {
        title: "The intro",
        text: "On a first visit five labelled cursors (Next.js, React, TypeScript, Three.js, CSS) build the home screen and draw the avatar's head in ink before the real 3D head fades in. It starts only once the head has finished building. A click, key press or scroll skips it, and it never plays for people who prefer less motion. Its soundtrack is synthesised in the browser and stays off until you tap for sound.",
      },
      {
        title: "Get drawn",
        text: "Your camera or a photo is read by a face tracker running inside the page, and the same five cursors draw it in ink onto a card you can save or share. The camera switches off the moment the picture is taken, and nothing is uploaded or stored.",
      },
      {
        title: "Scroll stories",
        text: "The About and Projects pages are pinned, scroll-driven chapters. A small engine eases scroll progress into CSS variables every frame, so motion glides and stays on the compositor.",
      },
      {
        title: "Contact",
        text: "A working Nokia 3310 with a menu and multi-tap messaging, and a project brief builder that composes a ready-to-send email.",
      },
      {
        title: "Tools and a game",
        text: "A website health check, a job-fit checker, a call-time helper, a project estimator, a QA challenge and a playable 3D racing game, all on the same site.",
      },
      {
        title: "Performance, search and offline",
        text: "Compressed model and screenshots, a loading screen, structured data, a sitemap, a case study for each project, and an installable offline version of the whole site.",
      },
    ],
    stack: [
      { group: "Framework", items: ["Next.js", "React 19", "TypeScript"] },
      { group: "3D", items: ["Three.js", "React Three Fiber"] },
      { group: "Face tracking", items: ["MediaPipe (runs in the browser)"] },
      { group: "Sound", items: ["Web Audio (no audio files)"] },
      { group: "Hosting", items: ["Vercel"] },
    ],
    facts: [
      { value: "5", label: "cursors that build the home screen" },
      { value: "0", label: "pictures uploaded by Get drawn" },
      { value: "0", label: "audio files: every sound is synthesised" },
      { value: "6", label: "case studies" },
    ],
    outcome: [
      "Live on Vercel.",
      "Structured data and a sitemap in place for search engines.",
      "Installable as an offline app.",
      "The intro and the portrait drawing turn their animation off for people who prefer reduced motion.",
    ],
    learned: [
      {
        title: "Wait for the slow part before animating",
        text: "The 3D head freezes the page in waves while it builds. An intro that started at the same time dropped frames, so it now waits for the head to be ready. Measured on a laptop's integrated graphics, the slowest frame during the intro went from over 400 ms to under 30 ms.",
      },
      {
        title: "Check what leaves the device",
        text: "The face tracker's own library tried to send anonymous usage reports to Google. A browser test that logs every network request caught it. The page now blocks it, and the site's security policy blocks it as well, so nothing from the camera feature leaves the visitor's device.",
      },
      {
        title: "Browsers decide when sound can start",
        text: "Audio can only start after a tap, and the intro starts by itself. Instead of fighting that, the intro offers a small \"Tap for sound\" button and stays silent until it is pressed.",
      },
      {
        title: "Browser tests find what you cannot see",
        text: "Running the portrait feature in a real browser found three bugs before any visitor did: Escape did nothing after clicking a blank part of the sheet, a progress ring was the wrong shape, and a drawing ran past the edge of its card.",
      },
    ],
    live: SITE_URL,
    repo: `${GH}/zaka-portfolio`,
    repoName: "zaka-portfolio",
    language: "TypeScript",
    shot: "/projects/portfolio.jpg",
  },
];

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

/* Search-result descriptions for the case studies (about 150 characters each; the long summary stays on the page). */
export const PROJECT_META: Record<string, string> = {
  "qa-with-zaka": "QA with Zaka: a QA automation learning platform by Zaka Ullah Waheed. Four courses (Python, Selenium, Playwright, Appium), a dashboard and an AI helper.",
  "zong-health-scanner": "Case study: a website health scanner built at Zong 5G. It loads a page in a real browser, runs eight checks and emails one report. By Zaka Ullah Waheed.",
  "momcare-solutions": "Case study: MomCare Solutions, my final year project: a hospital web portal in Next.js and a Flutter patient app for remote maternal health monitoring.",
  "momcare-ai": "Case study: MomCare AI, a FastAPI backend that predicts maternal health risk (low, mid or high) from a patient's vitals. Built by Zaka Ullah Waheed.",
  glamourhub: "Case study: GlamourHub, a premium e-commerce web app for the Pakistani market with makeup, dressing and jewelry collections. By Zaka Ullah Waheed.",
  bazaarbox: "Case study: BazaarBox, a Flutter e-commerce app with a cart, checkout and a store-owner dashboard, running on Firebase. Built by Zaka Ullah Waheed.",
  portfolio: "Case study: this 3D portfolio. A rigged avatar that follows your cursor, scroll stories, a working Nokia 3310 contact page and a racing game.",
};
