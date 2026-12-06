import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Solutions — Problem-First Operational Architectures",
  description:
    "Inspect SimplixLabs solutions for Intelligent Lead Management, Document Intelligence, Workflow Automation, Operational Intelligence, and System Integration.",
  alternates: { canonical: "/solutions" },
};

export default function SolutionsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
