import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LenisProvider from "@/components/LenisProvider";

export const metadata: Metadata = {
  title: {
    default: "Exovio — Create Boldly. Grow Endlessly.",
    template: "%s | Exovio",
  },
  description:
    "Exovio is a full-service creative and digital agency crafting strategies, brands, and digital experiences that move people.",
  keywords: ["agency", "branding", "digital", "design", "strategy", "Exovio"],
  openGraph: {
    title: "Exovio Agency",
    description: "Create Boldly. Grow Endlessly.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>
          <LenisProvider>{children}</LenisProvider>
        </main>
        <Footer />
      </body>
    </html>
  );
}
