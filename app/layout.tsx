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
    "Muhammad Muzammal Shaheen | Senior Penetration Tester: Network, Mobile, Web, API & Cloud VAPT",
  description:
    "Senior Penetration Tester with 2+ years of hands-on offensive security experience across five core scopes: network infrastructure, Android and iOS mobile apps, web applications, REST & GraphQL APIs, and cloud with Microsoft 365 tenant security. Available for remote contract and scoped VAPT audits.",
  keywords: [
    "penetration tester",
    "VAPT",
    "network VAPT",
    "web application pentesting",
    "API security",
    "OWASP API Security Top 10",
    "Android mobile security",
    "iOS mobile security",
    "Microsoft 365 security assessment",
    "Entra ID security",
    "cloud security assessment",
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
    title: "Muhammad Muzammal Shaheen | Senior Penetration Tester",
    description:
      "Network, Mobile (Android & iOS), Web, API and Cloud / MS 365 VAPT. Executive reporting, CVSS risk scoring, reproducible PoC chains and free verification re-tests.",
    siteName: "Muhammad Muzammal Shaheen",
    images: [{ url: "/profile.webp", width: 2048, height: 2048 }],
  },
  twitter: {
    card: "summary",
    title: "Muhammad Muzammal Shaheen | Senior Penetration Tester",
    description:
      "Network, Mobile, Web, API and Cloud / MS 365 VAPT. Available for remote contract audits.",
    images: ["/profile.webp"],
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
