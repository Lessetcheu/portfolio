import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Nayah Lessetcheu - Développeur Fullstack JavaScript | Portfolio",
  description:
    "Portfolio professionnel de Nayah Lessetcheu, développeur fullstack JavaScript diplômé de GetSmarter. Spécialisé en développement web, mobile et UI/UX design.",
  keywords:
    "Nayah Lessetcheu, développeur fullstack, JavaScript, React, Node.js, développement web, développement mobile, UI/UX design, GetSmarter, portfolio",
  authors: [{ name: "Nayah Lessetcheu" }],
  creator: "Nayah Lessetcheu",
  publisher: "Nayah Lessetcheu",
  openGraph: {
    title: "Nayah Lessetcheu - Développeur Fullstack JavaScript",
    description:
      "Portfolio professionnel de Nayah Lessetcheu, développeur fullstack JavaScript spécialisé en développement web, mobile et UI/UX design.",
    url: "https://nayah-lessetcheu.com",
    siteName: "Portfolio Nayah Lessetcheu",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Nayah Lessetcheu - Développeur Fullstack JavaScript",
      },
    ],
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nayah Lessetcheu - Développeur Fullstack JavaScript",
    description: "Portfolio professionnel de Nayah Lessetcheu, développeur fullstack JavaScript.",
    images: ["/og-image.jpg"],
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
  verification: {
    google: "your-google-verification-code",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <head>
        <link rel="canonical" href="https://nayah-lessetcheu.com" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        {/* EmailJS CDN - Chargé automatiquement quand nécessaire */}
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  )
}
