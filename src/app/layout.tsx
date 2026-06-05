import type { Metadata } from "next";
import "./globals.css";
import "@fontsource/dm-mono/300.css";
import "@fontsource/dm-mono/400.css";
import "@fontsource/dm-mono/500.css";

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
      "Upload one product photo. Get studio-quality listing images for Amazon, eBay, Etsy and EU marketplaces.",
  },
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Satoshi via Fontshare (not on Google Fonts) */}
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f%5B%5D=satoshi@400,500,700,900&display=swap"
        />
        {/* theme-color — Safari/iOS address bar. Hexes match --bg in globals.css. */}
        <meta name="theme-color" media="(prefers-color-scheme: light)" content="#FAFAF8" />
        <meta name="theme-color" media="(prefers-color-scheme: dark)" content="#0F0E0D" />
        {/* No-flash dark mode: set html.dark before hydration */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var s=localStorage.getItem('productpixl-theme');var m=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches;var d=s?s==='dark':m;if(d){document.documentElement.classList.add('dark');document.documentElement.style.colorScheme='dark';}else{document.documentElement.style.colorScheme='light';}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="antialiased" style={{ fontFamily: "'Satoshi', system-ui, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
