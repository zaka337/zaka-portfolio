import { SITE_URL, SOCIAL } from "@/lib/site";

/* Resume content. Facts come from the About page, the project repositories and the
   live sites. Anything not known (exact dates, grades) is left out. The numbers on the open-source
   projects (checks, tests) were counted from the repositories on 2026-12-06: change them when the
   projects change. Certifications and recognition use the same facts and wording rules as
   lib/certificates.ts, which is the source of truth (every entry there is backed by a real document). */

export const RESUME_PDF = "/Zaka-Ullah-Waheed-Resume.pdf";

export const resume = {
  name: "Zaka Ullah Waheed",
  title: "Full-Stack, Machine Learning and Mobile Developer",
  location: "Islamabad, Pakistan",
  contact: [
    { label: "zakas2379@gmail.com", href: `mailto:${SOCIAL.email}` },
    { label: "linkedin.com/in/zaka-ullah-waheed-80380832a", href: SOCIAL.linkedin },
    { label: "github.com/zaka337", href: SOCIAL.github },
    { label: SITE_URL.replace(/^https?:\/\//, ""), href: SITE_URL },
  ],

  summary:
    "Full-stack developer who designs, builds and ships web platforms end to end: React frontends, backend APIs, database integration and production deployment. Also trains and serves machine learning models in Python and builds mobile apps in Flutter. Brings a QA mindset to everything built, with reliability baked in from the start. Currently deepening Next.js, AI-assisted development and n8n workflow automation. Open to remote work.",

  experience: [
    {
      role: "QA Automation Intern",
      org: "Zong 5G",
      period: "2026",
      bullets: [
        "Built a website health scanner (Python, Flask, Playwright) that runs eight checks per scan: visual regression against an approved baseline, broken links, console errors, load time, SEO basics, six security headers, mobile layout and accessibility (axe-core).",
        "Packaged it as a Docker image and connected it to an n8n form, so non-developers can trigger a scan and receive an emailed report.",
        "Documented the tool with a slide deck and a product document.",
      ],
    },
    {
      role: "Frontend Developer Intern",
      org: "Apexify Technologies",
      period: "2025",
      bullets: [
        "Built production-ready React interfaces.",
        "Deepened Next.js for production-scale work and sharpened full-stack integration skills.",
      ],
    },
  ],

  projects: [
    {
      name: "MomCare Solutions",
      meta: "Final year project: Next.js, Flutter, Django REST",
      link: "momcare.solutions",
      bullets: [
        "Remote maternal health monitoring for hospitals, built with a team: readings are graded low, medium or high risk and alerts climb a timed ladder of staff. Built the hospital web portal in Next.js, React and TypeScript, with views that change by role and sign-in that keeps its token in memory with a refresh cookie.",
        "Built the patient mobile app in Flutter and Riverpod for Android and iOS, in English and Urdu, and contributed to the multi-tenant Django REST API and PostgreSQL backend. Live in production.",
      ],
    },
    {
      name: "QA with Zaka",
      meta: "React, TypeScript, Vite, Supabase, Stripe",
      link: "qa-with-zaka-4pc9.vercel.app",
      bullets: [
        "QA automation learning platform with 4 courses (24 modules, 80 lessons), a student dashboard with progress tracking and an admin dashboard.",
        "Stripe Checkout and webhooks through Supabase Edge Functions; paywall enforced in the database, with signed, expiring video links.",
        "AI assistant for students; lint, tests and build run on every push with GitHub Actions.",
      ],
    },
    {
      name: "MomCare AI",
      meta: "Python, FastAPI, scikit-learn, pandas",
      link: "github.com/zaka337/momcare-ai-backend",
      bullets: [
        "Trained a Random Forest classifier on 17 health, lifestyle and background features to predict maternal health risk as low, mid or high.",
        "Served it through a validated FastAPI endpoint that returns a confidence score for each class.",
      ],
    },
    {
      name: "BazaarBox",
      meta: "Flutter, Dart, Firebase, Riverpod",
      link: "github.com/zaka337/ECOMMERCE-PLATFORM",
      bullets: [
        "Cross-platform e-commerce app: product browsing, cart, checkout and order confirmation, with Firebase and Google sign-in.",
        "Store registration and a seller dashboard in the same app.",
      ],
    },
    {
      name: "sitepulse",
      meta: "TypeScript, Node.js, MCP",
      link: "github.com/zaka337/sitepulse",
      bullets: [
        "Open-source website health scanner on npm and in the official MCP registry: 36 checks for security, SEO, performance, accessibility and links, with a score from 0 to 100 and a fix for each finding.",
        "Runs as a command line, an MCP server for AI assistants and a library. Guarded against being aimed at internal networks: it refuses private addresses and re-checks every redirect. 459 tests, CI on Linux and Windows.",
        "Post-quantum check: sends a hand-built TLS 1.3 hello and reads which key exchange the server picks, to report whether it is the post-quantum hybrid X25519MLKEM768. Its answers matched Chrome's on all 25 sites compared.",
      ],
    },
    {
      name: "llmcheck",
      meta: "Python, pytest, YAML",
      link: "github.com/zaka337/llmcheck",
      bullets: [
        "Open-source test runner for AI features: write cases in YAML, run them against any OpenAI-compatible endpoint, repeat every prompt so flaky answers show up, and require a pass rate you choose.",
        "14 deterministic checks plus a judge check that asks a second model, request errors kept apart from wrong answers, and text, Markdown, JSON and JUnit reports for CI. 169 tests, with CI on Linux and Windows.",
      ],
    },
    {
      name: "GlamourHub",
      meta: "Vite, Netlify",
      link: "glamourhubpk.netlify.app",
      bullets: [
        "Premium e-commerce storefront for the Pakistani market with makeup, dressing and jewelry collections, a cart and an account entry point.",
      ],
    },
    {
      name: "This portfolio",
      meta: "Next.js, React, Three.js, TypeScript",
      link: SITE_URL.replace(/^https?:\/\//, ""),
      bullets: [
        "Rigged 3D avatar in WebGL, scroll-driven pages, a case study for every project, structured data and a sitemap.",
      ],
    },
  ],

  skills: [
    { group: "Frontend", items: "React, Next.js, TypeScript, JavaScript, Tailwind CSS, HTML5, CSS3, Three.js" },
    { group: "Mobile", items: "Flutter, Dart, Firebase, Riverpod" },
    { group: "Machine learning", items: "scikit-learn (Random Forest), pandas, NumPy, model serving with FastAPI" },
    { group: "Backend and data", items: "Python (FastAPI, Flask), Node.js, REST APIs, Supabase, Firebase, MongoDB, SQL" },
    { group: "QA and testing", items: "Playwright, Selenium WebDriver, Postman and Newman, Apache JMeter, Vitest, pytest, GitHub Actions" },
    { group: "Automation and AI", items: "n8n workflows, AI-assisted development, MCP servers, LLM testing" },
    { group: "Tools", items: "Git and GitHub, Docker, Vercel, Netlify" },
  ],

  education: [
    {
      school: "Air University",
      degree: "BS Information Technology",
      period: "Started 2023",
    },
  ],

  /* Wording rules (lib/certificates.ts): the Aspire Leaders Program is run by Aspire Institute, never "a Harvard
     certificate"; the Campus Ambassador role is voluntary, a student role and never a job, so it is not under Experience. */
  certifications: [
    {
      title: "Aspire Leaders Program",
      issuer: "Aspire Institute",
      period: "December 2026",
      bullets: ["Completed all modules of the 2026 program, a free online leadership course (40 hours of coursework)."],
    },
    {
      title: "Campus Ambassador (voluntary)",
      issuer: "PTE Pakistan, at Air University",
      period: "November 2026",
      bullets: ["Appointed on 30 November 2026; completed its Campus Ambassador Training Program (certificate dated 5 December 2026)."],
    },
  ],
};
