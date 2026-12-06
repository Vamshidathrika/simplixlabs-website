import React from "react";
import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About — Systems Engineering & AI Studio",
  description:
    "Learn how SimplixLabs bridges the gap between enterprise software and daily operations with deterministic APIs and domain-tuned AI.",
  alternates: { canonical: "/about" },
  openGraph: {
    url: "/about",
    title: "About — Systems Engineering & AI Studio | SimplixLabs",
    description:
      "Learn how SimplixLabs bridges the gap between enterprise software and daily operations with deterministic APIs and domain-tuned AI.",
    images: [
      {
        url: "/images/architecture-cta.jpg",
        width: 1200,
        height: 630,
        alt: "About SimplixLabs — Systems Engineering & AI Studio",
      },
    ],
  },
  twitter: {
    title: "About — Systems Engineering & AI Studio | SimplixLabs",
    description:
      "Bridging enterprise software and daily operations with deterministic APIs and domain-tuned AI.",
  },
};
import Link from "next/link";
import { ArrowUpRight, Compass, Cpu, Layers, Shield } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { EditorialReveal } from "@/components/ui/editorial-reveal";
import { BreadcrumbJsonLd } from "@/components/ui/breadcrumb-jsonld";
import { EngineeringTrustStrip } from "@/components/ui/engineering-trust-strip";

const values = [
  {
    icon: Layers,
    title: "Respect Existing Investments",
    desc: "We never push unnecessary software migrations. Your team already knows its CRM, ERP, and finance tools—we make them work together.",
    bg: "#E8EAFB",
  },
  {
    icon: Cpu,
    title: "Deterministic First, AI Where It Shines",
    desc: "We pair rock-solid APIs and state machines with AI reasoning for unstructured documents, triage, and natural-language workflows.",
    bg: "#F0F2DC",
  },
  {
    icon: Compass,
    title: "Clarity Over Complexity",
    desc: "Every integration, dashboard, and agent is built to be observable, maintainable, and immediately understandable by your operators.",
    bg: "#E7EBF9",
  },
  {
    icon: Shield,
    title: "Measured by Operational Reality",
    desc: "We measure success by hours saved, error rates reduced, and faster turnaround—never vanity prototypes.",
    bg: "#F0F2DC",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F6F5EF] text-[#0B0E26]">
      <BreadcrumbJsonLd name="About" path="/about" />
      <Navbar />

      <main className="flex-1">
        {/* Editorial Hero */}
        <section className="hero-atmosphere pt-12 pb-12 md:pt-16 md:pb-16">
          <EditorialReveal immediate className="mx-auto max-w-[1320px] px-5 md:px-8 lg:px-14">
            <p className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.14em] text-[#465CE8]">
              ABOUT SIMPLIXLABS
            </p>
            <h1 className="mt-3 max-w-[880px] font-display text-[clamp(34px,4.4vw,60px)] font-extrabold leading-[1.05] tracking-[-0.035em] text-[#0B0E26]">
              Enterprise AI automation and systems engineering.
            </h1>
            <p className="mt-5 max-w-[700px] text-[16.5px] leading-[1.65] text-[#0B0E26]/78">
              SimplixLabs connects SAP, Salesforce, Zoho, Stripe, Microsoft 365,
              WhatsApp, and Slack into a unified operating layer—eliminating
              manual data entry with deterministic APIs, idempotent webhooks,
              and human-in-the-loop AI agents.
            </p>
          </EditorialReveal>
        </section>

        {/* Split Story & Architectural Visual */}
        <section className="pb-14 md:pb-20">
          <EditorialReveal delay={0.06} className="mx-auto max-w-[1320px] px-5 md:px-8 lg:px-14">
            <div className="grid grid-cols-1 overflow-hidden rounded-[26px] border border-[#E5E5DE] bg-white lg:grid-cols-12 shadow-editorial">
              <div className="relative min-h-[260px] lg:col-span-5">
                <Image
                  src="/images/architecture-cta.jpg"
                  alt="SimplixLabs modern architectural engineering perspective"
                  width={1200}
                  height={900}
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>

              <div className="lg:col-span-7 p-7 md:p-11 flex flex-col justify-center">
                <p className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.14em] text-[#777D88]">
                  OUR STORY &amp; PHILOSOPHY
                </p>
                <h2 className="mt-3 font-display text-[26px] md:text-[32px] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#0B0E26]">
                  Software shouldn&apos;t create more manual work.
                </h2>
                <p className="mt-4 text-[15px] leading-[1.65] text-[#0B0E26]/78">
                  Across growing companies, we kept seeing the same pattern:
                  capable teams using great tools—SAP, Salesforce, Zoho, Stripe,
                  Microsoft, WhatsApp—yet spending hours every day copying data
                  between tabs, chasing approvals in chat, and compiling manual
                  reports.
                </p>
                <p className="mt-3.5 text-[15px] leading-[1.65] text-[#0B0E26]/78">
                  Instead of selling another standalone dashboard, we engineer
                  the intelligence layer that connects those systems together,
                  automates the repetitive middle, and turns operational data
                  into real-time clarity—delivering up to 42% productivity
                  uplift, 31% lower processing cost, and 99.2% document
                  validation accuracy with full audit logs.
                </p>

                <div className="mt-7">
                  <Link
                    href="/contact"
                    className="btn-glass-dark inline-flex h-11 items-center gap-2 rounded-[11px] px-5 text-[14px] font-medium text-white"
                  >
                    <span>Work with our team</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </EditorialReveal>
        </section>

        {/* Core Engineering Principles */}
        <section className="border-t border-[#E5E5DE] py-14 md:py-20">
          <div className="mx-auto max-w-[1320px] px-5 md:px-8 lg:px-14">
            <p className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.14em] text-[#777D88]">
              HOW WE THINK
            </p>
            <h2 className="mt-3 font-display text-[clamp(28px,3.4vw,42px)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0B0E26]">
              Four principles behind every system we ship.
            </h2>

            <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-2">
              {values.map((val, idx) => {
                const Icon = val.icon;
                return (
                  <EditorialReveal key={val.title} delay={idx * 0.06}>
                  <div
                    style={{ backgroundColor: val.bg }}
                    className="relative h-full overflow-hidden rounded-[20px] border border-[#E5E5DE] p-6 md:p-8 shadow-editorial transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <div className="film-grain-overlay absolute inset-0" aria-hidden="true" />
                    <span className="relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-[11px] bg-white text-[#465CE8] shadow-xs">
                      <Icon className="h-5 w-5" strokeWidth={1.85} />
                    </span>
                    <h3 className="relative z-10 mt-4 font-display text-[20px] font-bold text-[#0B0E26]">
                      {val.title}
                    </h3>
                    <p className="relative z-10 mt-2.5 text-[14.5px] leading-[1.6] text-[#0B0E26]/78">
                      {val.desc}
                    </p>
                  </div>
                  </EditorialReveal>
                );
              })}
            </div>
          </div>
        </section>

        <EngineeringTrustStrip />
      </main>

      <Footer />
    </div>
  );
}
