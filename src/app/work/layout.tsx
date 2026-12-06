import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Work & Case Studies — Measurable Sector Outcomes",
  description:
    "Explore anonymized sector case studies showing how SimplixLabs eliminates manual handoffs, cuts operational cost, and accelerates turnaround.",
  alternates: { canonical: "/work" },
};

export default function WorkLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
