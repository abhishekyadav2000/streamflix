import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "StreamFlix - Watch Movies & TV Shows Online",
  description:
    "Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV. Award-winning originals, popular favorites, and exclusive content.",
  keywords: ["streaming", "movies", "tv shows", "entertainment", "watch online"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} font-sans antialiased bg-[#141414] text-white`}
      >
        {children}
      </body>
    </html>
  );
}
