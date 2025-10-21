import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SmileTech Pro - Revolutionary Smart Toothbrush | Transform Your Oral Care",
  description: "Experience the future of oral care with SmileTech Pro. AI-powered toothbrush with sonic technology, smart pressure sensors, and professional-grade cleaning. 30-day money-back guarantee.",
  keywords: "smart toothbrush, electric toothbrush, oral care, dental hygiene, sonic toothbrush, AI toothbrush, teeth cleaning, gum health",
  authors: [{ name: "SmileTech" }],
  creator: "SmileTech",
  publisher: "SmileTech",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://smiletech.com',
    title: 'SmileTech Pro - Revolutionary Smart Toothbrush',
    description: 'Transform your oral care with AI-powered toothbrush technology. 31,000 brush strokes per minute, smart sensors, and professional results.',
    siteName: 'SmileTech',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'SmileTech Pro Smart Toothbrush',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SmileTech Pro - Revolutionary Smart Toothbrush',
    description: 'AI-powered oral care technology. Transform your dental routine with professional-grade cleaning.',
    creator: '@smiletech',
    images: ['/twitter-image.jpg'],
  },

  verification: {
    google: 'your-google-verification-code',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
