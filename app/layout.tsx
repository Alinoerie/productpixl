import type { Metadata } from "next";
export const dynamic = "force-dynamic";
import { DM_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { ThemeInit } from "@/components/ui/theme-toggle";
import { SiteHeader } from "@/components/marketing/site-header";
import { SiteFooter } from "@/components/marketing/site-footer";
import { FadeUp } from "@/components/ui/fade-up";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://productpixl.com"),
  title: "ProductPixl — AI product imagery for marketplace sellers",
  description:
    "Upload one product photo. Get studio-quality listing images for Amazon, eBay, Etsy and EU marketplaces. No photoshoot. No designer.",
  openGraph: {
    title: "ProductPixl — AI product imagery for marketplace sellers",
    description:
      "Upload one product photo. Get studio-quality listing images for Amazon, eBay, Etsy and EU marketplaces. No photoshoot. No designer.",
    siteName: "ProductPixl",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ProductPixl — AI product imagery for marketplace sellers",
    description:
      "Upload one product photo. Get studio-quality listing images for Amazon, eBay, Etsy and EU marketplaces. No photoshoot. No designer.",
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/logo.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${dmSans.variable} ${spaceGrotesk.variable} antialiased`}>
        <ThemeInit />
        <SiteHeader />
        <main id="main">
          <FadeUp>{children}</FadeUp>
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
