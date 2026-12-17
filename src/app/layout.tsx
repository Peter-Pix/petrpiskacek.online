import type { Metadata } from "next";
import "./globals.css";
import { Footer } from "@piskacek/ui";
import { GoogleAnalytics } from "@next/third-parties/google";

const defaultUrl = "https://petrpiskacek.online";

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(defaultUrl),
  title: "Petr Piskáček — příběh, vize, proč to dělám",
  description:
    "Na počítače jsem čekal celý život. Osobní příběh Petra Piskáčka o AI, technologiích, experimentech a myšlení.",
  keywords: [
    "Petr Piskáček",
    "AI příběh",
    "AI vize",
    "proč AI",
    "umělá inteligence",
    "automatizace",
    "člověk za AI",
  ],
  authors: [{ name: "Petr Piskáček" }],
  icons: {
    icon: [
      { url: "/favicon-32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon-48.png", type: "image/png", sizes: "48x48" },
      { url: "/favicon-64.png", type: "image/png", sizes: "64x64" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "Petr Piskáček — příběh, vize, proč to dělám",
    description: "Na počítače jsem čekal celý život. Příběh o AI, technologiích, experimentech a myšlení.",
    type: "website",
    locale: "cs_CZ",
    url: defaultUrl,
    images: [{ url: `${defaultUrl}/og-image.png`, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Petr Piskáček — příběh, vize, proč to dělám",
    description: "Na počítače jsem čekal celý život. Příběh o AI, technologiích, experimentech a myšlení.",
    images: [`${defaultUrl}/og-image.png`],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="cs" className="scroll-smooth" suppressHydrationWarning>
      <body className="min-h-screen bg-[var(--bg)] text-[var(--text)] antialiased selection:bg-gold/30 selection:text-white">
        <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID!} />
        {children}
        <Footer tagline="AI, psychologie a kód." />
      </body>
    </html>
  );
}
