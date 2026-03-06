import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "../lib/LanguageContext";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Jun Gu | 合同会社KoS",
  description:
    "Software Engineer and founder of KoS LLC. Building apps that solve everyday problems. Based in Japan.",
  keywords: ["software engineer", "founder", "Japan", "KoS", "mobile apps", "web development"],
  authors: [{ name: "Jun Gu" }],
  openGraph: {
    title: "Jun Gu | 合同会社KoS",
    description: "Ship fast. Solve real problems.",
    url: "https://dokos.dev",
    siteName: "KoS",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Jun Gu | 合同会社KoS",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jun Gu | 合同会社KoS",
    description: "Ship fast. Solve real problems.",
    creator: "@kossssss888",
    images: ["/og-image.png"],
  },
  metadataBase: new URL("https://dokos.dev"),
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
