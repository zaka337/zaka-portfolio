import Link from "next/link";
import type { ReactNode } from "react";
import ScrollUnlock from "@/components/ScrollUnlock";
import type { Faq as FaqItem, Ref } from "@/lib/kb/types";
import Inline from "./Inline";
import "./kb.css";

/* The pieces every explainer page is built from (guides, glossary, service details). All server components except
   ScrollUnlock, which only releases the home page's scroll lock and is already part of every other page of the site. */

export function KbShell({ back, label, side, children }: { back: Ref; label: string; side: Ref; children: ReactNode }) {
  return (
    <main className="kb-root">
      <ScrollUnlock />
      <nav className="kb-nav" aria-label="Page">
        <Link href={back.href} prefetch={false}>{'← '}{back.label}</Link>
        <span>{label}</span>
        <Link href={side.href} prefetch={false}>{side.label} {'↗'}</Link>
      </nav>
      <div className="kb-wrap">{children}</div>
    </main>
  );
}

export function Crumbs({ trail }: { trail: Ref[] }) {
  return (
    <nav className="kb-crumbs" aria-label="Breadcrumb">
      <ol>
        {trail.map((c, i) => (
          <li key={c.href}>
            {i === trail.length - 1 ? <span aria-current="page">{c.label}</span> : <Link href={c.href} prefetch={false}>{c.label}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function Faq({ items, title = "Questions people ask" }: { items: FaqItem[]; title?: string }) {
  if (!items.length) return null;
  return (
    <section className="kb-faq" aria-labelledby="faq-t">
      <h2 id="faq-t">{title}</h2>
      <div className="kb-qs">
        {items.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p><Inline text={f.a} /></p>
          </details>
        ))}
      </div>
    </section>
  );
}

/** Further reading (outside this site) or pages of this site worth opening next to this one */
export function RefList({ title, items }: { title: string; items: Ref[] }) {
  if (!items.length) return null;
  return (
    <section className="kb-see" aria-label={title}>
      <h2>{title}</h2>
      <ul>{items.map((r) => <li key={r.href}><Inline text={`[${r.label}](${r.href})`} /></li>)}</ul>
    </section>
  );
}

/** Easier and harder: each page points to the one before and the one after it, and to the list they are in */
export function Ladder({ prev, next, hub, noun, labels = ["Easier, before this one", "Harder, next"] }: { prev?: Ref; next?: Ref; hub: Ref; noun: string; labels?: [string, string] }) {
  return (
    <nav aria-label={`More ${noun}`}>
      {prev || next ? (
        <div className="kb-ladder">
          {prev ? (
            <Link href={prev.href} prefetch={false} className={next ? "" : "is-only"}>
              <span className="kb-micro">{'← '}{labels[0]}</span>
              <b>{prev.label}</b>
            </Link>
          ) : null}
          {next ? (
            <Link href={next.href} prefetch={false} className={prev ? "" : "is-only"}>
              <span className="kb-micro">{labels[1]}{' →'}</span>
              <b>{next.label}</b>
            </Link>
          ) : null}
        </div>
      ) : null}
      <p className="kb-hublink"><Link href={hub.href} prefetch={false}>{hub.label}</Link></p>
    </nav>
  );
}

/** The free checker: the last thing on every guide */
export function CheckCta({ title = "Check your own site", text }: { title?: string; text?: string }) {
  return (
    <section className="kb-cta" aria-labelledby="cta-t">
      <p className="kb-micro">FREE {'·'} ABOUT TEN SECONDS {'·'} NOTHING STORED</p>
      <h2 id="cta-t">{title}</h2>
      <p>{text ?? "Paste a web address into the free website health check. It runs the 36 checks these guides explain, gives a score out of 100, and says what to fix first."}</p>
      <Link href="/tools/site-check" prefetch={false} className="kb-btn">Open the free website health check</Link>
    </section>
  );
}

/** A short row of the hubs, so every page leads to every list */
export function KbFoot() {
  return (
    <footer className="kb-foot">
      <ul>
        <li><Link href="/guides" prefetch={false}>All guides</Link></li>
        <li><Link href="/glossary" prefetch={false}>QA glossary</Link></li>
        <li><Link href="/services" prefetch={false}>Services</Link></li>
        <li><Link href="/tools" prefetch={false}>Free tools</Link></li>
        <li><Link href="/contact-me" prefetch={false}>Send a project brief</Link></li>
        <li><Link href="/" prefetch={false}>Home</Link></li>
      </ul>
    </footer>
  );
}
