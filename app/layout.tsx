import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

/** Override with NEXT_PUBLIC_SITE_URL once the production domain is attached. */
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://muzammal-portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title:
    "Muhammad Muzammal Shaheen — Senior Penetration Tester | Web, API & Android VAPT",
  description:
    "Senior Penetration Tester with 2+ years of hands-on offensive security experience across web applications, REST & GraphQL APIs, Android mobile apps, network infrastructure and cloud. Available for remote contract and scoped VAPT audits.",
  keywords: [
    "penetration tester",
    "VAPT",
    "web application pentesting",
    "API security",
    "OWASP API Security Top 10",
    "Android mobile security",
    "SAST",
    "DAST",
    "Burp Suite",
    "Frida",
    "IDOR",
    "BOLA",
    "remote penetration tester",
  ],
  authors: [{ name: "Muhammad Muzammal Shaheen" }],
  creator: "Muhammad Muzammal Shaheen",
  openGraph: {
    type: "website",
    title: "Muhammad Muzammal Shaheen — Senior Penetration Tester",
    description:
      "Web, API & Android VAPT. Executive reporting, CVSS risk scoring, reproducible PoC chains and free verification re-tests.",
    siteName: "Muhammad Muzammal Shaheen",
    images: [{ url: "/profile.png", width: 400, height: 400 }],
  },
  twitter: {
    card: "summary",
    title: "Muhammad Muzammal Shaheen — Senior Penetration Tester",
    description:
      "Web, API & Android VAPT. Available for remote contract audits.",
    images: ["/profile.png"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#08090C",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${jetbrains.variable} bg-obsidian text-ink antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
