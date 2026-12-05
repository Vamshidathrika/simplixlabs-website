"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Users,
  Layers,
  Wallet,
  Package,
  MessageSquare,
  LayoutGrid,
  ArrowRight,
  ArrowDown,
  CheckCircle2,
  BarChart3,
} from "lucide-react";

const currentSystems = [
  { label: "CRM", icon: Users },
  { label: "ERP", icon: Layers },
  { label: "Finance", icon: Wallet },
  { label: "Inventory", icon: Package },
  { label: "Communication", icon: MessageSquare },
  { label: "Other tools", icon: LayoutGrid },
];

const layerFeatures = [
  "Integrations & data sync",
  "Process automation",
  "AI agents & intelligence",
  "Unified visibility",
];

const impactItems = [
  "Higher productivity",
  "Lower operational cost",
  "Faster turnaround",
  "Measurable ROI",
];

export function IntelligenceLayerSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="intelligence-layer"
      className="py-16 md:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-5 md:px-8 lg:px-14">
        {/* Header Row */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono-label text-[11px] font-medium uppercase tracking-[0.14em] text-[#777D88]">
              THE SIMPLIXLABS SYSTEM
            </p>
            <h2 className="mt-3 font-display text-[clamp(29px,3.6vw,48px)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#0B0E26]">
              An intelligence layer
              <br />
              for your business operations.
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pb-1">
            <p className="text-[15.5px] leading-[1.6] text-[#181B22]/75">
              We integrate with your existing systems — like CRM, ERP, finance
              and communication tools — add automation and AI, and turn them into
              a unified, high-performing operation.
            </p>
          </div>
        </div>

        {/* 3-Stage Architecture Diagram */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mt-10 lg:mt-12 flex flex-col lg:flex-row items-stretch lg:items-center gap-4 lg:gap-5"
        >
          {/* STAGE 1: Your Current Setup */}
          <div className="w-full lg:w-[31%] rounded-[20px] border border-[#DFE3FC] bg-[#E8EAFB] p-5 md:p-6 shadow-editorial">
            <h3 className="font-display text-[15px] font-semibold text-[#181B22]">
              Your current setup
            </h3>

            <div className="mt-4 grid grid-cols-3 gap-2.5">
              {currentSystems.map((sys) => {
                const Icon = sys.icon;
                return (
                  <div
                    key={sys.label}
                    className="flex flex-col items-center justify-center rounded-[12px] border border-[#E5E5DE]/80 bg-white px-2 py-3 text-center shadow-xs"
                  >
                    <Icon
                      className="h-4 w-4 text-[#181B22]/80 mb-1.5"
                      strokeWidth={1.65}
                    />
                    <span className="text-[11px] font-medium text-[#181B22]/85 leading-tight">
                      {sys.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Connector 1 */}
          <div className="flex items-center justify-center py-1 lg:py-0 text-[#181B22]/55">
            <ArrowRight className="hidden lg:block h-5 w-5" strokeWidth={1.6} />
            <ArrowDown className="lg:hidden h-5 w-5" strokeWidth={1.6} />
          </div>

          {/* STAGE 2: SimplixLabs Intelligence Layer */}
          <div className="relative w-full lg:w-[40%] rounded-[22px] border border-[#E5E5DE] bg-white/85 px-5 pb-6 pt-8 md:px-7 md:pb-7 md:pt-9 shadow-editorial">
            {/* Top-centered Cobalt Capsule Label */}
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#465CE8] px-4 py-1.5 text-[11.5px] font-medium tracking-[-0.01em] text-white shadow-sm">
              SimplixLabs Intelligence Layer
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-6">
              {/* Stacked Translucent Geometric Planes */}
              <div
                aria-hidden="true"
                className="relative flex h-[126px] w-[142px] shrink-0 items-center justify-center"
              >
                {/* Bottom Plane: Muted Lime */}
                <div
                  className="absolute bottom-1.5 h-[56px] w-[112px] rounded-[12px] border border-white/50 shadow-sm"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(217,230,172,0.92) 0%, rgba(184,201,106,0.95) 100%)",
                    transform: "perspective(420px) rotateX(48deg) rotateZ(-26deg)",
                  }}
                />
                {/* Middle Plane: Cobalt / Lavender */}
                <div
                  className="absolute bottom-[28px] h-[56px] w-[112px] rounded-[12px] border border-white/60 shadow-sm backdrop-blur-xs"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(146,154,232,0.86) 0%, rgba(70,92,232,0.82) 100%)",
                    transform: "perspective(420px) rotateX(48deg) rotateZ(-26deg)",
                  }}
                />
                {/* Top Plane: Periwinkle */}
                <div
                  className="absolute bottom-[50px] h-[56px] w-[112px] rounded-[12px] border border-white/80 shadow-md backdrop-blur-xs"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(223,227,252,0.94) 0%, rgba(146,154,232,0.88) 100%)",
                    transform: "perspective(420px) rotateX(48deg) rotateZ(-26deg)",
                  }}
                />
              </div>

              {/* Layer Capabilities List */}
              <ul className="flex flex-col gap-3 w-full">
                {layerFeatures.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-center gap-2.5 text-[13.5px] font-medium text-[#181B22]"
                  >
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-[#465CE8]"
                      strokeWidth={2}
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Connector 2 */}
          <div className="flex items-center justify-center py-1 lg:py-0 text-[#181B22]/55">
            <ArrowRight className="hidden lg:block h-5 w-5" strokeWidth={1.6} />
            <ArrowDown className="lg:hidden h-5 w-5" strokeWidth={1.6} />
          </div>

          {/* STAGE 3: Business Impact */}
          <div className="w-full lg:w-[25%] rounded-[20px] border border-[#E5E5DE] bg-[#F0F2DC] p-5 md:p-6 shadow-editorial">
            <div className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-[#7F9431]" strokeWidth={2} />
              <h3 className="font-display text-[15px] font-semibold text-[#181B22]">
                Business impact
              </h3>
            </div>

            <ul className="mt-4 flex flex-col gap-3">
              {impactItems.map((impact) => (
                <li
                  key={impact}
                  className="flex items-center gap-2.5 text-[13.5px] font-medium text-[#181B22]/90"
                >
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#B8C96A]/45 text-[#4E5E18]">
                    <svg
                      viewBox="0 0 12 12"
                      fill="none"
                      className="h-2.5 w-2.5"
                      aria-hidden="true"
                    >
                      <path
                        d="M2.5 6.2L4.8 8.5L9.5 3.5"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span>{impact}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
