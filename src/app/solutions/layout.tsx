import type { Metadata } from "next";
import { BreadcrumbJsonLd } from "@/components/ui/breadcrumb-jsonld";

export const metadata: Metadata = {
  title: "Solutions — AI & Workflow Architectures",
  description:
    "Inspect SimplixLabs solutions for Lead Management, Document Intelligence, Workflow Automation, Operational Intelligence, and System Integration.",
  alternates: { canonical: "/solutions" },
  openGraph: {
    url: "/solutions",
    title: "Solutions — AI & Workflow Architectures | SimplixLabs",
    description:
      "Inspect SimplixLabs solutions for Lead Management, Document Intelligence, Workflow Automation, Operational Intelligence, and System Integration.",
  },
  twitter: {
    title: "Solutions — AI & Workflow Architectures | SimplixLabs",
    description:
      "Problem-first architectures for Lead Management, Document Intelligence, Workflow Automation, and System Integration.",
  },
};

export default function SolutionsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <BreadcrumbJsonLd name="Solutions" path="/solutions" />
      {children}
    </>
  );
}
