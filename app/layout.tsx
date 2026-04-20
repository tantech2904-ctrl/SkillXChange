// app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "SkillXChange - Learn Anything. Teach Everything.",
  description:
    "SkillXChange lets you trade skills instead of money. Teach what you know. Learn what you don't. Join the peer-to-peer skill exchange platform today.",
  keywords: "skill exchange, peer to peer learning, teach skills, learn skills, SkillCoins",
  authors: [{ name: "SkillXChange Team" }],
  openGraph: {
    title: "SkillXChange - Learn Anything. Teach Everything.",
    description: "Trade skills, not money. Join the peer-to-peer skill exchange platform.",
    type: "website",
    locale: "en_US",
    siteName: "SkillXChange",
  },
  twitter: {
    card: "summary_large_image",
    title: "SkillXChange - Learn Anything. Teach Everything.",
    description: "Trade skills, not money. Join the peer-to-peer skill exchange platform.",
  },
  viewport: "width=device-width, initial-scale=1",
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased bg-white text-gray-900`}>
        {children}
      </body>
    </html>
  );
}