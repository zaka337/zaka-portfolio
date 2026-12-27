import Link from "next/link";
import "./playdoor.css";

/* The way into Satti Racer (/labs/racer, docs/RACER.md) from the home screen: a small round arcade sticker pinned beside the
   jaw of the 3D head (a ring of "PLAY SATTI RACER", a red racing car in the middle, an orange
   play button on the edge). It opened MINI MAYHEM until 2026-12-27; that game still has its cards on /projects and /tools.
   prefetch is off because the game is a static page, not a route. It takes about a tenth of the room the old wide pill did. It sits still:
   hover or keyboard focus and the ring spins, the car bounces and its wheels turn; a couple of
   seconds after the page opens it gives one small wiggle so people notice it. Pure CSS, nothing
   runs while it sits there. */

export default function PlayDoor() {
  return (
    <div className="home-play-wrap">
      <div className="home-enter home-enter-5">
        <Link href="/labs/racer" prefetch={false} className="home-play" aria-label="Play Satti Racer, a free 3D race through Islamabad" title="Play Satti Racer, a free 3D race through Islamabad">
          <svg className="hp-ring" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
            <defs><path id="hp-circ" d="M50 50m-37 0a37 37 0 1 1 74 0a37 37 0 1 1-74 0" /></defs>
            <circle cx="50" cy="50" r="27.5" fill="#fff7dc" stroke="#0d1420" strokeWidth="1.6" />
            <g transform="rotate(-15 50 50)">
              <g className="hp-spin">
                <text fontSize="12" fontWeight="900" fill="#0d1420" fontFamily="Helvetica Neue, Helvetica, Arial, sans-serif">
                  <textPath href="#hp-circ" textLength="184" lengthAdjust="spacing">PLAY &bull; SATTI RACER &bull;</textPath>
                </text>
              </g>
            </g>
          </svg>
          <svg className="hp-car" viewBox="0 0 56 30" aria-hidden="true" focusable="false">
            <path d="M2.5 11.6h8.5l1.2 3H5.6z" fill="#0d1420" />
            <path d="M3 22.5c-.4-4.200 1.400-6.600 5.600-7.400l8.400-1.500c4-3.800 8-5.200 13-5.200s9 2 13.400 5.500c5.800.9 9.600 2.700 10.100 6.300v2.300z" fill="#d3202c" stroke="#0d1420" strokeWidth="1.1" strokeLinejoin="round" />
            <path d="M19.600 13.800c3-2.700 6.400-3.700 10.400-3.700 3.800 0 6.900 1.400 10 3.900z" fill="#0d1420" />
            <path d="M29.300 10v4" stroke="#d3202c" strokeWidth="1.2" />
            <path d="M47.400 16.400l4.300 1.500-3.700.3z" fill="#ffd23f" />
            <path d="M19.500 21h17" stroke="#0d1420" strokeWidth="1.300" strokeLinecap="round" />
            <g className="hp-wheel"><circle cx="14" cy="24" r="4.6" fill="#0d1420" /><circle cx="14" cy="24" r="1.8" fill="#f4f1e6" /><path d="M14 20.2v7.6M10.2 24h7.6" stroke="#f4f1e6" strokeWidth="0.9" /></g>
            <g className="hp-wheel"><circle cx="42" cy="24" r="4.6" fill="#0d1420" /><circle cx="42" cy="24" r="1.8" fill="#f4f1e6" /><path d="M42 20.2v7.6M38.2 24h7.6" stroke="#f4f1e6" strokeWidth="0.9" /></g>
          </svg>
          <span className="hp-go" aria-hidden="true">
            <svg viewBox="0 0 10 10" focusable="false"><path d="M3.1 1.6v6.8L8.6 5z" fill="#fff" /></svg>
          </span>
        </Link>
      </div>
    </div>
  );
}
