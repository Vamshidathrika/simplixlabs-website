"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Layers } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { EditorialReveal } from "@/components/ui/editorial-reveal";

const categories = [
  "All",
  "Business Transformation",
  "AI Automation",
  "Digital Engineering",
] as const;

const caseStudies = [
  {
    id: "multi-channel-lead-engine",
    category: "AI Automation",
    sector: "Multi-Location Real Estate",
    title: "Unified WhatsApp & Portal Lead Qualification Engine",
    bg: "#E8EAFB",
    challenge:
      "High inbound inquiry volume across property portals and WhatsApp resulted in manual spreadsheet tracking and slow sales follow-ups.",
    existingProcess:
      "Agents manually copied portal CSV exports into CRM and messaged prospects individually.",
    problemsIdentified:
      "Duplicate lead records, inconsistent qualification criteria, and zero SLA visibility.",
    proposedSolution:
      "Deploy an automated intake + AI qualification layer integrated directly with CRM and rep messaging.",
    architecture:
      "Portal Webhooks + WhatsApp API → AI Qualification Agent → Salesforce/Zoho Deduplication → Slack Assignment Alerts",
    implementation:
      "Built idempotent webhook ingestion, structured intent scoring, and automated calendar booking links.",
    verifiedOutcome:
      "Instant automated first response and 100% structured CRM capture (metrics customizable per deployment).",
  },
  {
    id: "erp-invoice-intelligence",
    category: "Business Transformation",
    sector: "Distribution & Retail Operations",
    title: "Automated Invoice Extraction & 3-Way ERP Matching",
    bg: "#F0F2DC",
    challenge:
      "Finance teams manually keyed hundreds of multi-page vendor PDFs into ERP each week.",
    existingProcess:
      "Invoices arrived in shared inboxes, were printed or downloaded, and checked manually against POs.",
    problemsIdentified:
      "High manual keying effort, delayed vendor settlements, and difficulty auditing discrepancies.",
    proposedSolution:
      "Introduce Document AI extraction paired with automated purchase-order validation rules.",
    architecture:
      "Inbox Listener → OCR & Schema Extraction → 3-Way PO/GRN Validator → Exception Queue → SAP Sync",
    implementation:
      "Configured confidence thresholds, line-item tax validation, and one-click Slack/Teams exception approvals.",
    verifiedOutcome:
      "Structured ERP entry with human-in-the-loop review reserved strictly for flagged discrepancies.",
  },
  {
    id: "unified-ops-middleware",
    category: "Digital Engineering",
    sector: "Coworking & Flexible Workspaces",
    title: "Custom Billing, Access & Occupancy Integration Hub",
    bg: "#E7EBF9",
    challenge:
      "Member contracts, recurring Stripe payments, and center occupancy data lived in separate disconnected tools.",
    existingProcess:
      "Center managers reconciled spreadsheets weekly and provisioned member access manually.",
    problemsIdentified:
      "Billing delays, manual provisioning errors, and lack of real-time portfolio utilization metrics.",
    proposedSolution:
      "Engineer a central event-driven middleware syncing CRM, billing, and operational dashboards.",
    architecture:
      "CRM Deal Won → Contract Webhook → Stripe Subscription Engine → Access Provisioning API → Ops Telemetry",
    implementation:
      "TypeScript integration service with retry queues, webhook signature verification, and executive reporting.",
    verifiedOutcome:
      "Automated contract-to-billing handoff and unified real-time visibility across centers.",
  },
];

export default function WorkPage() {
  const [filter, setFilter] = useState<(typeof categories)[number]>("All");

  const visible =
    filter === "All"
      ? caseStudies
      : caseStudies.filter((c) => c.category === filter);

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F5EF] text-[#0B0E26]">
      <Navbar />

      <main className="flex-1">
        {/* Header + Filter Bar */}
        <section className="hero-atmosphere pt-12 pb-10 md:pt-16 md:pb-12">
          <EditorialReveal immediate className="mx-auto max-w-[1320px] px-5 md:px-8 lg:px-14">
            <p className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.14em] text-[#465CE8]">
              WORK & ARCHITECTURES
            </p>
            <h1 className="mt-3 max-w-[780px] font-display text-[clamp(34px,4.2vw,56px)] font-extrabold leading-[1.06] tracking-[-0.035em] text-[#0B0E26]">
              Engineering blueprints built for measurable operations.
            </h1>
            <p className="mt-4 max-w-[600px] text-[16px] leading-[1.6] text-[#0B0E26]/75">
              Each engagement starts with an existing business bottleneck, maps
              the real system constraints, and ships a production intelligence
              layer.
            </p>

            {/* Filter Pills */}
            <div className="mt-8 flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
                    filter === cat
                      ? "bg-[#0B0E26] text-white"
                      : "border border-[#E5E5DE] bg-white text-[#0B0E26] hover:border-[#465CE8]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </EditorialReveal>
        </section>

        {/* Case Study Breakdowns */}
        <section className="pb-16 md:pb-20">
          <div className="mx-auto max-w-[1320px] px-5 md:px-8 lg:px-14 flex flex-col gap-8">
            {visible.map((cs, idx) => (
              <EditorialReveal key={cs.id} delay={idx * 0.05}>
              <article
                className="rounded-[24px] border border-[#E5E5DE] bg-white p-6 md:p-9 shadow-editorial transition-colors duration-200 hover:border-[#465CE8]/30"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E5DE] pb-5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      style={{ backgroundColor: cs.bg }}
                      className="rounded-full px-3 py-1 text-[11.5px] font-semibold text-[#0B0E26]"
                    >
                      {cs.category}
                    </span>
                    <span className="font-mono-label text-[11px] uppercase tracking-[0.1em] text-[#777D88]">
                      {cs.sector}
                    </span>
                  </div>

                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#465CE8] hover:underline"
                  >
                    <span>Request similar architecture</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <h2 className="mt-5 font-display text-[23px] md:text-[28px] font-extrabold tracking-[-0.025em] text-[#0B0E26]">
                  {cs.title}
                </h2>

                {/* 4-Column Engineering Detail Grid */}
                <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
                  <div className="rounded-[14px] border border-[#E5E5DE] bg-[#F6F5EF] p-4">
                    <p className="font-mono-label text-[10px] font-semibold uppercase tracking-[0.12em] text-[#777D88]">
                      BUSINESS CHALLENGE
                    </p>
                    <p className="mt-2 text-[13.5px] leading-[1.55] text-[#0B0E26]/82">
                      {cs.challenge}
                    </p>
                  </div>

                  <div className="rounded-[14px] border border-[#E5E5DE] bg-[#F6F5EF] p-4">
                    <p className="font-mono-label text-[10px] font-semibold uppercase tracking-[0.12em] text-[#777D88]">
                      PROBLEMS IDENTIFIED
                    </p>
                    <p className="mt-2 text-[13.5px] leading-[1.55] text-[#0B0E26]/82">
                      {cs.problemsIdentified}
                    </p>
                  </div>

                  <div className="rounded-[14px] border border-[#DFE3FC] bg-[#E8EAFB]/60 p-4">
                    <p className="font-mono-label text-[10px] font-semibold uppercase tracking-[0.12em] text-[#465CE8]">
                      IMPLEMENTATION
                    </p>
                    <p className="mt-2 text-[13.5px] leading-[1.55] text-[#0B0E26]/85">
                      {cs.implementation}
                    </p>
                  </div>

                  <div className="rounded-[14px] border border-[#E2E6C5] bg-[#F0F2DC]/80 p-4">
                    <p className="font-mono-label text-[10px] font-semibold uppercase tracking-[0.12em] text-[#5C6E1B]">
                      OUTCOME
                    </p>
                    <p className="mt-2 flex items-start gap-1.5 text-[13.5px] leading-[1.55] text-[#0B0E26]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#5C6E1B]" />
                      <span>{cs.verifiedOutcome}</span>
                    </p>
                  </div>
                </div>

                {/* System Architecture Flow Strip */}
                <div className="relative mt-5 flex items-center gap-3 overflow-hidden rounded-[14px] bg-[#0B0E26] px-4.5 py-3.5 text-white">
                  <div className="film-grain-overlay absolute inset-0" aria-hidden="true" />
                  <Layers className="relative z-10 h-4 w-4 shrink-0 text-[#929AE8]" />
                  <p className="relative z-10 font-mono-label text-[12px] leading-relaxed text-white/90">
                    {cs.architecture}
                  </p>
                </div>
              </article>
              </EditorialReveal>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
