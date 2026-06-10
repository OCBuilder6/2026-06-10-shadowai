import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ShadowAI — AI Tool Governance for IT & Security Teams",
  description:
    "Discover every AI tool in your org, score security risk, and enforce policy — before shadow AI becomes a breach. Built for IT and security leaders navigating the age of AI sprawl.",
  openGraph: {
    title: "ShadowAI — AI Tool Governance for IT & Security Teams",
    description:
      "Stop shadow AI before it becomes a breach. Discover, assess, and govern AI tool usage across your org.",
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
      <body className={inter.className}>{children}</body>
    </html>
  );
}
