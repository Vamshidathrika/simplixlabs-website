import React from "react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "What We Do — Transformation, AI & Engineering",
  description:
    "Explore SimplixLabs' Business Transformation, AI Automation, and Digital Engineering services—built to connect your existing stack without disruption.",
  alternates: { canonical: "/what-we-do" },
  openGraph: {
    url: "/what-we-do",
    title: "What We Do — Transformation, AI & Engineering | SimplixLabs",
    description:
      "Explore SimplixLabs' Business Transformation, AI Automation, and Digital Engineering services—built to connect your existing stack without disruption.",
    images: [
      {
        url: "/images/architecture-cta.jpg",
        width: 1200,
        height: 630,
        alt: "SimplixLabs — Business Transformation, AI Automation & Digital Engineering",
      },
    ],
  },
  twitter: {
    title: "What We Do — Transformation, AI & Engineering | SimplixLabs",
    description:
      "Explore SimplixLabs' Business Transformation, AI Automation, and Digital Engineering services.",
  },
};
import {
  ArrowUpRight,
  Layers,
  Sparkles,
  Code2,
  CheckCircle2,
  GitMerge,
  Cpu,
  ShieldCheck,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { EditorialReveal } from "@/components/ui/editorial-reveal";
import { BorderBeam } from "@/components/ui/border-beam";
import { StackingCards } from "@/components/ui/stacking-cards";
import { BreadcrumbJsonLd } from "@/components/ui/breadcrumb-jsonld";
import { EngineeringTrustStrip } from "@/components/ui/engineering-trust-strip";

const capabilityModules = [
  {
    id: "transformation",
    number: "01",
    eyebrow: "CAPABILITY ONE",
    title: "Business Transformation",
    summary:
      "We map how work actually moves across your teams, remove manual handoffs, and redesign operating models so your existing software works as one cohesive system.",
    bg: "#E8EAFB",
    accent: "#465CE8",
    icon: Layers,
    deliverables: [
      {
        name: "Process Redesign",
        detail: "Eliminate duplicate data entry and approval bottlenecks across departments.",
      },
      {
        name: "Operating Model Improvements",
        detail: "Align team roles, SLAs, and escalation paths with automated tooling.",
      },
      {
        name: "Operational Workflow Optimization",
        detail: "Standardize lead-to-cash, procurement, and service fulfillment flows.",
      },
      {
        name: "Digital Transformation Strategy",
        detail: "Phased modernization roadmaps that respect your live business continuity.",
      },
    ],
  },
  {
    id: "ai-automation",
    number: "02",
    eyebrow: "CAPABILITY TWO",
    title: "AI Automation",
    summary:
      "We deploy deterministic workflows paired with domain-tuned AI agents that read documents, qualify inbound requests, and trigger real actions inside your ERP and CRM.",
    bg: "#F0F2DC",
    accent: "#6B8020",
    icon: Sparkles,
    deliverables: [
      {
        name: "AI Agents & Agentic Workflows",
        detail: "Autonomous triage, routing, and exception handling with human-in-the-loop gates.",
      },
      {
        name: "Document AI & Extraction",
        detail: "Parse invoices, POs, contracts, and PDFs directly into structured ERP records.",
      },
      {
        name: "Communication Automation",
        detail: "Instant, context-aware responses across WhatsApp, Slack, and email channels.",
      },
      {
        name: "Intelligent Processing",
        detail: "Automated validation, anomaly detection, and reconciliation at scale.",
      },
    ],
  },
  {
    id: "digital-engineering",
    number: "03",
    eyebrow: "CAPABILITY THREE",
    title: "Digital Engineering",
    summary:
      "When off-the-shelf connectors fall short, we engineer resilient APIs, middleware layers, and custom internal portals built specifically for your operational rules.",
    bg: "#E7EBF9",
    accent: "#465CE8",
    icon: Code2,
    deliverables: [
      {
        name: "System Integrations & Middleware",
        detail: "Bi-directional sync across SAP, Salesforce, Zoho, Stripe, and Microsoft.",
      },
      {
        name: "Custom API Development",
        detail: "Idempotent, rate-limited, and observable REST & webhook orchestration.",
      },
      {
        name: "Business Platforms & Portals",
        detail: "Internal operations consoles, vendor portals, and approval dashboards.",
      },
      {
        name: "Enterprise Applications",
        detail: "Production-grade TypeScript, Python, and cloud-native architectures.",
      },
    ],
  },
];

const lifecycle = [
  {
    step: "01",
    title: "Audit & Map",
    desc: "Shadow real workflows, inspect existing APIs, and quantify manual friction.",
  },
  {
    step: "02",
    title: "Architect Layer",
    desc: "Design the intelligence layer without disrupting live daily operations.",
  },
  {
    step: "03",
    title: "Integrate & Automate",
    desc: "Build connectors, AI agents, and custom logic with full observability.",
  },
  {
    step: "04",
    title: "Measure & Scale",
    desc: "Track cycle-time reduction and expand automation to adjacent teams.",
  },
];

export default function WhatWeDoPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F6F5EF] text-[#0B0E26]">
      <BreadcrumbJsonLd name="What We Do" path="/what-we-do" />
      <Navbar />

      <main className="flex-1">
        {/* Split Editorial Header */}
        <section className="hero-atmosphere border-b border-[#E5E5DE] pt-12 pb-14 md:pt-16 md:pb-20">
          <div className="mx-auto max-w-[1320px] px-5 md:px-8 lg:px-14">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <EditorialReveal immediate className="lg:col-span-7">
                <p className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.14em] text-[#465CE8]">
                  WHAT WE DO
                </p>
                <h1 className="mt-3 font-display text-[clamp(34px,4.2vw,58px)] font-extrabold leading-[1.06] tracking-[-0.035em] text-[#0B0E26]">
                  Business Transformation, AI Automation &amp; Digital Engineering.
                </h1>
                <p className="mt-5 max-w-[580px] text-[16px] leading-[1.6] text-[#0B0E26]/75">
                  Most organizations don&apos;t need another isolated SaaS tool.
                  We engineer your existing ERP, CRM, finance, and messaging
                  platforms into one auditable, automated workflow—backed by
                  idempotent retries, role-based access, and measurable SLAs.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    href="/contact"
                    className="btn-glass-dark group inline-flex h-[46px] items-center gap-2 rounded-[11px] px-5.5 text-[14px] font-medium text-white"
                  >
                    <span>Book a Discovery Call</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                  <Link
                    href="/solutions"
                    className="btn-glass-light inline-flex h-[46px] items-center rounded-[11px] px-5.5 text-[14px] font-medium text-[#0B0E26]"
                  >
                    Explore Solutions
                  </Link>
                </div>
              </EditorialReveal>

              {/* Right: Dark Architectural Summary Panel */}
              <EditorialReveal immediate delay={0.08} className="lg:col-span-5">
                <BorderBeam
                  color="#929AE8"
                  length={20}
                  thickness={1.5}
                  speed={5}
                  className="relative overflow-hidden rounded-[22px] bg-[#0B0E26] p-6 md:p-8 text-white shadow-editorial"
                >
                  <div className="film-grain-overlay absolute inset-0" aria-hidden="true" />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full opacity-35 blur-2xl"
                    style={{
                      background:
                        "radial-gradient(circle, #465CE8 0%, #C6EB4B 70%, transparent 100%)",
                    }}
                  />
                  <p className="relative z-10 font-mono-label text-[10.5px] uppercase tracking-[0.14em] text-[#929AE8]">
                    ENGINEERING PRINCIPLE
                  </p>
                  <p className="relative z-10 mt-3 font-display text-[21px] font-bold leading-[1.25] tracking-[-0.02em] text-white">
                    Keep your systems of record. Replace the manual glue between them.
                  </p>
                  <div className="relative z-10 mt-6 grid grid-cols-1 gap-3 border-t border-[#929AE8]/20 pt-5 text-[13px] text-[#DFE3FC]/85">
                    <div className="flex items-center gap-2.5">
                      <GitMerge className="h-4 w-4 text-[#C6EB4B]" />
                      <span>Zero rip-and-replace disruption</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Cpu className="h-4 w-4 text-[#929AE8]" />
                      <span>Deterministic APIs + AI reasoning</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <ShieldCheck className="h-4 w-4 text-[#C6EB4B]" />
                      <span>Full auditability & role-based controls</span>
                    </div>
                  </div>
                </BorderBeam>
              </EditorialReveal>
            </div>
          </div>
        </section>

        {/* Deep-Dive Stacking Capability Modules */}
        <section className="py-14 md:py-20">
          <div className="mx-auto max-w-[1320px] px-5 md:px-8 lg:px-14">
            <StackingCards>
              {capabilityModules.map((mod) => {
                const Icon = mod.icon;
                return (
                  <div
                    key={mod.id}
                    id={mod.id}
                    style={{ backgroundColor: mod.bg }}
                    className="scroll-mt-24 relative overflow-hidden rounded-[24px] border border-[#E5E5DE] p-6 md:p-10 shadow-editorial"
                  >
                    <div className="film-grain-overlay absolute inset-0" aria-hidden="true" />
                    <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
                    <div className="lg:col-span-5 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-3">
                          <span className="inline-flex h-10 w-10 items-center justify-center rounded-[11px] bg-white text-[#465CE8] shadow-xs">
                            <Icon className="h-5 w-5" strokeWidth={1.85} />
                          </span>
                          <span className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0B0E26]/65">
                            {mod.number} / {mod.eyebrow}
                          </span>
                        </div>

                        <h2 className="mt-5 font-display text-[clamp(26px,3vw,36px)] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0B0E26]">
                          {mod.title}
                        </h2>
                        <p className="mt-3.5 text-[15px] leading-[1.6] text-[#0B0E26]/78">
                          {mod.summary}
                        </p>
                      </div>

                      <div className="mt-6">
                        <Link
                          href="/contact"
                          className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#0B0E26] hover:text-[#465CE8]"
                        >
                          <span>Discuss {mod.title}</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>

                    <div className="lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {mod.deliverables.map((item) => (
                        <div
                          key={item.name}
                          className="rounded-[16px] border border-white/80 bg-white/90 p-5 shadow-xs transition-transform duration-200 hover:-translate-y-0.5"
                        >
                          <div className="flex items-start gap-2.5">
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#465CE8]"
                              strokeWidth={2}
                            />
                            <div>
                              <h3 className="font-display text-[15.5px] font-bold text-[#0B0E26]">
                                {item.name}
                              </h3>
                              <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#0B0E26]/72">
                                {item.detail}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                );
              })}
            </StackingCards>
          </div>
        </section>

        {/* 4-Phase Delivery Lifecycle */}
        <section className="border-t border-[#E5E5DE] py-14 md:py-20">
          <div className="mx-auto max-w-[1320px] px-5 md:px-8 lg:px-14">
            <p className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.14em] text-[#777D88]">
              HOW WE DELIVER
            </p>
            <h2 className="mt-3 font-display text-[clamp(28px,3.4vw,42px)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0B0E26]">
              From fragmented workflows to production intelligence.
            </h2>

            <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {lifecycle.map((phase, idx) => (
                <EditorialReveal key={phase.step} delay={idx * 0.06}>
                <div
                  className="h-full rounded-[18px] border border-[#E5E5DE] bg-white p-6 shadow-editorial transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <span className="font-mono-label text-[12px] font-semibold text-[#465CE8]">
                    PHASE {phase.step}
                  </span>
                  <h3 className="mt-3 font-display text-[18px] font-bold text-[#0B0E26]">
                    {phase.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.55] text-[#0B0E26]/72">
                    {phase.desc}
                  </p>
                </div>
                </EditorialReveal>
              ))}
            </div>
          </div>
        </section>

        <EngineeringTrustStrip compact />
      </main>

      <Footer />
    </div>
  );
}
