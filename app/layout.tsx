import './globals.css';
import type { Metadata } from 'next';
import { Inter, Cormorant_Garamond } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-serif',
  weight: ['300', '400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: "Papa's Doll - A Digital Memory Tribute",
  description: "A daughter's love letter to her father - a timeless digital memory tribute preserving memories, emotions, and the eternal father-daughter bond.",
  keywords: ['memorial', 'tribute', 'father', 'daughter', 'memory', 'love', 'family'],
  authors: [{ name: 'A Daughter' }],
  openGraph: {
    title: "Papa's Doll - A Digital Memory Tribute",
    description: "A daughter's love letter to her father - a timeless digital memory tribute.",
    type: 'website',
    locale: 'en_US',
    siteName: "Papa's Doll",
  },
  twitter: {
    card: 'summary_large_image',
    title: "Papa's Doll - A Digital Memory Tribute",
    description: "A daughter's love letter to her father - a timeless digital memory tribute.",
  },
  robots: {
    index: true,
    follow: true,
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
  },
  themeColor: '#050505',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={`font-sans bg-dark-primary text-white antialiased ${inter.className}`}>
        {children}
      </body>
    </html>
  );
}
