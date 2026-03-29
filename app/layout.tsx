import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "../lib/LanguageContext";
import StructuredData from "../components/StructuredData";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Jun Gu | 合同会社KoS — AI Software Engineer & Founder",
  description:
    "Jun Gu — Software Engineer, AI specialist, and founder of KoS LLC (合同会社KoS) in Japan. Building AI-powered apps, multi-agent systems, and LLM-driven tools. Available for freelance software development, AI consulting, and CTO advisory.",
  keywords: [
    "Jun Gu",
    "KoS LLC",
    "合同会社KoS",
    "software engineer",
    "AI agents",
    "LLM",
    "multi-agent systems",
    "AI consulting",
    "CTO advisory",
    "React Native developer",
    "full stack developer",
    "freelance developer Japan",
    "mobile app developer",
    "web development",
    "TypeScript",
    "Next.js",
    "app development Japan",
    "software engineer Japan",
    "LLM orchestration",
    "RAG",
    "AI adoption",
    "Aptos blockchain",
  ],
  authors: [{ name: "Jun Gu", url: "https://dokos.dev" }],
  creator: "Jun Gu",
  publisher: "KoS LLC",
  alternates: {
    canonical: "https://dokos.dev",
    languages: {
      "en": "https://dokos.dev",
      "ja": "https://dokos.dev",
      "zh-Hans": "https://dokos.dev",
    },
  },
  verification: {
    google: "GOOGLE_VERIFICATION_CODE",
    other: {
      "msvalidate.01": ["BING_VERIFICATION_CODE"],
    },
  },
  manifest: "/manifest.json",
  openGraph: {
    title: "Jun Gu | KoS LLC — AI Software Engineer & Founder",
    description:
      "Japan-based software engineer building AI-powered apps, multi-agent systems, and LLM-driven tools. Ship fast. Solve real problems.",
    url: "https://dokos.dev",
    siteName: "Jun Gu | KoS LLC",
    locale: "en_US",
    alternateLocale: ["ja_JP", "zh_CN"],
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Jun Gu | KoS LLC — AI Software Engineer & Founder based in Japan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jun Gu | KoS LLC — AI Software Engineer",
    description:
      "Building AI-powered apps and multi-agent systems in Japan. Ship fast. Solve real problems.",
    creator: "@kossssss888",
    images: ["/opengraph-image"],
  },
  metadataBase: new URL("https://dokos.dev"),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <StructuredData />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body className="antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
