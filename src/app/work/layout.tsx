import type { Metadata } from "next";
import { BreadcrumbJsonLd } from "@/components/ui/breadcrumb-jsonld";

export const metadata: Metadata = {
  title: "Case Studies — Measurable Sector Outcomes",
  description:
    "Explore anonymized sector case studies showing how SimplixLabs eliminates manual handoffs, cuts operational cost, and accelerates turnaround.",
  alternates: { canonical: "/work" },
  openGraph: {
    url: "/work",
    title: "Case Studies — Measurable Sector Outcomes | SimplixLabs",
    description:
      "Explore anonymized sector case studies showing how SimplixLabs eliminates manual handoffs, cuts operational cost, and accelerates turnaround.",
  },
  twitter: {
    title: "Case Studies — Measurable Sector Outcomes | SimplixLabs",
    description:
      "Anonymized sector case studies across Real Estate, Retail, Coworking, Healthcare, Logistics, and Professional Services.",
  },
};

export default function WorkLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <BreadcrumbJsonLd name="Work & Case Studies" path="/work" />
      {children}
    </>
  );
}
