/* Certificates, internship letters and recognition, shown on /certificates (app/certificates/page.tsx).
   Add an entry here and the page, its structured data and the checks (scripts/check-seo-pages.mjs) pick it up.
   Plain TypeScript with no imports on purpose: the checks read this file with Node directly.

   Rules, because these are real documents:
   - REAL documents only. Every entry is backed by a certificate, a letter or the issuer's own page that has been seen.
     Title, issuer, dates and IDs are copied from the document, never from memory.
   - Say only what the document says. A completed course is never "expert in"; a voluntary role is never a job.
   - Give a link wherever one exists: the issuer's verification page first, then the document itself (a PDF in
     public/certificates, or the LinkedIn post that shows it). An entry a visitor can check makes all the others more credible.
   - Never publish a document that holds terms or private details (an offer letter with commission rates, a student ID).
     Use its dates and facts and keep the file out of the repository.
   - `source` is a note for whoever edits this file. It is not shown on the site.

   How to add one, and what is published and what is not: docs/CERTIFICATES.md. */

export type CredentialKind = "certificate" | "internship" | "recognition";

export interface CredentialLink {
  /** What the link does, in a few words: "Verify the credential", "View certificate (PDF)" */
  label: string;
  /** A page of this site ("/projects/x"), a file in public/ ("/certificates/x.pdf") or an outside address */
  href: string;
}

export interface Credential {
  /** Lowercase and hyphenated. It is the anchor on the page: /certificates#claude-code-in-action */
  id: string;
  kind: CredentialKind;
  /** The name on the document, or the role for an internship */
  title: string;
  /** Who issued it, as printed on the document */
  issuer: string;
  /** What kind of document it is: "Certificate of completion", "Internship letter" */
  doc: string;
  /** When, in words a reader understands: "May 2026" or "1 July to 14 August 2026" */
  date: string;
  /** Sort key, newest first: the end or issue date as YYYY-MM-DD */
  sort: string;
  /** One or two plain sentences, only what the document or the issuer says */
  summary: string;
  /** Short facts shown as a line: "Credential ID fk8hitvqkpni", "40 hours of coursework" */
  facts?: string[];
  /** Where it can be checked or seen */
  links: CredentialLink[];
  /** Where the facts came from (not shown on the site) */
  source: string;
}

/** A post on the owner's LinkedIn that shows the document as an image */
const post = (activityId: string) => `https://www.linkedin.com/feed/update/urn:li:activity:${activityId}/`;

export const CREDENTIALS: Credential[] = [
  /* ── Certificates ───────────────────────────────────────────────── */
  {
    id: "aspire-leaders-program",
    kind: "certificate",
    title: "Aspire Leaders Program",
    issuer: "Aspire Institute",
    doc: "Certificate of completion",
    date: "December 2026",
    sort: "2026-12-01",
    summary:
      "All modules of the 2026 program, a free online leadership course. The program began at Harvard University in 2017 and has been run since 2021 by Aspire Institute, an independent nonprofit.",
    facts: ["40 hours of coursework"],
    links: [
      { label: "View certificate (PDF)", href: "/certificates/aspire-leaders-program-2026.pdf" },
      { label: "About the program", href: "https://www.aspireleaders.org/" },
    ],
    source:
      "Certificate PDF supplied by Zaka on 2026-12-05 (it has no QR code or verification link). The Harvard wording is from Aspire's own FAQ (aspireleaders.org/faq): founded at Harvard in 2017, independent since 2021. The certificate itself does not mention Harvard, so never call it a Harvard certificate.",
  },
  {
    id: "claude-code-in-action",
    kind: "certificate",
    title: "Claude Code in Action",
    issuer: "Anthropic (Anthropic Academy)",
    doc: "Course certificate",
    date: "May 2026",
    sort: "2026-05-01",
    summary: "An Anthropic Academy course about working with Claude Code, Anthropic's AI coding assistant.",
    facts: ["Credential ID fk8hitvqkpni"],
    links: [{ label: "Verify the credential", href: "https://verify.skilljar.com/c/fk8hitvqkpni" }],
    source: "LinkedIn, Licenses and certifications (issued May 2026). The verify page answered on 2026-12-05 with the title 'Certificate for Claude Code in Action'.",
  },
  {
    id: "digiskills-video-editing",
    kind: "certificate",
    title: "Video Editing, Animation and Vlogging",
    issuer: "DigiSkills.pk",
    doc: "Training certificate",
    date: "December 2025",
    sort: "2025-12-01",
    summary: "A course in the DigiSkills Training Program, a free online training program in Pakistan.",
    links: [{ label: "See the certificate on LinkedIn", href: post("7411033840946831360") }],
    source:
      "LinkedIn post of 2025-12-28 showing both DigiSkills training certificates (issue date printed on this one: 17/12/2025). Its certificate ID was too small to read reliably in the post image, so no ID is shown. Add it, with a link to digiskills.pk/verify, when the original file is at hand.",
  },
  {
    id: "digiskills-freelancing",
    kind: "certificate",
    title: "Freelancing",
    issuer: "DigiSkills.pk",
    doc: "Training certificate",
    date: "December 2025",
    sort: "2025-12-01",
    summary: "A course in the DigiSkills Training Program on freelancing platforms, client communication and writing proposals.",
    facts: ["Credential ID XXSXYCEMK"],
    links: [
      { label: "Verify at DigiSkills", href: "https://digiskills.pk/verify/" },
      { label: "See it on LinkedIn", href: post("7412547153576853505") },
    ],
    source: "LinkedIn, Licenses and certifications (issued Dec 2025, credential ID XXSXYCEMK; its 'Show credential' link goes to digiskills.pk/verify). The topics are the ones named in Zaka's own LinkedIn post about it.",
  },
  {
    id: "elements-of-ai",
    kind: "certificate",
    title: "Elements of AI",
    issuer: "University of Helsinki and MinnaLearn",
    doc: "Certificate of completion",
    date: "17 July 2025",
    sort: "2025-07-17",
    summary: "An online course worth 2 ECTS credits: the basics of artificial intelligence, including neural networks and machine learning, and what AI means for society.",
    facts: ["2 ECTS credits"],
    links: [{ label: "See the certificate on LinkedIn", href: post("7351555937112870915") }],
    source: "LinkedIn post of 2025-07-17 showing the certificate (it says: completed the 2 ECTS credits online course, July 17, 2025). The topics are the ones named in Zaka's own post. The validation address printed on the certificate was too small to read, so it is not linked.",
  },

  /* ── Internships ────────────────────────────────────────────────── */
  {
    id: "zong-5g-qa-automation",
    kind: "internship",
    title: "QA Automation Intern",
    issuer: "Zong 5G (CM Pak Limited)",
    doc: "Internship letter",
    date: "1 July to 14 August 2026",
    sort: "2026-08-14",
    summary:
      "Worked as an intern in the Information Technology Department; the letter is dated 27 August 2026. The project from this internship is a website health scanner built with Playwright, Flask, Docker and n8n.",
    links: [
      { label: "See the letter on LinkedIn", href: post("7507481234831462401") },
      { label: "The scanner built there", href: "/projects/zong-health-scanner" },
    ],
    source:
      "Letter on Zong 5G letterhead, shown in the LinkedIn post of 2026-09-20: 'worked with CM Pak Limited as an intern in the Information Technology Department from July 1st 2026 till Aug 14th 2026', dated Aug 27, 2026. The role name 'QA Automation Intern' is from Zaka's own post and the resume; the letter says only 'intern'. LinkedIn still shows this role as 'Jul 2026 - Present': the end date there is stale.",
  },
  {
    id: "developershub-full-stack",
    kind: "internship",
    title: "Full Stack Development Intern",
    issuer: "DevelopersHub Corporation",
    doc: "Certificate of achievement",
    date: "22 July to 5 September 2025",
    sort: "2025-09-05",
    summary: "A six-week virtual internship program in full stack development, completed with the company's certificate of achievement.",
    links: [{ label: "See the certificate on LinkedIn", href: post("7373707240173658112") }],
    source:
      "Certificate shown in the LinkedIn post of 2025-09-16: 'successfully completing a SIX-week Virtual Internship Program in Full Stack Development ... from July 22nd, 2025 to 5th Sep, 2025'. The certificate also carries a 'Best Award' badge, which is not claimed here because it is not explained anywhere. The code printed top right (DYC-1411) is not published because it is not clear it is a certificate number.",
  },
  {
    id: "apexcify-frontend",
    kind: "internship",
    title: "Frontend Development Intern",
    issuer: "Apexcify Technologys",
    doc: "Certificate of completion",
    date: "15 August to 15 September 2025",
    sort: "2025-09-15",
    summary: "An active participant in the company's virtual internship program in frontend development; the certificate was issued on 15 September 2025.",
    links: [{ label: "See the certificate on LinkedIn", href: post("7387153359058788352") }],
    source:
      "Certificate shown in the LinkedIn post of 2025-10-23: 'was an active Participant at Apexcify Technologys Virtual Internship Program in Frontend Development ... 15th August 2025 to 15th September 2025', date of issue 15 September 2025. The company's name is spelled 'Apexcify Technologys' on the certificate and 'Apexify' on LinkedIn and on the About page and the resume; this page uses the spelling on the certificate. The student ID printed on the certificate is not published.",
  },

  /* ── Recognition ────────────────────────────────────────────────── */
  {
    id: "pte-pakistan-campus-ambassador",
    kind: "recognition",
    title: "Campus Ambassador",
    issuer: "PTE Pakistan",
    doc: "Certificate of recognition",
    date: "5 December 2026",
    sort: "2026-12-05",
    summary:
      "Appointed a Campus Ambassador of PTE Pakistan at Air University on 30 November 2026, and completed its Campus Ambassador Training Program (PTE, the Pearson Test of English, study abroad consultancy and campus outreach). A voluntary student role, not a job.",
    facts: ["Certificate ID AMB26-XIQAAJ"],
    links: [
      { label: "View certificate (PDF)", href: "/certificates/pte-pakistan-campus-ambassador-2026.pdf" },
      { label: "PTE Pakistan", href: "https://www.ptepakistan.com/" },
    ],
    source:
      "Certificate of Recognition supplied by Zaka on 2026-12-05 (issued 05 December 2026, ID AMB26-XIQAAJ, it carries a QR code) and the appointment letter of 30 November 2026, accepted on 2 December 2026. The letter says the role 'does not constitute employment and is strictly a voluntary student ambassador engagement'. The letter is NOT published: it holds PTE Pakistan's commission and cash-reward terms. PTE Pakistan is a company that teaches for the Pearson Test of English and advises on study abroad; the certificate does not say Pearson appointed anyone, so the page does not either.",
  },
];

export interface CredentialGroup {
  id: string;
  kind: CredentialKind;
  title: string;
  lead: string;
}

/* The order of the sections on the page. A group with no entries is not shown. */
export const GROUPS: CredentialGroup[] = [
  { id: "certificates", kind: "certificate", title: "Certificates", lead: "Courses and programs I completed. Where the issuer has a page to check a credential, it is linked." },
  { id: "internships", kind: "internship", title: "Internships", lead: "Each internship comes with the certificate or letter the company issued. The dates are the ones printed on it." },
  { id: "recognition", kind: "recognition", title: "Recognition", lead: "A role I was appointed to, with the certificate for its training." },
];

/** The entries of one kind, newest first (the order in this file breaks ties) */
export function credentialsOf(kind: CredentialKind): Credential[] {
  return CREDENTIALS.filter((c) => c.kind === kind).sort((a, b) => b.sort.localeCompare(a.sort));
}
