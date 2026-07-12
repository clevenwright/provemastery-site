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
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How is ProveMastery different from other learning platforms?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Most tools own a single step. They deliver content, or they run a quiz. ProveMastery closes the entire loop across six stages: assess, generate, train, reinforce, reassess, and prove. The result is measurable mastery rather than course completion.",
        },
      },
      {
        "@type": "Question",
        name: "Can I trust an AI to grade?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "You do not have to trust it on faith. ProveMastery validates its own AI against human experts, who grade the same work so the system can measure how closely the AI agrees with them. Two independent methods compute every mastery score and must agree before a result stands. And a human expert is always one click away for any learner who feels a grade missed the mark.",
        },
      },
      {
        "@type": "Question",
        name: "What science is ProveMastery built on?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "ProveMastery is engineered around the forgetting curve, documented by Hermann Ebbinghaus in 1885, which showed that learners forget a majority of new information within days unless it is deliberately reinforced. The platform uses active recall, spaced repetition, and the testing effect to resurface knowledge before it fades.",
        },
      },
      {
        "@type": "Question",
        name: "What is the Mastery Proof Report?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It is an auditable record that a person genuinely knows what they claim to know, backed by evidence rather than a single test score. For anyone who has to defend a training outcome to a regulator or an auditor, that record is the point.",
        },
      },
      {
        "@type": "Question",
        name: "Does ProveMastery track learners over time?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Only if you choose. Longitudinal insight is fully optional, can be enabled for the whole organization or for individual programs, and stays off until you turn it on.",
        },
      },
      {
        "@type": "Question",
        name: "Who builds ProveMastery?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "ProveMastery is built by Pyrigen Incorporated, a software studio based in Little Elm, Texas, founded by Cleven Wright.",
        },
      },
    ],
  };

  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}