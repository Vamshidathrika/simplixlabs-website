import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact — Book a Technical Discovery Session",
  description:
    "Share your existing software stack and operational bottlenecks with SimplixLabs for a practical architecture perspective within one business day.",
  alternates: { canonical: "/contact" },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
