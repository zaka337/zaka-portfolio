/* The front door of the extras (app/ClientProviders.tsx).

   The eighteen extras (cursor, terminal, search, x-ray, voice, lamp, tour, sound, the install bar ...) are not needed to read
   a page, so they are no longer downloaded and started while the page is still loading: they come in as soon as the visitor
   does something (a key, a click or tap, a mouse move) or, failing that, a little after the page has settled.

   Nothing may be lost in the meantime, so this tiny script sits in the head from the first byte and keeps what an extra
   would have heard:
     - the key presses that open a hidden feature (backtick, / , Ctrl+K, Shift+X, Shift+V, Shift+C, hold D). It tests them
       exactly as the extras do, and not the ones typed into a form field (every extra ignores those, except Ctrl+K), so a field
       never hears the same key twice;
     - the events the page itself sends to an extra (the face long-press that opens the terminal, a secret found, the lamp
       button, the contact form being sent, the install button);
     - the browser's "install this app" offer, which the browser sends only once.
   When the extras are in place, ClientProviders calls __zkx.flush() and they are handed over, in the order they happened.

   Every kept key or event is heard EXACTLY ONCE by every extra. Until the first extra is on the page nobody can hear it, so it
   simply goes on its way and is handed over later. From the moment the first extra is on the page (ClientProviders sets
   __zkx.live) a kept key or event is no longer passed on: the extras already there would hear it now and again in the hand-over,
   and the ones that open and close (terminal, x-ray, search ...) would toggle straight back. It is handed over once, to all, by flush().
   Apart from that this script never changes an event, except that it stops the browser's own answer to two of the keys, as the
   search does once it is there: Ctrl+K (the address bar's search) and / (Firefox's quick find).

   Keep it small and ES5: it runs on every page before anything else. */
export const EXTRAS_SCRIPT = `(function(){try{
var w=window,Z=w.__zkx={q:[],on:1,live:0,hit:0,bip:null,cb:null,L:[]};
function add(t,f,o){w.addEventListener(t,f,o);Z.L.push([t,f,o])}
function hit(){if(!Z.hit){Z.hit=1;if(Z.cb)Z.cb()}}
function ed(t){return !!t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))}
function game(){return document.documentElement.hasAttribute('data-mayhem')}
function lk(e){return (e.key||'').toLowerCase()}
function feat(e){var k=e.key||'',c=e.code,m=e.ctrlKey||e.metaKey,t=e.target;
if(k==='\\u0060'||c==='Backquote'||k==='/')return !m&&!e.altKey&&!ed(t);
if(lk(e)==='k')return m&&!e.altKey&&!e.shiftKey;
if(c==='KeyX'||c==='KeyV'||c==='KeyC')return e.shiftKey&&!m&&!e.altKey&&!ed(t);
if(lk(e)==='d')return !m&&!e.altKey&&!ed(t)&&!game();
return false}
function key(e){if(!Z.on)return;
var dn=e.type==='keydown';if(dn)hit();
if(!(dn?feat(e):(lk(e)==='d'&&!ed(e.target)&&!game())))return;
if(dn&&(e.key==='/'||lk(e)==='k'))e.preventDefault();
if(Z.live)e.stopImmediatePropagation();
if(e.repeat||Z.q.length>30)return;
Z.q.push({t:e.type,i:{key:e.key,code:e.code,shiftKey:e.shiftKey,ctrlKey:e.ctrlKey,metaKey:e.metaKey,altKey:e.altKey,repeat:e.repeat},e:e.target})}
add('keydown',key,true);add('keyup',key,true);
add('pointerdown',function(e){if(Z.on&&e.pointerType!=='touch')hit()},true);
add('pointermove',function(e){if(Z.on&&e.pointerType==='mouse')hit()},{capture:true,passive:true});
add('click',function(){if(Z.on)hit()},true);
['zk-terminal','zk-secret','zk-lamp','zk-sent','zk-install','zk-portrait'].forEach(function(n){
add(n,function(e){if(!Z.on)return;hit();if(Z.q.length>30)return;if(Z.live)e.stopImmediatePropagation();Z.q.push({t:n,d:e.detail})})});
add('beforeinstallprompt',function(e){e.preventDefault();Z.bip=e});
if(/[?&]portrait(=|&|$)/.test(location.search))Z.hit=1;
Z.flush=function(){var q=Z.q;Z.q=[];Z.on=0;Z.live=0;Z.L.forEach(function(l){w.removeEventListener(l[0],l[1],l[2])});Z.L=[];
q.forEach(function(it){try{
if(it.d!==undefined||it.i===undefined){w.dispatchEvent(new CustomEvent(it.t,{detail:it.d}))}
else{var el=it.e&&it.e.isConnected?it.e:document.body;el.dispatchEvent(new KeyboardEvent(it.t,{key:it.i.key,code:it.i.code,shiftKey:it.i.shiftKey,ctrlKey:it.i.ctrlKey,metaKey:it.i.metaKey,altKey:it.i.altKey,repeat:it.i.repeat,bubbles:true,cancelable:true}))}
}catch(x){}})}
}catch(e){}})();`;

/* What the script leaves on window (read by app/ClientProviders.tsx and components/PwaProvider.tsx). */
export interface ExtrasGate {
  hit: number;                      // 1 once the visitor has done something that wants the extras
  live: number;                     // set by ClientProviders to 1 once the first extra is on the page (see above)
  cb: (() => void) | null;          // called the moment that happens (set by ClientProviders)
  bip: Event | null;                // the browser's install offer, if it came before PwaProvider was there
  flush: () => void;                // stop listening and hand over what was kept
}
declare global {
  interface Window { __zkx?: ExtrasGate }
}
