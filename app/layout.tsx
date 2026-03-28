import type { Metadata } from "next";
import { Cinzel, Cormorant_Garamond, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cinzel",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://fatecoin.xyz"),
  title: "$FATE | Everything Is Fate",
  description: "Everything that led you here was fate. $FATE on Solana.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "192x192" },
    ],
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "$FATE | Everything Is Fate",
    description: "Everything that led you here was fate. $FATE on Solana.",
    images: [{ url: "/images/logo.jpeg", width: 512, height: 512, alt: "$FATE" }],
    type: "website",
    siteName: "$FATE",
  },
  twitter: {
    card: "summary_large_image",
    title: "$FATE | Everything Is Fate",
    description: "Everything that led you here was fate. $FATE on Solana.",
    images: [{ url: "/images/logo.jpeg", width: 512, height: 512, alt: "$FATE" }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${cormorant.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body style={{ background: "#06101e" }}>{children}</body>
    </html>
  );
}
