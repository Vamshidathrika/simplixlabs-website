import type { Metadata } from "next";
import { BreadcrumbJsonLd } from "@/components/ui/breadcrumb-jsonld";

export const metadata: Metadata = {
  title: "Resources — AI & Systems Playbooks",
  description:
    "Field notes, implementation guides, and reference architectures on connecting ERP, CRM, finance, and AI workflows.",
  alternates: { canonical: "/resources" },
  openGraph: {
    url: "/resources",
    title: "Resources — AI & Systems Playbooks | SimplixLabs",
    description:
      "Field notes, implementation guides, and reference architectures on connecting ERP, CRM, finance, and AI workflows.",
  },
  twitter: {
    title: "Resources — AI & Systems Playbooks | SimplixLabs",
    description:
      "Field notes, implementation guides, and reference architectures on connecting ERP, CRM, finance, and AI workflows.",
  },
};

export default function ResourcesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <BreadcrumbJsonLd name="Resources" path="/resources" />
      {children}
    </>
  );
}
