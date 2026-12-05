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
  CheckCircle2,
  BarChart3,
} from "lucide-react";

const currentSystems = [
  { label: "CRM", icon: Users },
  { label: "ERP", icon: Layers },
  { label: "Finance", icon: Wallet },
  { label: "Inventory", icon: Package },
  { label: "Communication", icon: MessageSquare },
  { label: "Other Tools", icon: LayoutGrid },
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

const EASE_EDITORIAL: [number, number, number, number] = [0.2, 1, 0.3, 1];

function HorizontalConnector({
  color,
  delay = 0,
  reducedMotion,
}: {
  color: string;
  delay?: number;
  reducedMotion: boolean;
}) {
  return (
    <motion.div
      aria-hidden="true"
      initial={reducedMotion ? false : { opacity: 0, scaleX: 0 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay, ease: EASE_EDITORIAL }}
      style={{ transformOrigin: "left center" }}
      className="flex h-full w-full items-center justify-center"
    >
      <svg
        viewBox="0 0 36 16"
        fill="none"
        className="h-4 w-full overflow-visible"
      >
        <circle cx="3" cy="8" r="2.5" fill={color} fillOpacity="0.85" />
        <line
          x1="5.5"
          y1="8"
          x2="30"
          y2="8"
          stroke={color}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M26.5 4L31.5 8L26.5 12"
          stroke={color}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </motion.div>
  );
}

function VerticalConnector({
  color,
  delay = 0,
  reducedMotion,
}: {
  color: string;
  delay?: number;
  reducedMotion: boolean;
}) {
  return (
    <motion.div
      aria-hidden="true"
      initial={reducedMotion ? false : { opacity: 0, scaleY: 0 }}
      whileInView={{ opacity: 1, scaleY: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay, ease: EASE_EDITORIAL }}
      style={{ transformOrigin: "top center" }}
      className="flex items-center justify-center py-1"
    >
      <svg viewBox="0 0 16 32" fill="none" className="h-8 w-4">
        <circle cx="8" cy="3" r="2.5" fill={color} fillOpacity="0.85" />
        <line
          x1="8"
          y1="5.5"
          x2="8"
          y2="26.5"
          stroke={color}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M4 23L8 28L12 23"
          stroke={color}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </motion.div>
  );
}

export function IntelligenceLayerSection() {
  const prefersReducedMotion = Boolean(useReducedMotion());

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

        {/* 3-Stage Architecture Composition */}
        {/* Desktop (lg+): 32% / connector / 40% / connector / 28% */}
        {/* Tablet (md): Row 1 = Panel 1 + connector + Panel 2; Row 2 = Panel 3 */}
        {/* Mobile (< md): Vertical stack with downward connectors */}
        <div className="mt-10 lg:mt-14 grid grid-cols-1 items-stretch md:grid-cols-[minmax(0,1fr)_32px_minmax(0,1.25fr)] lg:grid-cols-[minmax(0,32fr)_36px_minmax(0,40fr)_36px_minmax(0,28fr)]">
          {/* STAGE 1: Your Current Setup (32%) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.48, ease: EASE_EDITORIAL }}
            className="flex flex-col justify-between rounded-[22px] border border-[#D8DDF8] bg-[#E8EAFB] p-6 shadow-editorial"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-[16px] font-bold tracking-[-0.015em] text-[#181B22]">
                Your current setup
              </h3>
              <span className="font-mono-label text-[10px] font-medium uppercase tracking-[0.12em] text-[#465CE8]/80">
                01 / INPUTS
              </span>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-2 lg:grid-cols-3">
              {currentSystems.map((sys) => {
                const Icon = sys.icon;
                return (
                  <div
                    key={sys.label}
                    className="flex min-h-[76px] flex-col items-center justify-center rounded-[12px] border border-[#DFE3FC] bg-white px-1.5 py-3 text-center shadow-xs transition-transform duration-200 hover:-translate-y-0.5 lg:px-2.5"
                  >
                    <Icon
                      className="mb-1.5 h-[18px] w-[18px] text-[#181B22]/85"
                      strokeWidth={1.65}
                    />
                    <span className="text-[10.5px] font-medium leading-tight text-[#181B22]/90 lg:text-[11.5px]">
                      {sys.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Connector 1: Cobalt (Panel 1 -> Panel 2) */}
          <div className="flex items-center justify-center">
            <div className="hidden w-full md:flex">
              <HorizontalConnector
                color="#465CE8"
                delay={0.12}
                reducedMotion={prefersReducedMotion}
              />
            </div>
            <div className="flex pb-4 md:hidden">
              <VerticalConnector
                color="#465CE8"
                delay={0.12}
                reducedMotion={prefersReducedMotion}
              />
            </div>
          </div>

          {/* STAGE 2: SimplixLabs Intelligence Layer (40%) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.1, ease: EASE_EDITORIAL }}
            className="relative flex flex-col justify-center rounded-[22px] border border-[#DCE0F2] bg-white px-6 pb-7 pt-9 shadow-editorial"
          >
            {/* Compact Cobalt Capsule Label */}
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#465CE8] px-4 py-1.5 text-[11.5px] font-semibold tracking-[-0.01em] text-white shadow-xs">
              SimplixLabs Intelligence Layer
            </div>

            <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center">
              {/* Left 40%: Enlarged Floating Geometric Planes (Focal Illustration) */}
              <div
                aria-hidden="true"
                className="relative flex h-[168px] w-full shrink-0 items-center justify-center sm:w-[40%]"
              >
                {/* Bottom Plane: Muted Lime */}
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: 0.16, ease: EASE_EDITORIAL }}
                  className="absolute bottom-2 h-[66px] w-[132px] overflow-hidden rounded-[14px] border border-white/60 shadow-sm"
                  style={{
                    background:
                      "linear-gradient(135deg, #D9E6AC 0%, #B8C96A 100%)",
                    transform: "perspective(460px) rotateX(48deg) rotateZ(-26deg)",
                  }}
                >
                  <div className="film-grain-overlay absolute inset-0" />
                </motion.div>

                {/* Middle Plane: Cobalt */}
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: 0.25, ease: EASE_EDITORIAL }}
                  className="absolute bottom-[36px] h-[66px] w-[132px] overflow-hidden rounded-[14px] border border-white/65 shadow-sm"
                  style={{
                    background:
                      "linear-gradient(135deg, #929AE8 0%, #465CE8 100%)",
                    transform: "perspective(460px) rotateX(48deg) rotateZ(-26deg)",
                  }}
                >
                  <div className="film-grain-overlay absolute inset-0" />
                </motion.div>

                {/* Top Plane: Periwinkle / Lavender */}
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: 0.34, ease: EASE_EDITORIAL }}
                  className="absolute bottom-[68px] h-[66px] w-[132px] overflow-hidden rounded-[14px] border border-white/85 shadow-md"
                  style={{
                    background:
                      "linear-gradient(135deg, #DFE3FC 0%, #929AE8 100%)",
                    transform: "perspective(460px) rotateX(48deg) rotateZ(-26deg)",
                  }}
                >
                  <div className="film-grain-overlay absolute inset-0" />
                </motion.div>
              </div>

              {/* Right 60%: Four Capability Statements */}
              <ul className="flex w-full flex-col gap-3.5 sm:w-[60%]">
                {layerFeatures.map((feat, idx) => (
                  <motion.li
                    key={feat}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{
                      duration: 0.42,
                      delay: 0.24 + idx * 0.06,
                      ease: EASE_EDITORIAL,
                    }}
                    className="flex items-center gap-2.5 text-[14px] font-medium text-[#181B22]"
                  >
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-[#465CE8]"
                      strokeWidth={2}
                    />
                    <span>{feat}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Connector 2: Muted Lime (Panel 2 -> Panel 3) */}
          <div className="flex items-center justify-center md:col-span-3 lg:col-span-1">
            <div className="hidden w-full lg:flex">
              <HorizontalConnector
                color="#9EB14F"
                delay={0.38}
                reducedMotion={prefersReducedMotion}
              />
            </div>
            <div className="flex lg:hidden">
              <VerticalConnector
                color="#9EB14F"
                delay={0.38}
                reducedMotion={prefersReducedMotion}
              />
            </div>
          </div>

          {/* STAGE 3: Business Impact (28%) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.48, delay: 0.34, ease: EASE_EDITORIAL }}
            className="flex flex-col justify-between rounded-[22px] border border-[#E2E6C5] bg-[#F0F2DC] p-6 shadow-editorial md:col-span-3 lg:col-span-1"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <BarChart3 className="h-4 w-4 text-[#6B7E24]" strokeWidth={2} />
                <h3 className="font-display text-[16px] font-bold tracking-[-0.015em] text-[#181B22]">
                  Business impact
                </h3>
              </div>
              <span className="font-mono-label text-[10px] font-medium uppercase tracking-[0.12em] text-[#6B7E24]/85">
                03 / OUTCOME
              </span>
            </div>

            <ul className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-1">
              {impactItems.map((impact, idx) => (
                <motion.li
                  key={impact}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 0.42,
                    delay: 0.42 + idx * 0.06,
                    ease: EASE_EDITORIAL,
                  }}
                  className="flex items-center gap-2.5 text-[14px] font-medium text-[#181B22]/90"
                >
                  <span className="flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-[#B8C96A]/50 text-[#4E5E18]">
                    <svg
                      viewBox="0 0 12 12"
                      fill="none"
                      className="h-2.5 w-2.5"
                      aria-hidden="true"
                    >
                      <path
                        d="M2.5 6.2L4.8 8.5L9.5 3.5"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span>{impact}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
