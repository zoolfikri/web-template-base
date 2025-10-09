import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Web Template Base",
  description: "A modern, reusable web template built with Next.js, TypeScript, and Tailwind CSS. Perfect for quickly starting new web projects.",
  keywords: ["next.js", "react", "typescript", "tailwind css", "web template"],
  authors: [{ name: "Zool Fikri" }],
  creator: "Zool Fikri",
  publisher: "Zool Fikri",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://github.com/zoolfikri/web-template-base",
    title: "Web Template Base",
    description: "A modern, reusable web template built with Next.js, TypeScript, and Tailwind CSS.",
    siteName: "Web Template Base",
  },
  twitter: {
    card: "summary_large_image",
    title: "Web Template Base",
    description: "A modern, reusable web template built with Next.js, TypeScript, and Tailwind CSS.",
  },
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
        <div className="relative flex min-h-screen flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
