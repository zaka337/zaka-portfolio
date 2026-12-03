"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

/* The only part of "Get drawn" that is on every page: a few lines that wait to be asked. The sheet itself (and the face tracker inside it)
   is fetched the first time someone asks, by `portrait` in the terminal, the "Get drawn" action in Ctrl+K, the card on /tools, or the
   address /?portrait (the shareable card points there).

   The address is checked on every page change, not only when the page first loads: the card on /tools is an in-app link to /?portrait,
   and a link like that never reloads the page. */
const Sheet = dynamic(() => import("./Portrait"), { ssr: false });

export default function PortraitLoader() {
  const [want, setWant] = useState(false);
  const wantRef = useRef(false);
  const pathname = usePathname();

  useEffect(() => {
    const ask = () => { wantRef.current = true; setWant(true); };
    window.addEventListener("zk-portrait", ask);
    return () => window.removeEventListener("zk-portrait", ask);
  }, []);

  useEffect(() => {
    if (!/[?&]portrait(=|&|$)/.test(window.location.search)) return;
    // opened from a link: wait until the home page's loader and its build have finished, so the two never fight over the screen
    let tries = 0;
    let timer = 0;
    const open = () => {
      // already loaded once: just ask it again; otherwise load it now (it opens itself when it appears)
      if (wantRef.current) window.dispatchEvent(new Event("zk-portrait"));
      else { wantRef.current = true; setWant(true); }
    };
    const poll = () => {
      const d = document.documentElement;
      const loader = document.getElementById("zk-loader");
      const busy = (d.classList.contains("zb") && !d.classList.contains("zb-done")) || (!!loader && !loader.classList.contains("zk-done") && getComputedStyle(loader).display !== "none");
      if (!busy || ++tries > 80) open();
      else timer = window.setTimeout(poll, 250);
    };
    timer = window.setTimeout(poll, 400);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  return want ? <Sheet openOnMount /> : null;
}
