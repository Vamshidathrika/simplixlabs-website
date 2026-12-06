import type { Metadata } from "next";
import { BreadcrumbJsonLd } from "@/components/ui/breadcrumb-jsonld";

export const metadata: Metadata = {
  title: "Contact — Book a Technical Discovery Session",
  description:
    "Share your existing software stack and operational bottlenecks with SimplixLabs for a practical architecture perspective within one business day.",
  alternates: { canonical: "/contact" },
  openGraph: {
    url: "/contact",
    title: "Contact — Book a Technical Discovery Session | SimplixLabs",
    description:
      "Share your existing software stack and operational bottlenecks with SimplixLabs for a practical architecture perspective within one business day.",
    images: [
      {
        url: "/images/architecture-cta.jpg",
        width: 1200,
        height: 630,
        alt: "Contact SimplixLabs — Technical Discovery Session",
      },
    ],
  },
  twitter: {
    title: "Contact — Book a Technical Discovery Session | SimplixLabs",
    description:
      "Share your existing stack and operational bottlenecks for a practical architecture perspective within one business day.",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <BreadcrumbJsonLd name="Contact" path="/contact" />
      {children}
    </>
  );
}
