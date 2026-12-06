"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpen, FileCode2, Video, Compass } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { EditorialReveal } from "@/components/ui/editorial-reveal";
import { BorderBeam } from "@/components/ui/border-beam";
import { EngineeringTrustStrip } from "@/components/ui/engineering-trust-strip";

const resourceTypes = ["All", "Articles", "Guides", "Templates", "Webinars"] as const;

const resources = [
  {
    id: "articles",
    type: "Articles",
    title: "Why Most AI Automation Fails Without an Integration Layer",
    summary:
      "AI agents are only as useful as the ERP, CRM, and finance state they can safely read and write. Here is how to design deterministic guardrails.",
    readTime: "6 min read",
    bg: "#E8EAFB",
    icon: BookOpen,
  },
  {
    id: "guides",
    type: "Guides",
    title: "Connecting Legacy ERP & CRM Without Rip-and-Replace",
    summary:
      "A step-by-step blueprint for introducing webhook listeners, idempotent sync queues, and schema contracts around existing business software.",
    readTime: "10 min guide",
    bg: "#F0F2DC",
    icon: Compass,
  },
  {
    id: "templates",
    type: "Templates",
    title: "3-Way Invoice & PO Verification Workflow Architecture",
    summary:
      "Reference architecture covering OCR extraction, confidence-threshold routing, and human-in-the-loop Slack/Teams approvals.",
    readTime: "Reference spec",
    bg: "#E7EBF9",
    icon: FileCode2,
  },
  {
    id: "webinar-ops",
    type: "Webinars",
    title: "Turning Multi-Channel WhatsApp Inquiries into Qualified Pipeline",
    summary:
      "Walkthrough of conversational intake, CRM deduplication, and automated rep assignment for high-velocity sales teams.",
    readTime: "28 min session",
    bg: "#F0F2DC",
    icon: Video,
  },
  {
    id: "telemetry-article",
    type: "Articles",
    title: "Replacing Weekly CSV Reporting with Live Operational Telemetry",
    summary:
      "How normalized event streams unify revenue, fulfillment, and support metrics across finance and leadership.",
    readTime: "5 min read",
    bg: "#E8EAFB",
    icon: BookOpen,
  },
  {
    id: "audit-template",
    type: "Templates",
    title: "Operational Friction Audit Checklist for Growing Teams",
    summary:
      "A practical diagnostic worksheet to score manual handoffs, duplicate data entry, and automation ROI readiness.",
    readTime: "Worksheet",
    bg: "#E7EBF9",
    icon: FileCode2,
  },
];

export default function ResourcesPage() {
  const [selected, setSelected] = useState<(typeof resourceTypes)[number]>("All");

  const filtered =
    selected === "All"
      ? resources
      : resources.filter((r) => r.type === selected);

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F5EF] text-[#0B0E26]">
      <Navbar />

      <main className="flex-1">
        {/* Header */}
        <section className="hero-atmosphere pt-12 pb-10 md:pt-16 md:pb-12">
          <EditorialReveal immediate className="mx-auto max-w-[1320px] px-5 md:px-8 lg:px-14">
            <p className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.14em] text-[#465CE8]">
              RESOURCES
            </p>
            <h1 className="mt-3 max-w-[760px] font-display text-[clamp(34px,4.2vw,56px)] font-extrabold leading-[1.06] tracking-[-0.035em] text-[#0B0E26]">
              Field notes on systems, AI workflows, and engineering.
            </h1>

            {/* Featured Editorial Banner */}
            <BorderBeam
              color="#929AE8"
              length={18}
              thickness={1.5}
              speed={6}
              className="relative mt-9 overflow-hidden rounded-[24px] bg-[#0B0E26] p-7 md:p-10 text-white shadow-editorial"
            >
              <div className="film-grain-overlay absolute inset-0" aria-hidden="true" />
              <div className="relative z-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-8">
                  <span className="font-mono-label inline-block rounded-full bg-[#465CE8]/30 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#929AE8]">
                    FEATURED PLAYBOOK
                  </span>
                  <h2 className="mt-4 font-display text-[24px] md:text-[32px] font-extrabold leading-[1.15] tracking-[-0.025em]">
                    The Intelligence Layer Playbook: Making Existing Systems Work Together
                  </h2>
                  <p className="mt-3 max-w-[600px] text-[15px] leading-[1.6] text-white/75">
                    Learn how modern operations teams connect ERP, CRM, finance,
                    and messaging tools with deterministic APIs and AI agents—without
                    disrupting daily work.
                  </p>
                </div>
                <div className="lg:col-span-4 lg:flex lg:justify-end">
                  <Link
                    href="/contact"
                    className="btn-glass-light inline-flex h-12 items-center gap-2 rounded-[11px] px-5.5 text-[14px] font-semibold text-[#0B0E26]"
                  >
                    <span>Request Playbook</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </BorderBeam>

            {/* Category Filter */}
            <div className="mt-10 flex flex-wrap gap-2">
              {resourceTypes.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setSelected(type)}
                  className={`rounded-full px-4 py-2 text-[13px] font-medium ${
                    selected === type
                      ? "btn-glass-dark text-white"
                      : "btn-glass-light text-[#0B0E26]"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </EditorialReveal>
        </section>

        {/* Resource Grid */}
        <section className="pb-16 md:pb-20">
          <div className="mx-auto max-w-[1320px] px-5 md:px-8 lg:px-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((res, idx) => {
              const Icon = res.icon;
              return (
                <EditorialReveal key={res.id} delay={idx * 0.04}>
                <article
                  id={res.id}
                  style={{ backgroundColor: res.bg }}
                  className="scroll-mt-24 h-full flex flex-col justify-between rounded-[20px] border border-[#E5E5DE] p-6 shadow-editorial transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] bg-white text-[#465CE8]">
                        <Icon className="h-4 w-4" strokeWidth={1.9} />
                      </span>
                      <span className="font-mono-label text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#777D88]">
                        {res.type} · {res.readTime}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-[19px] font-bold leading-[1.25] text-[#0B0E26]">
                      {res.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-[1.58] text-[#0B0E26]/75">
                      {res.summary}
                    </p>
                    <p className="mt-3 font-mono-label text-[10.5px] text-[#777D88]">
                      By SimplixLabs Engineering · Updated Dec 2026
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#0B0E26]/10">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0B0E26] hover:text-[#465CE8]"
                    >
                      <span>Read &amp; discuss</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
                </EditorialReveal>
              );
            })}
          </div>
        </section>

        <EngineeringTrustStrip compact />
      </main>

      <Footer />
    </div>
  );
}
