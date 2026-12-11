/* The owner's voice: the browser's own text-to-speech, when it has one. It is a computer-generated voice and the page says so; nothing is recorded or
   sent anywhere. Off until the visitor turns it on (nothing speaks unasked), one line at a time (a new line cancels the old), and always stopped when the
   conversation closes. The subtitles are shown whether or not this is on. A recorded or generated voice can replace `speak` later without changing callers. */

const KEY = "bq-owner-voice";

export class Voice {
  readonly supported = typeof window !== "undefined" && "speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined";
  private on = false;
  private chosen: SpeechSynthesisVoice | null = null;
  private tok = 0;

  constructor() {
    try { this.on = this.supported && localStorage.getItem(KEY) === "1"; } catch { /* no storage */ }
  }
  get enabled() { return this.on && this.supported; }
  setEnabled(v: boolean) {
    this.on = v && this.supported;
    try { localStorage.setItem(KEY, this.on ? "1" : "0"); } catch { /* ignore */ }
    if (!this.on) this.cancel();
  }
  private pick() {
    if (this.chosen || !this.supported) return this.chosen;
    const vs = speechSynthesis.getVoices().filter((v) => /^en(-|_|$)/i.test(v.lang));
    const rank = (v: SpeechSynthesisVoice) => (/male|daniel|george|ryan|guy|brian|thomas|david|mark/i.test(v.name) ? 3 : 0) + (/en-GB/i.test(v.lang) ? 2 : /en-US/i.test(v.lang) ? 1 : 0) + (/natural|online|neural/i.test(v.name) ? 1 : 0);
    this.chosen = vs.sort((a, b) => rank(b) - rank(a))[0] ?? null;
    return this.chosen;
  }
  /** Says one line. Resolves when it has finished or was cut off; resolves at once when the voice is off or unsupported. */
  speak(text: string): Promise<void> {
    if (!this.enabled) return Promise.resolve();
    this.cancel();
    const mine = ++this.tok;
    return new Promise((done) => {
      try {
        const u = new SpeechSynthesisUtterance(text);
        const v = this.pick();
        if (v) { u.voice = v; u.lang = v.lang; } else u.lang = "en-GB";
        u.rate = 0.98; u.pitch = 0.92; u.volume = 0.95;
        const end = () => { if (mine === this.tok) this.tok++; done(); };
        u.onend = end; u.onerror = end;
        speechSynthesis.speak(u);
      } catch { done(); }
    });
  }
  cancel() {
    this.tok++;
    try { if (this.supported) speechSynthesis.cancel(); } catch { /* ignore */ }
  }
}
