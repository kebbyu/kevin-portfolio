import type { Metadata } from "next";
import { Comic_Relief } from "next/font/google";
import "./globals.css";

const comicRelief = Comic_Relief({
  weight: "400",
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
      <body>{children}</body>
    </html>
  );
}
