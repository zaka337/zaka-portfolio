import type { Metadata } from "next";
import OrreryLab from "@/components/orrery/OrreryLab";

/* A lab, linked from the tools hub (/tools), the search (Ctrl+K), the terminal and the Projects page, but kept out of search engines and out of the
   sitemap while it is new. It is a picture of a gold armillary sphere that tilts with the pointer: fifteen path-traced renders from Blender,
   each with its depth map, blended by a shader. How it is made, tested and linked: docs/ORRERY.md */
export const metadata: Metadata = {
  title: "The orrery: a depth hero",
  description: "A gold armillary sphere with a glass globe and a Z inside, path traced in Blender and tilted live with depth maps. Move the pointer. A lab.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <OrreryLab />;
}
