import type { Metadata } from "next";
import TesseractLab from "@/components/tesseract/TesseractLab";

/* A prototype, linked from the tools hub (/tools), the Projects page, the search (Ctrl+K) and the terminal, but kept out of search
   engines and out of the sitemap: it shows the same projects as /projects, so it must not compete with that page.
   How it is built, tested and linked: docs/TESSERACT.md */
export const metadata: Metadata = {
  title: "Tesseract: projects in 4D",
  description: "The projects as the eight cells of a four-dimensional cube. Drag to turn it, pick a cell to open it. A prototype.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <TesseractLab />;
}
