import type { Metadata } from "next";
import { Geist, Geist_Mono, Comic_Relief } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const comicRelief = Comic_Relief({
  weight: "400",
  variable: "--font-comic-relief",
  subsets: ["latin"],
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
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${comicRelief.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
