import type { Metadata } from "next";
import "./globals.css";

const basePath = process.env.GITHUB_PAGES === "true" ? "/setwise-landing" : "";

export const metadata: Metadata = {
  title: "Setwise — Tokenized portfolios, made simple",
  description:
    "Build, buy and trade self-rebalancing portfolios of tokenized stocks, commodities and crypto in a single transaction.",
  other: {
    "codex-preview": "development",
  },
  icons: {
    icon: `${basePath}/favicon.svg`,
    shortcut: `${basePath}/favicon.svg`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
