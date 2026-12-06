"use client";

import { useCallback, useState } from "react";

/* The "Established online" badge from Website Launches (websitelaunches.com), the directory that keeps a public launch record of this
   site (its owner verified the record on 6 December 2026). It sits at the end of the contact page.

   It is the one picture on the whole site that comes from another company's server: the image is loaded straight from them (so it can
   show the record's live status) and the link opens the record. Because of that, the security policy names that one address for images
   (next.config.ts, BADGE_HOST) and the privacy page says so. If either changes, change the other two.

   The markup is the snippet Website Launches gave (dark theme; ?theme=light is their light one). If the picture cannot load (offline,
   blocked, their server down) the badge removes itself, so there is never a broken picture on the page. */

const RECORD = "https://websitelaunches.com/site/zakaullahwaheed.com";
const BADGE = "https://websitelaunches.com/badge/zakaullahwaheed.com.svg?theme=dark";

export default function LaunchBadge({ className }: { className?: string }) {
  const [failed, setFailed] = useState(false);

  // The picture may have failed before React took over the server-rendered page, and then onError never fires: look once.
  const look = useCallback((img: HTMLImageElement | null) => {
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  if (failed) return null;
  return (
    <div className={className}>
      <a href={RECORD} target="_blank" rel="noopener">
        {/* eslint-disable-next-line @next/next/no-img-element -- one small remote SVG that has to come from its owner as it is */}
        <img
          ref={look}
          src={BADGE}
          alt="Established online - Public launch record"
          width={255}
          height={55}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
        />
      </a>
    </div>
  );
}
