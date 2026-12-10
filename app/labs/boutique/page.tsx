import type { Metadata } from "next";
import BoutiqueLab from "@/components/boutique/BoutiqueLab";

/* A walkable 3D perfume boutique, modelled and lit in Blender and drawn live in the browser. Satti Dior is a FICTIONAL house: nothing is sold and the
   checkout is a demo. Linked from the tools hub (/tools), the Projects page, the search (Ctrl+K) and the terminal, but kept out of search engines and
   out of the sitemap. How it is built, tested and linked: docs/BOUTIQUE.md */
export const metadata: Metadata = {
  title: "Satti Dior: a walkable perfume boutique (demo)",
  description: "A fictional luxury perfume boutique you can walk through in 3D: ten invented fragrances, a discovery station and a demo checkout. Nothing is for sale.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <BoutiqueLab />;
}
