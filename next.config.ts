import type { NextConfig } from "next";

/* Security headers for every page. The site loads nothing from other servers (no CDN fonts or
   scripts), so the policy can be tight: everything comes from the site itself. 'unsafe-inline'
   is needed for the inline scripts and styles Next.js and the theme switch write into the page;
   'wasm-unsafe-eval' is for the WebAssembly the 3D model decoder and the camera's face tracker
   run; blob: is for textures and the camera preview. The camera, microphone and motion sensors are
   allowed for this site only, because the hidden features use them. Production only: the
   development server needs eval, which this policy would block.

   Three exceptions. (1) The one picture the site takes from another server: the "Established online" badge at the end
   of the contact page (components/LaunchBadge.tsx), from Website Launches. img-src names that single address (BADGE_HOST),
   nothing broader, and the privacy page says so. (2) When the game's ad space is switched on (the two NEXT_PUBLIC_ADS_*
   settings, lib/ads.ts), the MINI MAYHEM page alone also lets Google's ad servers in. Every other page keeps the strict
   policy. Nothing else about the policy changes, and with the ad settings missing the ad part changes nothing at all.
   (3) Satti Racer (/labs/racer, docs/RACER.md): its car radio can play songs in YouTube's own player, so that one address also
   lets YouTube's player script and frame in. Nothing is loaded from YouTube until the driver taps a song. */
const BADGE_HOST = "https://websitelaunches.com";
const adsOn = /^ca-pub-\d{10,20}$/.test(process.env.NEXT_PUBLIC_ADS_CLIENT ?? "") && /^\d{6,20}$/.test(process.env.NEXT_PUBLIC_ADS_SLOT ?? "");
const AD_HOSTS = [
  "https://pagead2.googlesyndication.com", "https://*.googlesyndication.com", "https://*.google.com", "https://*.googleadservices.com",
  "https://*.doubleclick.net", "https://*.adtrafficquality.google", "https://www.googletagservices.com",
].join(" ");

const securityHeaders = (ads: boolean, youtube = false) => [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(self), microphone=(self), accelerometer=(self), gyroscope=(self), magnetometer=(self), geolocation=(), payment=(), usb=(), serial=(), bluetooth=()",
  },
  ...(process.env.NODE_ENV === "production"
    ? [{
        key: "Content-Security-Policy",
        value: [
          "default-src 'self'",
          `script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval'${ads ? " " + AD_HOSTS : ""}${youtube ? " https://www.youtube.com" : ""}`,
          "style-src 'self' 'unsafe-inline'",
          ads ? "img-src 'self' data: blob: https:" : `img-src 'self' data: blob: ${BADGE_HOST}`,
          "font-src 'self' data:",
          `connect-src 'self' data: blob:${ads ? " " + AD_HOSTS : ""}`,
          ...(ads ? [`frame-src ${AD_HOSTS}`] : []),
          ...(youtube ? ["frame-src https://www.youtube-nocookie.com https://www.youtube.com"] : []),
          "media-src 'self' blob:",
          "worker-src 'self' blob:",
          "object-src 'none'",
          "base-uri 'self'",
          "form-action 'self'",
          "frame-ancestors 'self'",
        ].join("; "),
      }]
    : []),
];

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Satti Racer is a finished static game (built from its own project into public/labs/racer), not a route of this app
  async rewrites() {
    return [{ source: "/labs/racer", destination: "/labs/racer/index.html" }];
  },
  async headers() {
    return [
      // Every page but the game gets the strict policy; the game gets it too unless its ad space is on (see above)
      { source: adsOn ? "/:path((?!mini-mayhem).*)" : "/:path*", headers: securityHeaders(false) },
      ...(adsOn ? [{ source: "/mini-mayhem", headers: securityHeaders(true) }] : []),
      // The later entry wins where two match, so this replaces the strict policy for the racing game alone
      { source: "/labs/racer", headers: securityHeaders(false, true) },
      {
        // The racing game's code: the file names carry a hash of their content
        source: "/labs/racer/assets/:path+",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        // The service worker (written by scripts/make-sw.mjs): never cached, so a new deploy reaches every visitor
        source: "/sw.js",
        headers: [
          { key: "Content-Type", value: "application/javascript; charset=utf-8" },
          { key: "Cache-Control", value: "no-cache, no-store, must-revalidate" },
          { key: "Service-Worker-Allowed", value: "/" },
        ],
      },
      {
        source: "/Avatar.glb",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/mobile.jpg",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        // The perfume boutique's packed files (scripts/pack-boutique.mjs): the name of every file carries a hash of its content, so a changed
        // file is a new address and the old one can be kept forever. The manifest that names them (/labs/boutique-manifest.json) is outside this folder on purpose.
        source: "/labs/boutique/:path+",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        // The camera feature's face model and engine: large, never change, and only fetched on demand
        source: "/mediapipe/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=2592000" },
        ],
      },
    ];
  },
  // Addresses a person is likely to type from memory, sent to the real page. The hub itself is /tools (app/tools/page.tsx),
  // so /tools is deliberately not redirected. Add a line here when a new tool is added to lib/tools.ts.
  async redirects() {
    const to = (destination: string, sources: string[]) => sources.map((source) => ({ source, destination, permanent: true }));
    return [
      // The old free address (zaka-portfolio-two.vercel.app) sends everything, path and query included, to the real domain for good.
      // Only that exact host: previews, localhost and the new domain are untouched. Two details, both about Google Search Console,
      // where the old address stays a property while Google learns about the move (keep this rule for at least 180 days):
      //  - a true 301: that is the status Google's Change of Address tool is written around (search engines treat a 308 the same, the tool's wording says 301);
      //  - the ownership file is NOT redirected: Search Console does not follow a redirect to another domain when it re-checks that file, so the
      //    old property would lose its verification. Redirects run before /public, so the file is left out in the pattern itself (the lookahead).
      { source: "/:path((?!googlecbb2b4b64257bcd2\\.html$).*)", has: [{ type: "host" as const, value: "zaka-portfolio-two.vercel.app" }], destination: "https://zakaullahwaheed.com/:path", statusCode: 301 },
      ...to("/tools/site-check", ["/sitecheck", "/site-check", "/site_check", "/health-check", "/tools/sitecheck", "/tools/site_check", "/tools/site-checker", "/tool/site-check", "/tool/sitecheck"]),
      ...to("/tools/llmcheck", ["/llmcheck", "/llm-check", "/llm_check", "/tools/llm-check", "/tools/llm_check", "/tool/llmcheck", "/tool/llm-check"]),
      ...to("/tools", ["/tool", "/toolbox", "/free-tools", "/tools/index"]),
      ...to("/services", ["/service", "/offers"]),
      ...to("/labs/boutique", ["/boutique", "/perfume", "/satti-dior", "/labs/perfume"]),
      ...to("/labs/racer", ["/racer", "/satti-racer", "/sattiracer", "/labs/satti-racer"]),
      ...to("/certificates", ["/certificate", "/certification", "/certifications", "/certs", "/certified", "/credentials", "/internship", "/internships"]),
    ];
  },
};

export default nextConfig;
