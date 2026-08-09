import type { Metadata } from "next";
import { Figtree, Fraunces } from "next/font/google";
import { SITE } from "@/lib/constants";
import "./globals.css";

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "CareerNest — Internships, Jobs, Freelance & Hackathons",
    template: "%s · CareerNest",
  },
  description: SITE.description,
  applicationName: "CareerNest",
  openGraph: {
    title: "CareerNest",
    description: SITE.description,
    type: "website",
    locale: "en_US",
    siteName: "CareerNest",
    images: [{ url: "/og-image.svg", width: 1200, height: 630, alt: "CareerNest" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "CareerNest",
    description: SITE.description,
    images: ["/og-image.svg"],
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${figtree.variable} ${fraunces.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
