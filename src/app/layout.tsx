import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://kilocaptcha.liviogama.com"
  ),
  title: {
    default: "KiloCaptcha — Proof of Humanity",
    template: "%s | KiloCaptcha",
  },
  description:
    "Humorous proof-of-humanity captcha. Enter the same password twice to prove you're human — only a human would do that.",
  keywords: [
    "captcha",
    "proof of humanity",
    "human verification",
    "password captcha",
    "kilocaptcha",
    "kilo.ai",
    "hackathon",
  ],
  authors: [{ name: "Kilo" }],
  creator: "Kilo",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "KiloCaptcha",
    title: "KiloCaptcha — Proof of Humanity",
    description:
      "Enter the same password twice to prove you're human. Only a human would do that.",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "KiloCaptcha",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "KiloCaptcha — Proof of Humanity",
    description:
      "Enter the same password twice to prove you're human. Only a human would do that.",
    images: ["/opengraph-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/icon.svg",
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jetbrainsMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
