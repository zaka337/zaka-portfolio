import type { Metadata } from "next";
import TesseractLab from "@/components/tesseract/TesseractLab";

/* A prototype: not linked from anywhere, kept out of search and out of the sitemap while it is judged. */
export const metadata: Metadata = {
  title: "Tesseract (prototype)",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <TesseractLab />;
}
