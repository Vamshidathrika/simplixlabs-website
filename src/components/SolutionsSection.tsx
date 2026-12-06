"use client";

import React, { useRef } from "react";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  MotionValue,
} from "framer-motion";
import {
  MessageSquare,
  FileText,
  GitBranch,
  BarChart3,
  ArrowUpRight,
} from "lucide-react";

const solutions = [
  {
    id: "lead-management",
    number: "01",
    title: "Intelligent Lead Management",
    description:
      "Capture, qualify and follow up automatically across channels—routing high-intent prospects straight into your CRM.",
    tag: "WhatsApp · CRM · Routing",
    icon: MessageSquare,
    bg: "#F0F2DC",
    border: "#DDE2BC",
    cornerColor: "#B8C96A",
    iconColor: "#6B8020",
  },
  {
    id: "document-intelligence",
    number: "02",
    title: "Document Intelligence",
    description:
      "Extract, process and act on invoices, purchase orders, and contracts with AI and OCR—validated before entering your ERP.",
    tag: "OCR · 3-Way Match · ERP",
    icon: FileText,
    bg: "#E8EAFB",
    border: "#D4DAF6",
    cornerColor: "#929AE8",
    iconColor: "#465CE8",
  },
  {
    id: "workflow-automation",
    number: "03",
    title: "Workflow Automation",
    description:
      "Automate repetitive approvals, onboarding, and status handoffs across teams and disconnected systems.",
    tag: "Approvals · Triggers · SLAs",
    icon: GitBranch,
    bg: "#F0F2DC",
    border: "#DDE2BC",
    cornerColor: "#B8C96A",
    iconColor: "#465CE8",
  },
  {
    id: "operational-intelligence",
    number: "04",
    title: "Operational Intelligence",
    description:
      "Get unified visibility and real-time insights across revenue, fulfillment, and support for faster executive decisions.",
    tag: "Telemetry · Alerts · ROI",
    icon: BarChart3,
    bg: "#E7EBF9",
    border: "#D2D9F4",
    cornerColor: "#929AE8",
    iconColor: "#6B8020",
  },
];

interface StackingCardProps {
  item: (typeof solutions)[number];
  index: number;
  total: number;
  progress: MotionValue<number>;
  prefersReducedMotion: boolean | null;
}

function StackingSolutionCard({
  item,
  index,
  total,
  progress,
  prefersReducedMotion,
}: StackingCardProps) {
  const Icon = item.icon;
  const targetScale = 1 - (total - 1 - index) * 0.035;
  const start = index / total;
  const scale = useTransform(progress, [start, 1], [1, targetScale]);

  return (
    <div
      className="sticky pb-5 md:pb-6"
      style={{
        top: `calc(88px + ${index * 16}px)`,
        zIndex: index + 1,
      }}
    >
      <motion.div
        style={{
          scale: prefersReducedMotion ? 1 : scale,
          backgroundColor: item.bg,
          borderColor: item.border,
        }}
        className="group relative overflow-hidden rounded-[22px] border p-6 md:p-8 shadow-[0_14px_38px_rgba(11,14,38,0.07)] transition-colors duration-200 hover:border-[#465CE8]/45 origin-top"
      >
        {/* Soft feathered corner gradient wash */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full opacity-45 blur-xl transition-opacity duration-200 group-hover:opacity-65"
          style={{
            background: `radial-gradient(circle at center, ${item.cornerColor} 0%, transparent 72%)`,
          }}
        />
        <div className="film-grain-overlay absolute inset-0" aria-hidden="true" />

        <Link
          href={`/solutions#${item.id}`}
          className="relative z-10 flex flex-col justify-between gap-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#465CE8] rounded-[14px]"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-[11px] bg-white/90 shadow-xs">
                <Icon
                  className="h-4.5 w-4.5"
                  style={{ color: item.iconColor }}
                  strokeWidth={1.9}
                />
              </div>
              <span className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0B0E26]/60">
                {item.number} / {item.tag}
              </span>
            </div>

            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-[#0B0E26] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.9} />
            </span>
          </div>

          <div>
            <h3 className="font-display text-[21px] md:text-[24px] font-extrabold leading-[1.2] tracking-[-0.02em] text-[#0B0E26]">
              {item.title}
            </h3>
            <p className="mt-2.5 max-w-[54ch] text-[14.5px] md:text-[15.5px] leading-[1.58] text-[#0B0E26]/78">
              {item.description}
            </p>
          </div>
        </Link>
      </motion.div>
    </div>
  );
}

export function SolutionsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <section id="solutions" className="py-14 md:py-20 lg:py-24">
      <div className="mx-auto max-w-[1320px] px-5 md:px-8 lg:px-14">
        <div
          ref={containerRef}
          className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12"
        >
          {/* Left Sticky Editorial Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <p className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.14em] text-[#777D88]">
              BUILT FOR REAL BUSINESS CHALLENGES
            </p>
            <h2 className="mt-3 font-display text-[clamp(29px,3.6vw,48px)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#0B0E26]">
              Practical solutions that create measurable impact.
            </h2>
            <p className="mt-4 max-w-[420px] text-[15.5px] leading-[1.6] text-[#0B0E26]/75">
              Scroll through our core automation modules—each engineered to
              connect directly with your existing tools and eliminate manual
              bottlenecks.
            </p>

            <div className="mt-6">
              <Link
                href="/solutions"
                className="group inline-flex items-center gap-1.5 rounded-[10px] border border-[#0B0E26]/20 bg-white/75 px-4.5 py-2.5 text-[13.5px] font-semibold text-[#0B0E26] transition-colors hover:border-[#465CE8] hover:text-[#465CE8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#465CE8]"
              >
                <span>Explore all solutions</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.9}
                />
              </Link>
            </div>
          </div>

          {/* Right Seamless Stacking Cards Deck */}
          <div className="lg:col-span-7 flex flex-col">
            {solutions.map((item, idx) => (
              <StackingSolutionCard
                key={item.id}
                item={item}
                index={idx}
                total={solutions.length}
                progress={scrollYProgress}
                prefersReducedMotion={prefersReducedMotion}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
