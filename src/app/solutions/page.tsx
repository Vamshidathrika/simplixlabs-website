"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  MessageSquare,
  FileText,
  GitBranch,
  BarChart3,
  PlugZap,
  CheckCircle2,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { EditorialReveal } from "@/components/ui/editorial-reveal";
import { EngineeringTrustStrip } from "@/components/ui/engineering-trust-strip";

interface SolutionItem {
  id: string;
  title: string;
  tagline: string;
  bg: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  problem: string;
  approach: string;
  implementation: string;
  value: string;
  systems: string[];
}

const solutions: SolutionItem[] = [
  {
    id: "lead-management",
    title: "Intelligent Lead Management",
    tagline: "Capture, qualify and route inbound demand across every channel.",
    bg: "#F0F2DC",
    icon: MessageSquare,
    problem:
      "Leads arrive via WhatsApp, web forms, email, and portals—then sit unworked in spreadsheets while sales reps manually copy data into CRM.",
    approach:
      "Unify every inbound channel into a single intake pipeline that enriches company context, scores intent with AI, and assigns ownership automatically.",
    implementation:
      "Webhook listeners for WhatsApp & forms → AI qualification agent → bi-directional Salesforce/Zoho CRM sync + instant Slack rep alerts.",
    value:
      "Eliminates lead leakage, cuts first-response latency, and gives leadership clean attribution from first touch to closed deal.",
    systems: ["WhatsApp", "Salesforce", "Zoho", "Slack"],
  },
  {
    id: "document-intelligence",
    title: "Document Intelligence",
    tagline: "Turn unstructured PDFs, invoices, and contracts into ERP-ready data.",
    bg: "#E8EAFB",
    icon: FileText,
    problem:
      "Operations and finance teams spend hours re-keying vendor invoices, purchase orders, KYC packs, and lease agreements across email and ERP.",
    approach:
      "Combine OCR with schema-validated LLM extraction and deterministic business-rule checks before writing directly to your accounting or ERP system.",
    implementation:
      "Email/portal ingestion → structured field extraction → 3-way PO/invoice matching → human review queue for low-confidence exceptions → SAP/Stripe sync.",
    value:
      "Frees finance and admin teams from repetitive data entry while maintaining strict audit trails and validation accuracy.",
    systems: ["SAP", "Microsoft", "Stripe"],
  },
  {
    id: "workflow-automation",
    title: "Workflow Automation",
    tagline: "Automate multi-step approvals and handoffs across departments.",
    bg: "#F0F2DC",
    icon: GitBranch,
    problem:
      "Core processes—like onboarding, order fulfillment, or ticket escalation—stall in email threads because each department uses a different tool.",
    approach:
      "Design event-driven orchestration that triggers downstream tasks, status updates, and notifications automatically when upstream milestones complete.",
    implementation:
      "State-machine orchestrator with idempotent retries, Slack/Microsoft Teams interactive approval cards, and real-time SLA escalation.",
    value:
      "Predictable cycle times, zero dropped handoffs, and complete visibility into where every request stands.",
    systems: ["Microsoft", "Slack", "Zoho", "SAP"],
  },
  {
    id: "operational-intelligence",
    title: "Operational Intelligence",
    tagline: "Unified real-time telemetry across disconnected business tools.",
    bg: "#E7EBF9",
    icon: BarChart3,
    problem:
      "Leadership waits days for manually stitched CSV reports because revenue, inventory, and support metrics live in separate silos.",
    approach:
      "Stream normalized operational events from your ERP, CRM, and billing stack into a unified analytical layer with exception alerts.",
    implementation:
      "Incremental CDC/API sync → normalized operational data model → role-based executive dashboards + automated anomaly digests.",
    value:
      "Decisions based on live operational reality rather than week-old spreadsheets.",
    systems: ["SAP", "Salesforce", "Stripe", "Microsoft"],
  },
  {
    id: "system-integration",
    title: "System Integration",
    tagline: "Reliable, observable middleware connecting legacy and modern stacks.",
    bg: "#E8EAFB",
    icon: PlugZap,
    problem:
      "Point-to-point scripts and brittle no-code zaps break silently, leaving customer, inventory, and billing records out of sync.",
    approach:
      "Engineer a resilient integration hub with schema contracts, dead-letter queues, and automated reconciliation checks.",
    implementation:
      "Typed API adapters, webhook verification, retry policies, and real-time sync health monitoring across your core software.",
    value:
      "One source of truth across every department without replacing the tools your teams already know.",
    systems: ["SAP", "Salesforce", "Zoho", "Stripe", "Microsoft"],
  },
];

export default function SolutionsPage() {
  const [activeId, setActiveId] = useState<string>(solutions[0].id);
  const prefersReducedMotion = useReducedMotion();
  const active = solutions.find((s) => s.id === activeId) ?? solutions[0];
  const ActiveIcon = active.icon;

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F5EF] text-[#0B0E26]">
      <Navbar />

      <main className="flex-1">
        {/* Header */}
        <section className="hero-atmosphere pt-12 pb-10 md:pt-16 md:pb-12">
          <EditorialReveal immediate className="mx-auto max-w-[1320px] px-5 md:px-8 lg:px-14">
            <p className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.14em] text-[#465CE8]">
              SOLUTIONS
            </p>
            <h1 className="mt-3 max-w-[820px] font-display text-[clamp(34px,4.2vw,56px)] font-extrabold leading-[1.06] tracking-[-0.035em] text-[#0B0E26]">
              AI Automation &amp; Enterprise System Integration Solutions.
            </h1>
            <p className="mt-4 max-w-[640px] text-[16px] leading-[1.6] text-[#0B0E26]/75">
              Select a solution below to inspect the business problem, our
              deterministic + AI architectural approach, security guardrails,
              and measurable operational value.
            </p>
          </EditorialReveal>
        </section>

        {/* Interactive Solution Blueprint Explorer */}
        <section className="pb-16 md:pb-20">
          <div className="mx-auto max-w-[1320px] px-5 md:px-8 lg:px-14">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Left Selector List */}
              <div className="lg:col-span-4 flex flex-col gap-2.5">
                {solutions.map((item) => {
                  const Icon = item.icon;
                  const isActive = item.id === active.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveId(item.id)}
                      className={`flex items-start gap-3.5 rounded-[16px] border p-4 text-left transition-all duration-150 ${
                        isActive
                          ? "border-[#465CE8] bg-white shadow-editorial"
                          : "border-[#E5E5DE] bg-white/55 hover:bg-white"
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] ${
                          isActive
                            ? "bg-[#465CE8] text-white"
                            : "bg-[#E8EAFB] text-[#465CE8]"
                        }`}
                      >
                        <Icon className="h-4 w-4" strokeWidth={1.9} />
                      </span>
                      <div>
                        <div className="font-display text-[15px] font-bold text-[#0B0E26]">
                          {item.title}
                        </div>
                        <div className="mt-0.5 text-[12.5px] leading-snug text-[#777D88]">
                          {item.tagline}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Right 4-Stage Architecture Panel */}
              <div className="lg:col-span-8 rounded-[24px] border border-[#E5E5DE] bg-white p-6 md:p-9 shadow-editorial">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.25, ease: [0.2, 1, 0.3, 1] }}
                  >
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E5DE] pb-5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-[#E8EAFB] text-[#465CE8]">
                      <ActiveIcon className="h-5 w-5" strokeWidth={1.9} />
                    </span>
                    <div>
                      <h2 className="font-display text-[22px] font-extrabold text-[#0B0E26]">
                        {active.title}
                      </h2>
                      <p className="text-[13.5px] text-[#777D88]">
                        {active.tagline}
                      </p>
                    </div>
                  </div>

                  <Link
                    href="/contact"
                    className="btn-glass-dark inline-flex h-10 items-center gap-1.5 rounded-[11px] px-4 text-[13px] font-medium text-white"
                  >
                    <span>Scope this solution</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div className="rounded-[16px] border border-[#E5E5DE] bg-[#F6F5EF] p-5">
                    <p className="font-mono-label text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#777D88]">
                      01 / BUSINESS PROBLEM
                    </p>
                    <p className="mt-2.5 text-[14px] leading-[1.6] text-[#0B0E26]/82">
                      {active.problem}
                    </p>
                  </div>

                  <div className="rounded-[16px] border border-[#DFE3FC] bg-[#E8EAFB]/60 p-5">
                    <p className="font-mono-label text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#465CE8]">
                      02 / SIMPLIXLABS APPROACH
                    </p>
                    <p className="mt-2.5 text-[14px] leading-[1.6] text-[#0B0E26]/82">
                      {active.approach}
                    </p>
                  </div>

                  <div className="relative overflow-hidden rounded-[16px] border border-[#E5E5DE] bg-[#0B0E26] p-5 text-white">
                    <div className="film-grain-overlay absolute inset-0" aria-hidden="true" />
                    <p className="relative z-10 font-mono-label text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#929AE8]">
                      03 / IMPLEMENTATION
                    </p>
                    <p className="relative z-10 mt-2.5 text-[14px] leading-[1.6] text-white/85">
                      {active.implementation}
                    </p>
                  </div>

                  <div className="rounded-[16px] border border-[#E2E6C5] bg-[#F0F2DC]/75 p-5">
                    <p className="font-mono-label text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#5C6E1B]">
                      04 / EXPECTED VALUE
                    </p>
                    <p className="mt-2.5 text-[14px] leading-[1.6] text-[#0B0E26]/85">
                      {active.value}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-[#E5E5DE] pt-5">
                  <span className="font-mono-label text-[11px] uppercase tracking-[0.1em] text-[#777D88] mr-2">
                    Commonly Connected:
                  </span>
                  {active.systems.map((sys) => (
                    <span
                      key={sys}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E5DE] bg-[#F6F5EF] px-3 py-1 text-[12px] font-medium text-[#0B0E26]"
                    >
                      <CheckCircle2 className="h-3 w-3 text-[#465CE8]" />
                      {sys}
                    </span>
                  ))}
                </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>

        {/* Full Anchor Index for Direct Navigation */}
        <section className="border-t border-[#E5E5DE] py-14 md:py-18">
          <div className="mx-auto max-w-[1320px] px-5 md:px-8 lg:px-14">
            <h2 className="font-display text-[26px] font-extrabold tracking-[-0.025em] text-[#0B0E26]">
              Complete Solution Specifications
            </h2>
            <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {solutions.map((sol, idx) => {
                const Icon = sol.icon;
                return (
                  <EditorialReveal key={sol.id} delay={idx * 0.05}>
                  <div
                    id={sol.id}
                    style={{ backgroundColor: sol.bg }}
                    className="scroll-mt-24 h-full rounded-[20px] border border-[#E5E5DE] p-6 shadow-editorial transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <div className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] bg-white text-[#465CE8]">
                      <Icon className="h-4 w-4" strokeWidth={1.9} />
                    </div>
                    <h3 className="mt-4 font-display text-[19px] font-bold text-[#0B0E26]">
                      {sol.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.55] text-[#0B0E26]/75">
                      {sol.approach}
                    </p>
                    <p className="mt-3 text-[13px] font-medium text-[#0B0E26]/85">
                      Outcome: {sol.value}
                    </p>
                  </div>
                  </EditorialReveal>
                );
              })}
            </div>
          </div>
        </section>

        <EngineeringTrustStrip compact />
      </main>

      <Footer />
    </div>
  );
}
