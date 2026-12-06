import React from "react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Industries — Operational Blueprints by Sector",
  description:
    "See how SimplixLabs adapts AI automation and system integration for Real Estate, Coworking, Retail, Finance & Administration, and Professional Services.",
  alternates: { canonical: "/industries" },
  openGraph: {
    url: "/industries",
    title: "Industries — Operational Blueprints by Sector | SimplixLabs",
    description:
      "See how SimplixLabs adapts AI automation and system integration for Real Estate, Coworking, Retail, Finance & Administration, and Professional Services.",
    images: [
      {
        url: "/images/architecture-cta.jpg",
        width: 1200,
        height: 630,
        alt: "SimplixLabs — Industry Operational Blueprints",
      },
    ],
  },
  twitter: {
    title: "Industries — Operational Blueprints by Sector | SimplixLabs",
    description:
      "Operational blueprints tailored to Real Estate, Coworking, Retail, Finance, and Professional Services.",
  },
};
import {
  Building2,
  Briefcase,
  ShoppingBag,
  Landmark,
  Users,
  ArrowUpRight,
  ArrowRight,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { EditorialReveal } from "@/components/ui/editorial-reveal";
import { BorderBeam } from "@/components/ui/border-beam";
import { BreadcrumbJsonLd } from "@/components/ui/breadcrumb-jsonld";
import { EngineeringTrustStrip } from "@/components/ui/engineering-trust-strip";

const industries = [
  {
    id: "real-estate",
    name: "Real Estate",
    icon: Building2,
    surface: "#E8EAFB",
    headline: "Lead-to-lease orchestration across portals, WhatsApp, and ERP.",
    challenge:
      "Property inquiries arrive from listing portals, WhatsApp, and walk-ins—while site visits, unit inventory, and booking paperwork live in disconnected sheets.",
    stack: ["Salesforce / Zoho", "WhatsApp", "ERP", "Document AI"],
    before: "Manual lead assignment & delayed site-visit follow-ups.",
    layer: "Instant WhatsApp AI qualification, unit-availability sync & automated KYC.",
    after: "Faster prospect response and unified pipeline visibility across projects.",
  },
  {
    id: "coworking",
    name: "Coworking",
    icon: Users,
    surface: "#F0F2DC",
    headline: "Automated member onboarding, billing, and multi-center operations.",
    challenge:
      "Managing desk inventory, recurring invoices, access provisioning, and support requests across multiple locations creates heavy admin overhead.",
    stack: ["Stripe", "Zoho", "Slack", "Workspace"],
    before: "Disconnected billing, manual access setup & fragmented center reporting.",
    layer: "Automated contract-to-Stripe billing, access triggers & unified occupancy telemetry.",
    after: "Consistent member experience and real-time multi-location visibility.",
  },
  {
    id: "retail",
    name: "Retail",
    icon: ShoppingBag,
    surface: "#E7EBF9",
    headline: "Synchronized omnichannel inventory, orders, and vendor workflows.",
    challenge:
      "Store POS, e-commerce storefronts, warehouse stock, and supplier purchase orders drift out of sync during peak demand.",
    stack: ["SAP", "Stripe", "WhatsApp", "Inventory APIs"],
    before: "Stock discrepancies, manual PO creation & delayed order updates.",
    layer: "Real-time inventory sync, automated reorder triggers & WhatsApp order alerts.",
    after: "Accurate stock levels and faster fulfillment across every channel.",
  },
  {
    id: "finance",
    name: "Finance & Administration",
    icon: Landmark,
    surface: "#F0F2DC",
    headline: "Zero-touch invoice processing, reconciliation, and audit trails.",
    challenge:
      "Finance teams spend days matching vendor PDFs against purchase orders, chasing approvals over email, and reconciling payment gateways.",
    stack: ["SAP", "Stripe", "Microsoft", "Document AI"],
    before: "Manual PDF data entry, email approval bottlenecks & month-end crunch.",
    layer: "OCR + AI extraction, 3-way PO matching & Slack/Teams approval routing.",
    after: "Clean ledger entries, faster close cycles, and complete auditability.",
  },
  {
    id: "professional-services",
    name: "Professional Services",
    icon: Briefcase,
    surface: "#E8EAFB",
    headline: "Connected client intake, resource allocation, and milestone billing.",
    challenge:
      "Once a deal closes in CRM, project kickoff, timesheets, deliverable tracking, and milestone invoicing require manual coordination.",
    stack: ["Salesforce", "Microsoft", "Slack", "Stripe"],
    before: "CRM-to-delivery handoff gaps and delayed milestone invoicing.",
    layer: "Automated project workspace provisioning, SLA alerts & billing triggers.",
    after: "Higher utilization and seamless handoffs from sales to delivery.",
  },
];

export default function IndustriesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F6F5EF] text-[#0B0E26]">
      <BreadcrumbJsonLd name="Industries" path="/industries" />
      <Navbar />

      <main className="flex-1">
        {/* Header */}
        <section className="hero-atmosphere border-b border-[#E5E5DE] pt-12 pb-12 md:pt-16 md:pb-16">
          <EditorialReveal immediate className="mx-auto max-w-[1320px] px-5 md:px-8 lg:px-14">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-[740px]">
                <p className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.14em] text-[#465CE8]">
                  INDUSTRIES
                </p>
                <h1 className="mt-3 font-display text-[clamp(34px,4.2vw,56px)] font-extrabold leading-[1.06] tracking-[-0.035em] text-[#0B0E26]">
                  Operational blueprints tailored to your sector.
                </h1>
                <p className="mt-4 text-[16px] leading-[1.6] text-[#0B0E26]/75">
                  Every industry has its own legacy tools, compliance rules, and
                  customer touchpoints. We adapt the SimplixLabs intelligence
                  layer to the realities of your domain.
                </p>
              </div>

              {/* Quick Anchor Pills */}
              <div className="flex flex-wrap gap-2">
                {industries.map((ind) => (
                  <a
                    key={ind.id}
                    href={`#${ind.id}`}
                    className="btn-glass-light rounded-full px-3.5 py-1.5 text-[12.5px] font-medium text-[#0B0E26] hover:text-[#465CE8]"
                  >
                    {ind.name}
                  </a>
                ))}
              </div>
            </div>
          </EditorialReveal>
        </section>

        {/* Industry Dossiers */}
        <section className="py-12 md:py-16">
          <div className="mx-auto max-w-[1320px] px-5 md:px-8 lg:px-14 flex flex-col gap-8">
            {industries.map((ind, idx) => {
              const Icon = ind.icon;
              return (
                <EditorialReveal key={ind.id} delay={idx * 0.05}>
                <article
                  id={ind.id}
                  className="scroll-mt-24 rounded-[24px] border border-[#E5E5DE] bg-white p-6 md:p-9 shadow-editorial transition-colors duration-200 hover:border-[#465CE8]/30"
                >
                  <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
                    {/* Left Summary */}
                    <div className="lg:col-span-5">
                      <div className="flex items-center gap-3">
                        <span
                          style={{ backgroundColor: ind.surface }}
                          className="flex h-10 w-10 items-center justify-center rounded-[11px] text-[#465CE8]"
                        >
                          <Icon className="h-5 w-5" strokeWidth={1.85} />
                        </span>
                        <span className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.12em] text-[#777D88]">
                          {ind.name}
                        </span>
                      </div>

                      <h2 className="mt-4 font-display text-[22px] md:text-[25px] font-extrabold leading-[1.18] tracking-[-0.025em] text-[#0B0E26]">
                        {ind.headline}
                      </h2>

                      <p className="mt-3 text-[14.5px] leading-[1.6] text-[#0B0E26]/75">
                        {ind.challenge}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {ind.stack.map((tool) => (
                          <span
                            key={tool}
                            className="rounded-[8px] border border-[#E5E5DE] bg-[#F6F5EF] px-2.5 py-1 text-[11.5px] font-medium text-[#0B0E26]/80"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Right 3-Stage Mini Transformation Flow */}
                    <div className="lg:col-span-7 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                      <div className="rounded-[16px] border border-[#E5E5DE] bg-[#F6F5EF] p-4.5">
                        <p className="font-mono-label text-[10px] font-semibold uppercase tracking-[0.12em] text-[#777D88]">
                          EXISTING FRICTION
                        </p>
                        <p className="mt-2.5 text-[13.5px] leading-[1.55] text-[#0B0E26]/80">
                          {ind.before}
                        </p>
                      </div>

                      <div className="relative rounded-[16px] border border-[#DFE3FC] bg-[#E8EAFB]/75 p-4.5">
                        <p className="font-mono-label text-[10px] font-semibold uppercase tracking-[0.12em] text-[#465CE8]">
                          SIMPLIXLABS LAYER
                        </p>
                        <p className="mt-2.5 text-[13.5px] leading-[1.55] text-[#0B0E26]">
                          {ind.layer}
                        </p>
                        <ArrowRight className="hidden sm:block absolute -right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#465CE8] bg-white rounded-full p-0.5" />
                      </div>

                      <div className="rounded-[16px] border border-[#E2E6C5] bg-[#F0F2DC]/85 p-4.5">
                        <p className="font-mono-label text-[10px] font-semibold uppercase tracking-[0.12em] text-[#5C6E1B]">
                          TARGET OUTCOME
                        </p>
                        <p className="mt-2.5 text-[13.5px] leading-[1.55] text-[#0B0E26]">
                          {ind.after}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
                </EditorialReveal>
              );
            })}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="pb-16">
          <EditorialReveal className="mx-auto max-w-[1320px] px-5 md:px-8 lg:px-14">
            <BorderBeam
              color="#929AE8"
              length={18}
              thickness={1.5}
              speed={6}
              className="relative overflow-hidden flex flex-col items-start justify-between gap-6 rounded-[22px] bg-[#0B0E26] p-8 md:flex-row md:items-center md:p-10 text-white shadow-editorial"
            >
              <div className="film-grain-overlay absolute inset-0" aria-hidden="true" />
              <div className="relative z-10">
                <h2 className="font-display text-[24px] md:text-[28px] font-extrabold tracking-[-0.025em]">
                  Don&apos;t see your exact vertical?
                </h2>
                <p className="mt-1.5 text-[14.5px] text-white/75">
                  Our architecture adapts to any stack with APIs, databases, or
                  document workflows.
                </p>
              </div>
              <Link
                href="/contact"
                className="btn-glass-light relative z-10 inline-flex h-11 shrink-0 items-center gap-2 rounded-[11px] px-5 text-[14px] font-semibold text-[#0B0E26]"
              >
                <span>Talk to our engineers</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </BorderBeam>
          </EditorialReveal>
        </section>

        <EngineeringTrustStrip compact />
      </main>

      <Footer />
    </div>
  );
}
