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

const BASE_URL = "https://www.simplixlabs.in";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "SimplixLabs — Your existing systems. Working smarter. Together.",
    template: "%s | SimplixLabs",
  },
  description:
    "SimplixLabs connects your existing software, automates business operations and engineers intelligent systems that turn disconnected tools into measurable business value.",
  alternates: {
    canonical: "./",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: BASE_URL,
    siteName: "SimplixLabs",
    title: "SimplixLabs — Your existing systems. Working smarter. Together.",
    description:
      "Business transformation, AI automation, and digital engineering that turn your existing CRM, ERP, finance, and messaging stack into one intelligent operating layer.",
    images: [
      {
        url: "/images/architecture-cta.jpg",
        width: 1200,
        height: 630,
        alt: "SimplixLabs — Intelligent Business Systems & Automation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SimplixLabs — Your existing systems. Working smarter. Together.",
    description:
      "Connect your existing software, automate key workflows, and turn operational complexity into measurable ROI.",
    images: ["/images/architecture-cta.jpg"],
  },
  icons: {
    icon: "/images/logo-mark.png",
    shortcut: "/images/logo-mark.png",
    apple: "/images/logo-mark.png",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${BASE_URL}/#organization`,
      name: "SimplixLabs",
      url: BASE_URL,
      logo: `${BASE_URL}/images/logo-mark.png`,
      email: "hello@simplixlabs.com",
      description:
        "SimplixLabs is a business transformation, AI automation, and digital engineering studio that connects existing enterprise software into a unified intelligence layer.",
      knowsAbout: [
        "Business Transformation",
        "AI Automation",
        "Digital Engineering",
        "Enterprise System Integration",
        "Workflow Orchestration",
        "Document AI",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${BASE_URL}/#website`,
      url: BASE_URL,
      name: "SimplixLabs",
      inLanguage: "en",
      description:
        "SimplixLabs connects your existing software, automates business operations and engineers intelligent systems that turn disconnected tools into measurable business value.",
      publisher: { "@id": `${BASE_URL}/#organization` },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${BASE_URL}/#service`,
      name: "SimplixLabs",
      url: BASE_URL,
      provider: { "@id": `${BASE_URL}/#organization` },
      serviceType: [
        "Business Transformation",
        "AI Workflow Automation",
        "Custom API & System Integration",
        "Document Intelligence",
      ],
    },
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
