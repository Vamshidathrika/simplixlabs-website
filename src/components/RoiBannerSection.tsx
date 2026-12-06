"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { TrendingUp, ArrowDownRight, Clock } from "lucide-react";
import { BorderBeam } from "@/components/ui/border-beam";

const metrics = [
  {
    value: "42%",
    label: "Productivity uplift",
    icon: TrendingUp,
    pillBg: "#E8EAFB",
    accent: "#465CE8",
  },
  {
    value: "31%",
    label: "Operational cost reduction",
    icon: ArrowDownRight,
    pillBg: "#F0F2DC",
    accent: "#5B6E1C",
  },
  {
    value: "18+ hrs",
    label: "Manual work saved weekly",
    icon: Clock,
    pillBg: "#E7EBF9",
    accent: "#465CE8",
  },
];

export function RoiBannerSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="outcome" className="py-10 md:py-14">
      <div className="mx-auto max-w-[1320px] px-5 md:px-8 lg:px-14">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: [0.2, 1, 0.3, 1] }}
        >
          <BorderBeam
            color="#465CE8"
            length={16}
            thickness={1.5}
            speed={7}
            className="relative overflow-hidden rounded-[24px] border border-[#DCE0F2] px-6 py-9 md:px-10 md:py-11 lg:px-12 lg:py-12 shadow-editorial"
            style={{
              background:
                "linear-gradient(125deg, #FFFFFF 0%, #EEF1FD 48%, #F1F4DF 100%)",
            }}
          >
            {/* Monochromatic film grain over gradient surface */}
            <div className="film-grain-overlay absolute inset-0" aria-hidden="true" />

            {/* Soft architectural gradient ribbons (Cobalt -> Periwinkle -> Muted Lime) */}
            <svg
              viewBox="0 0 520 260"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-6 -left-6 h-[220px] w-[360px] md:h-[260px] md:w-[440px]"
            >
              <defs>
                <linearGradient id="roiRibbonSoft1" x1="0%" y1="100%" x2="88%" y2="12%">
                  <stop offset="0%" stopColor="#465CE8" stopOpacity="0.16" />
                  <stop offset="55%" stopColor="#929AE8" stopOpacity="0.14" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="roiRibbonSoft2" x1="8%" y1="95%" x2="92%" y2="20%">
                  <stop offset="0%" stopColor="#929AE8" stopOpacity="0.18" />
                  <stop offset="55%" stopColor="#B8C96A" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                </linearGradient>
              </defs>

              <path
                d="M -20 260 C 18 165, 98 62, 240 24 C 325 2, 378 46, 354 126 C 330 202, 232 256, 102 260 Z"
                fill="url(#roiRibbonSoft1)"
              />
              <path
                d="M -10 260 C 34 196, 118 146, 212 154 C 286 160, 314 212, 286 260 Z"
                fill="url(#roiRibbonSoft2)"
              />
              <path
                d="M 10 250 C 48 168, 128 84, 256 50"
                stroke="#465CE8"
                strokeOpacity="0.22"
                strokeWidth="1.2"
              />
              <path
                d="M 38 256 C 84 194, 162 162, 264 174"
                stroke="#859936"
                strokeOpacity="0.24"
                strokeWidth="1.1"
              />
            </svg>

            {/* Content Grid */}
            <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              {/* Left Headline */}
              <div className="lg:col-span-5">
                <p className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.14em] text-[#465CE8]">
                  THE OUTCOME
                </p>
                <h2 className="mt-2.5 font-display text-[clamp(26px,3vw,38px)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0B0E26]">
                  Higher efficiency.
                  <br />
                  <span className="sm:whitespace-nowrap">Lower cost. More ROI.</span>
                </h2>
                <p className="mt-3 max-w-[38ch] text-[14.5px] leading-[1.55] text-[#0B0E26]/72">
                  Measurable operational gains achieved by connecting existing
                  tools and automating repetitive workflows.
                </p>
              </div>

              {/* Right 3 Elevated Metric Cards */}
              <div className="lg:col-span-7 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                {metrics.map((metric, idx) => {
                  const Icon = metric.icon;
                  return (
                    <motion.div
                      key={metric.label}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{
                        duration: 0.42,
                        delay: 0.08 + idx * 0.07,
                        ease: [0.2, 1, 0.3, 1],
                      }}
                      className="flex flex-col justify-between rounded-[18px] border border-white/90 bg-white/82 p-5 shadow-[0_6px_20px_rgba(11,14,38,0.05)] backdrop-blur-md transition-transform duration-200 hover:-translate-y-0.5"
                    >
                      <div className="flex items-center justify-between">
                        <span
                          style={{ backgroundColor: metric.pillBg, color: metric.accent }}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-[9px]"
                        >
                          <Icon className="h-4 w-4" strokeWidth={2} />
                        </span>
                        <span className="font-mono-label text-[10px] font-medium uppercase tracking-[0.12em] text-[#777D88]">
                          0{idx + 1}
                        </span>
                      </div>

                      <div className="mt-5">
                        <div className="font-display text-[clamp(28px,2.8vw,36px)] font-extrabold leading-none tracking-[-0.025em] text-[#0B0E26]">
                          {metric.value}
                        </div>
                        <p className="mt-2 text-[13px] font-medium leading-[1.35] text-[#0B0E26]/72">
                          {metric.label}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </BorderBeam>
        </motion.div>
      </div>
    </section>
  );
}
