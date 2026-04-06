import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Light CMS — Manage Your Business with Elegance",
  description: "A fast, modern, and beautiful CMS for small businesses and freelancers.",
  keywords: ["CMS", "nextjs", "business dashboard", "gallery management"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-[family-name:var(--font-inter)] bg-dark text-light-text">
        {children}
      </body>
    </html>
  );
}
