import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://visheshanand.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Vishesh Anand — Software Engineer",
    template: "%s | Vishesh Anand",
  },
  description:
    "Portfolio of Vishesh Anand, Junior Software Engineer at Vigocare building mobile apps in Kotlin, Jetpack Compose, and Flutter alongside full-stack Next.js platforms.",
  keywords: [
    "Vishesh Anand",
    "Software Engineer",
    "Kotlin",
    "Jetpack Compose",
    "Flutter",
    "Next.js",
    "TypeScript",
    "Vigocare",
  ],
  openGraph: {
    type: "website",
    title: "Vishesh Anand — Software Engineer",
    description:
      "Mobile (Kotlin, Jetpack Compose, Flutter) & Full-Stack (Next.js, TypeScript) Engineer.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
        />
      </head>
      <body className="min-h-full bg-background text-foreground">{children}</body>
    </html>
  );
}
