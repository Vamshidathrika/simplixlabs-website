import type { Metadata } from "next";
import { Manrope, Inter, Geist_Mono } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "SimplixLabs — Your existing systems. Working smarter. Together.",
  description:
    "SimplixLabs connects your existing software, automates business operations and engineers intelligent systems that turn disconnected tools into measurable business value.",
  icons: {
    icon: "/images/logo-mark.png",
    shortcut: "/images/logo-mark.png",
    apple: "/images/logo-mark.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${inter.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <link
          rel="preload"
          as="image"
          href="/images/hero-bg-2x.avif"
          type="image/avif"
          media="(min-width: 768px)"
          fetchPriority="high"
        />
        <link
          rel="preload"
          as="image"
          href="/images/hero-bg-mobile.jpg"
          type="image/jpeg"
          media="(max-width: 767px)"
          fetchPriority="high"
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#F6F5EF] text-[#181B22] selection:bg-[#465CE8]/15 selection:text-[#181B22]">
        {children}
      </body>
    </html>
  );
}
