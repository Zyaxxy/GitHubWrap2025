import type { Metadata } from "next";
import { Analytics } from '@vercel/analytics/next';
import { DM_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Providers } from "./components/Providers";

const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "GitWrapped 2026: The Roast",
  description: "Your 2026 GitHub year in review—commit therapy, repo graveyard, coding rhythm, and a downloadable holographic trading card.",
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "GitWrapped 2026: The Roast",
    description: "Get roasted on your 2026 commits, languages, Friday deploys, and vibe-coding score.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "GitWrapped 2026: The Roast",
    description: "Get roasted on your 2026 GitHub history and download your 2026 developer trading card.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${spaceGrotesk.variable} ${dmMono.variable} antialiased`}
      >
        <Providers>
          {children}
        </Providers>
        <Analytics />
      </body>
    </html>
  );
}
