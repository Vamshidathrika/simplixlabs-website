import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resources — AI Automation & Systems Playbooks",
  description:
    "Field notes, implementation guides, and reference architectures on connecting ERP, CRM, finance, and AI workflows.",
  alternates: { canonical: "/resources" },
};

export default function ResourcesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
