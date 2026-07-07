import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.provemastery.ai"),
  title: "ProveMastery — Don't just learn it. Prove you've mastered it.",
  description:
    "Learn anything so it truly sticks, then earn a verifiable Mastery Proof Report that proves you can actually do it. Join the waitlist.",
  openGraph: {
    title: "ProveMastery — Prove you've mastered it",
    description:
      "Don't just learn it. Prove you've mastered it. Join the waitlist for early access.",
    url: "https://www.provemastery.ai",
    siteName: "ProveMastery",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "ProveMastery" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ProveMastery — Prove you've mastered it",
    description: "Don't just learn it. Prove you've mastered it.",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}