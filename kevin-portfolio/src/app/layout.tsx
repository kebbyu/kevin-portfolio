import type { Metadata } from "next";
import { Comic_Relief } from "next/font/google";
import "./globals.css";
import localFont from 'next/font/local';

const comicRelief = Comic_Relief({
  weight: "400",
  variable: "--font-comic-relief",
  subsets: ["latin"],
  display: 'swap',
  adjustFontFallback: false
});

const oldRoblox = localFont({
  src: '../../public/fonts/OldRobloxFont.ttf',
  variable: '--font-old-roblox',
});

export const metadata: Metadata = {
  title: "KHin Portfolio",
  description: "Kevin Hin's Portfolio Website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={comicRelief.className}>
      <body>
        {children}
      </body>
    </html>
  );
}
