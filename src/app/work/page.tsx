"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Building2, TrendingUp } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { EditorialReveal } from "@/components/ui/editorial-reveal";
import { EngineeringTrustStrip } from "@/components/ui/engineering-trust-strip";

const categories = [
  "All",
  "Business Transformation",
  "AI Automation",
  "Digital Engineering",
] as const;

const caseStudies = [
  {
    id: "real-estate-lead-qualification",
    category: "AI Automation",
    sector: "Multi-Location Real Estate",
    title: "Automated Lead Qualification & Site-Visit Scheduling",
    bg: "#E8EAFB",
    challenge:
      "High inbound inquiry volume across property portals and messaging channels resulted in manual spreadsheet tracking and slow sales follow-ups.",
    whatWeDelivered:
      "Built an automated intake and AI qualification workflow that scores buyer intent and routes qualified prospects directly to regional sales teams.",
    operationalImpact:
      "Instant first response across all channels and structured pipeline visibility with zero manual spreadsheet entry.",
    metrics: [
      "48% faster lead response",
      "16+ hrs/wk saved per team",
      "100% structured lead capture",
    ],
  },
  {
    id: "retail-invoice-reconciliation",
    category: "Business Transformation",
    sector: "Distribution & Retail Operations",
    title: "Zero-Touch Vendor Invoice Processing & PO Reconciliation",
    bg: "#F0F2DC",
    challenge:
      "Finance teams spent days manually keying multi-page vendor PDFs and cross-checking purchase orders against goods-received records.",
    whatWeDelivered:
      "Redesigned the accounts-payable workflow with automated document extraction, 3-way PO matching, and exception-only human approvals.",
    operationalImpact:
      "Eliminated manual invoice re-keying and shortened month-end close cycles while maintaining complete auditability.",
    metrics: [
      "34% lower processing cost",
      "22 hrs/wk manual work saved",
      "99.2% validation accuracy",
    ],
  },
  {
    id: "coworking-member-operations",
    category: "Digital Engineering",
    sector: "Coworking & Flexible Workspaces",
    title: "Unified Member Onboarding, Billing & Space Utilization",
    bg: "#E7EBF9",
    challenge:
      "Member contracts, recurring billing, access provisioning, and multi-center occupancy tracking were managed across disconnected tools.",
    whatWeDelivered:
      "Engineered a unified operations layer connecting contract signing directly to automated billing, access activation, and live occupancy reporting.",
    operationalImpact:
      "Eliminated manual provisioning delays and gave leadership real-time visibility across every location.",
    metrics: [
      "38% faster member onboarding",
      "14 hrs/wk admin saved",
      "Real-time multi-center visibility",
    ],
  },
  {
    id: "healthcare-patient-intake",
    category: "AI Automation",
    sector: "Healthcare & Multi-Clinic Operations",
    title: "Patient Intake Triage & Appointment Coordination",
    bg: "#E8EAFB",
    challenge:
      "Front-desk teams handled heavy volumes of phone and messaging requests for appointment changes, follow-ups, and pre-visit paperwork.",
    whatWeDelivered:
      "Deployed an AI-assisted intake and scheduling workflow that confirms appointments, collects pre-visit details, and flags urgent requests for staff.",
    operationalImpact:
      "Reduced front-desk bottlenecks and improved appointment adherence without adding administrative headcount.",
    metrics: [
      "41% fewer missed appointments",
      "20+ hrs/wk staff time saved",
      "24/7 intake responsiveness",
    ],
  },
  {
    id: "logistics-exception-handling",
    category: "Business Transformation",
    sector: "Logistics & Supply Chain",
    title: "Automated Shipment Exception Handling & Dispatch Alerts",
    bg: "#F0F2DC",
    challenge:
      "Operations coordinators manually monitored carrier updates across emails and portals, often discovering delivery delays too late.",
    whatWeDelivered:
      "Standardized exception-handling workflows with automated delay detection, priority escalation, and proactive stakeholder notifications.",
    operationalImpact:
      "Faster exception resolution and consistent on-time delivery performance across regional distribution routes.",
    metrics: [
      "29% faster exception resolution",
      "18 hrs/wk coordination saved",
      "31% fewer escalation delays",
    ],
  },
  {
    id: "professional-services-delivery",
    category: "Digital Engineering",
    sector: "Professional Services & Advisory",
    title: "Automated Client Delivery Kickoff & Milestone Billing",
    bg: "#E7EBF9",
    challenge:
      "Once engagements were approved, project workspace setup, resource allocation, and milestone invoicing required manual handoffs across teams.",
    whatWeDelivered:
      "Built an end-to-end delivery orchestration workflow that provisions project workspaces, tracks billable milestones, and triggers invoicing automatically.",
    operationalImpact:
      "Removed sales-to-delivery handoff gaps and accelerated cash collection cycles across active client engagements.",
    metrics: [
      "45% faster project kickoff",
      "12 hrs/wk ops overhead saved",
      "Zero missed billing milestones",
    ],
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
              WORK &amp; CASE STUDIES
            </p>
            <h1 className="mt-3 max-w-[780px] font-display text-[clamp(34px,4.2vw,56px)] font-extrabold leading-[1.06] tracking-[-0.035em] text-[#0B0E26]">
              Measurable operational outcomes across sectors.
            </h1>
            <p className="mt-4 max-w-[620px] text-[16px] leading-[1.6] text-[#0B0E26]/75">
              Anonymized case studies from organizations we&apos;ve helped—each
              focused on removing manual bottlenecks and delivering measurable
              efficiency gains.
            </p>

            {/* Filter Pills */}
            <div className="mt-8 flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`rounded-full px-4 py-2 text-[13px] font-medium ${
                    filter === cat
                      ? "btn-glass-dark text-white"
                      : "btn-glass-light text-[#0B0E26]"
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
                <article className="rounded-[24px] border border-[#E5E5DE] bg-white p-6 md:p-9 shadow-editorial transition-colors duration-200 hover:border-[#465CE8]/30">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E5DE] pb-5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        style={{ backgroundColor: cs.bg }}
                        className="rounded-full px-3 py-1 text-[11.5px] font-semibold text-[#0B0E26]"
                      >
                        {cs.category}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E5DE] bg-[#F6F5EF] px-3 py-1 font-mono-label text-[11px] font-medium text-[#0B0E26]/80">
                        <Building2 className="h-3 w-3 text-[#465CE8]" />
                        <span>Sector: {cs.sector}</span>
                      </span>
                    </div>

                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#465CE8] hover:underline"
                    >
                      <span>Discuss a similar case</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>

                  <h2 className="mt-5 font-display text-[23px] md:text-[28px] font-extrabold tracking-[-0.025em] text-[#0B0E26]">
                    {cs.title}
                  </h2>

                  {/* 3-Column Case Study Breakdown */}
                  <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
                    <div className="rounded-[14px] border border-[#E5E5DE] bg-[#F6F5EF] p-4.5">
                      <p className="font-mono-label text-[10px] font-semibold uppercase tracking-[0.12em] text-[#777D88]">
                        01 / CHALLENGE
                      </p>
                      <p className="mt-2 text-[13.5px] leading-[1.58] text-[#0B0E26]/82">
                        {cs.challenge}
                      </p>
                    </div>

                    <div className="rounded-[14px] border border-[#DFE3FC] bg-[#E8EAFB]/60 p-4.5">
                      <p className="font-mono-label text-[10px] font-semibold uppercase tracking-[0.12em] text-[#465CE8]">
                        02 / WHAT WE DELIVERED
                      </p>
                      <p className="mt-2 text-[13.5px] leading-[1.58] text-[#0B0E26]/85">
                        {cs.whatWeDelivered}
                      </p>
                    </div>

                    <div className="rounded-[14px] border border-[#E2E6C5] bg-[#F0F2DC]/80 p-4.5">
                      <p className="font-mono-label text-[10px] font-semibold uppercase tracking-[0.12em] text-[#5C6E1B]">
                        03 / OPERATIONAL IMPACT
                      </p>
                      <p className="mt-2 flex items-start gap-1.5 text-[13.5px] leading-[1.58] text-[#0B0E26]">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#5C6E1B]" />
                        <span>{cs.operationalImpact}</span>
                      </p>
                    </div>
                  </div>

                  {/* Case Study Measured Outcomes Strip */}
                  <div className="relative mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 overflow-hidden rounded-[14px] bg-[#0B0E26] px-5 py-3.5 text-white">
                    <div className="film-grain-dark absolute inset-0" aria-hidden="true" />
                    <div className="relative z-10 flex items-center gap-2 font-mono-label text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#929AE8]">
                      <TrendingUp className="h-3.5 w-3.5 text-[#B8C96A]" />
                      <span>Key Results</span>
                    </div>
                    <div className="relative z-10 flex flex-wrap items-center gap-x-5 gap-y-1.5">
                      {cs.metrics.map((metric) => (
                        <span
                          key={metric}
                          className="inline-flex items-center gap-2 text-[13px] font-semibold text-white/95"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-[#B8C96A]" />
                          {metric}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </EditorialReveal>
            ))}
          </div>
        </section>

        <EngineeringTrustStrip compact />
      </main>

      <Footer />
    </div>
  );
}
