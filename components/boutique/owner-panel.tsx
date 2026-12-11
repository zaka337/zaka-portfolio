"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { BRAND, byKey, type BottleKey } from "@/lib/boutique-data";
import { FIRST_SUGGESTIONS, newMemory, respond, type Action, type Reply } from "@/lib/boutique-owner";
import type { Owner } from "./engine/owner";
import type { Bag } from "./useBag";
import { Icon } from "./panels";

/* The conversation with the owner: a floating panel with what he says, what you said, a few suggested questions (optional: type anything), a voice
   switch and a way out. What he says comes from lib/boutique-owner.ts (the catalogue); his body is moved by the engine (engine/owner.ts) through plain
   actions. This file is the only place that connects them. His lines are always written here; the voice is the browser's own and is off until you turn it on. */

interface Props {
  owner: Owner;
  bag: Bag;
  nearKey: () => BottleKey | null;
  area: () => string | null;
  say: (t: string) => void;
  onClose: () => void;
  onOpenBag: () => void;
  onOpenStation: () => void;
}
interface Line { who: "owner" | "you"; text: string }

const sleep = (ms: number) => new Promise<void>((r) => window.setTimeout(r, ms));
const readTime = (s: string) => Math.max(1100, Math.min(5200, s.length * 48));

export default function OwnerPanel({ owner, bag, nearKey, area, say, onClose, onOpenBag, onOpenStation }: Props) {
  const [log, setLog] = useState<Line[]>([]);
  const [chips, setChips] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [text, setText] = useState("");
  const [voiceOn, setVoiceOn] = useState(owner.voice.enabled);
  const mem = useRef(newMemory());
  const token = useRef(0);
  const listRef = useRef<HTMLDivElement>(null);
  const bagRef = useRef(bag);
  const cb = useRef({ say, onOpenBag, onOpenStation });
  useEffect(() => { bagRef.current = bag; cb.current = { say, onOpenBag, onOpenStation }; });

  const deliver = useCallback(async (r: Reply) => {
    const mine = ++token.current;
    owner.voice.cancel();
    setBusy(true);
    setChips([]);
    owner.run(r.actions);
    let openBag = false, station = false;
    for (const a of r.actions as Action[]) {
      if (a.t === "add") { bagRef.current.add(a.key, a.ml); cb.current.say(`${byKey(a.key)?.name ?? "It"}, ${a.ml} ml, is in your bag`); }
      else if (a.t === "openBag") openBag = true;
      else if (a.t === "station") station = true;
    }
    owner.speaking(true);
    for (const line of r.lines) {
      if (mine !== token.current) return;
      setLog((l) => [...l, { who: "owner", text: line }]);
      await (owner.voice.enabled ? owner.voice.speak(line).then(() => sleep(250)) : sleep(readTime(line)));
    }
    if (mine !== token.current) return;
    owner.speaking(false);
    setBusy(false);
    setChips(r.suggestions);
    if (openBag) { await sleep(500); if (mine === token.current) cb.current.onOpenBag(); }
    else if (station) { await sleep(500); if (mine === token.current) cb.current.onOpenStation(); }
  }, [owner]);

  // opening: he greets you and asks what you need; closing: he says goodbye and goes back to his counter
  useEffect(() => {
    owner.conversation(true);
    queueMicrotask(() => deliver({ lines: ["How can I help you today?", "Are you exploring the collection, or looking for something in particular?"], actions: [{ t: "smile" }, { t: "nod" }], suggestions: FIRST_SUGGESTIONS, keys: [] }));
    const tk = token;
    return () => { tk.current++; owner.conversation(false); };
  }, [owner, deliver]);

  useEffect(() => { listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" }); }, [log]);

  const ask = (q: string) => {
    const t = q.trim();
    if (!t) return;
    setLog((l) => [...l, { who: "you", text: t }]);
    setText("");
    token.current++; owner.voice.cancel();
    const r = respond(mem.current, { nearKey: nearKey(), area: area(), bag: bagRef.current.lines }, t);
    void deliver(r);
  };

  const flipVoice = () => { const v = !voiceOn; owner.voice.setEnabled(v); setVoiceOn(owner.voice.enabled); if (!v) owner.voice.cancel(); };
  const supported = owner.voice.supported;

  return (
    <aside className="bq-panel bq-owner" role="dialog" aria-label={`The ${BRAND} owner`}>
      <div className="bq-ph">
        <small>The Store Owner</small>
        <div className="bq-ph-btns">
          <button type="button" className="bq-x" onClick={onClose} aria-label="End the conversation and return to the shop">{Icon.close}</button>
        </div>
      </div>
      <div className="bq-chat" ref={listRef} role="log" aria-live="polite" aria-label="Conversation">
        {log.map((l, i) => <p key={i} className={l.who === "you" ? "is-you" : "is-owner"}><span>{l.who === "you" ? "You" : "Owner"}</span>{l.text}</p>)}
        {busy && <p className="is-owner is-typing" aria-hidden="true"><span>Owner</span>...</p>}
      </div>
      {chips.length > 0 && (
        <div className="bq-chips" aria-label="Suggested questions">
          {chips.map((c) => <button key={c} type="button" className="bq-chip-q" onClick={() => ask(c)}>{c}</button>)}
        </div>
      )}
      <form className="bq-ask" onSubmit={(e) => { e.preventDefault(); ask(text); }}>
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Ask in your own words" aria-label="Ask the owner a question" maxLength={200} autoComplete="off"
          onKeyDown={(e) => { if (e.key === "Escape") { e.preventDefault(); onClose(); } e.stopPropagation(); }} />
        <button type="submit" className="bq-btn is-small is-primary" disabled={!text.trim()}>Ask</button>
      </form>
      <div className="bq-row bq-owner-foot">
        <button type="button" className="bq-btn is-small is-quiet" onClick={flipVoice} aria-pressed={voiceOn} disabled={!supported} title={supported ? "The browser's own computer-generated voice" : "This browser has no speech voice"}>
          {voiceOn ? Icon.sound : Icon.mute}<span style={{ marginLeft: 6 }}>{supported ? (voiceOn ? "Voice on" : "Voice off") : "No voice here"}</span>
        </button>
        <span className="bq-sp" />
        <button type="button" className="bq-btn is-small is-quiet" onClick={onOpenBag}>Bag{bag.lines.length ? ` (${bag.lines.reduce((s, l) => s + l.qty, 0)})` : ""}</button>
        <button type="button" className="bq-btn is-small" onClick={onClose}>Back to the shop</button>
      </div>
      <p className="bq-owner-note">A scripted guide, not an AI: he answers from this shop&apos;s catalogue only. {supported ? "The voice, when on, is your browser's computer-generated voice." : ""} Demo shop: nothing is for sale.</p>
    </aside>
  );
}
