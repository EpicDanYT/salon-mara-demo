import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { site } from "@/content/site";
import DemoBar from "@/components/DemoBar";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const fraunces = localFont({
  src: [
    { path: "../public/fonts/fraunces-latin-400-normal.woff2", weight: "400" },
    { path: "../public/fonts/fraunces-latin-500-normal.woff2", weight: "500" },
    { path: "../public/fonts/fraunces-latin-600-normal.woff2", weight: "600" },
    { path: "../public/fonts/fraunces-latin-700-normal.woff2", weight: "700" },
  ],
  variable: "--font-fraunces",
  display: "swap",
});

const inter = localFont({
  src: [
    { path: "../public/fonts/inter-latin-400-normal.woff2", weight: "400" },
    { path: "../public/fonts/inter-latin-500-normal.woff2", weight: "500" },
    { path: "../public/fonts/inter-latin-600-normal.woff2", weight: "600" },
  ],
  variable: "--font-inter",
  display: "swap",
});

const title = `${site.name} — Hair studio in ${site.suburb}, ${site.city}`;
const description = `${site.name} is a small hair studio in ${site.suburb}. Cutting, colour, balayage and treatments by ${site.stylist} and team.`;

export const metadata: Metadata = {
  title: { default: title, template: `%s | ${site.name}` },
  description,
  // A made-up business should not turn up in Google results.
  robots: { index: false, follow: true },
  openGraph: { title, description, type: "website", locale: "en_AU" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU" data-shade="cherry" className={`${fraunces.variable} ${inter.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-tint">
          Skip to content
        </a>
        <DemoBar />
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
