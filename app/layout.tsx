import type { Metadata } from "next";
import { Fraunces, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const fraun = Fraunces({
  variable: "--font-fraun",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const body = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lazcano Gardening Service — Fresno Family Lawn Care",
  description:
    "Father-and-son lawn care and landscaping in Fresno, Clovis and the Central Valley. 4.7 stars across 36 Google reviews. Steven Lazcano and his dad, reliable every week.",
  openGraph: {
    title: "Lazcano Gardening Service — Fresno Family Lawn Care",
    description:
      "Weekly mowing, reseeding, sprinkler care and yard cleanup from a father-and-son crew. 36 five-star reviews. Central Valley since Steven's first mower.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${fraun.variable} ${body.variable} ${mono.variable} antialiased`}
    >
      <body className="min-h-[100dvh] flex flex-col">
        <a href="#main" className="skip-link">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
