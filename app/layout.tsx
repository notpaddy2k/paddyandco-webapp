import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Paddy & Co. — Custom AI Agent Systems",
  description:
    "We build custom multi-agent Claude systems tailored to your organization and workflows. Not templates. Not off-the-shelf. Built for you.",
  keywords: [
    "AI agents",
    "Claude",
    "multi-agent systems",
    "AI consulting",
    "enterprise AI",
    "MCP integrations",
  ],
  authors: [{ name: "Paddy & Co." }],
  openGraph: {
    title: "Paddy & Co. — Custom AI Agent Systems",
    description:
      "We build custom multi-agent Claude systems tailored to your organization and workflows.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0D1117",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
