import type { Metadata } from "next";
import { Cormorant_Garamond, Syne } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Madelyne Ondiso — Digital Marketer & Digital Strategist",
  description:
    "Creative Social Media Manager and Digital Marketing Strategist based in Kenya. Specializing in brand growth, content strategy, and multi-platform campaigns.",
  keywords: [
    "Madelyne Ondiso",
    "Social Media Manager Kenya",
    "Digital Marketing Strategist",
    "Content Creator Kenya",
    "Instagram Marketing",
    "TikTok Strategy",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${syne.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased">{children}</body>
    </html>
  );
}
