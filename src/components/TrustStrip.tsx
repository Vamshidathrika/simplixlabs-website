"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Database, Layers, Wallet, Cpu, Workflow } from "lucide-react";

const ecosystemCategories = [
  { label: "Enterprise CRM", icon: Database },
  { label: "Cloud ERP", icon: Layers },
  { label: "Finance & Billing", icon: Wallet },
  { label: "AI Orchestration", icon: Cpu },
  { label: "Workflow APIs", icon: Workflow },
];

export function TrustStrip() {
  const prefersReducedMotion = useReducedMotion();
  const trackItems = [...ecosystemCategories, ...ecosystemCategories];

  return (
    <section
      aria-label="Supported business ecosystems"
      className="border-y border-[#E5E5DE] bg-[#F6F5EF]"
    >
      <div className="mx-auto flex max-w-[1320px] flex-col gap-3 px-5 py-4 md:flex-row md:items-center md:gap-8 md:px-8 lg:px-14">
        <p className="font-mono-label shrink-0 text-[10.5px] font-medium uppercase leading-[1.35] tracking-[0.12em] text-[#777D88]">
          TRUSTED BY GROWING
          <br className="hidden md:inline" /> BUSINESSES
        </p>

        {/* Smooth Marquee Track */}
        <div
          className="relative flex-1 overflow-hidden"
          style={{
            maskImage:
              "linear-gradient(90deg, transparent 0%, black 6%, black 94%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(90deg, transparent 0%, black 6%, black 94%, transparent 100%)",
          }}
        >
          {prefersReducedMotion ? (
            <div className="flex flex-wrap items-center gap-x-8 gap-y-2.5">
              {ecosystemCategories.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex shrink-0 items-center gap-2 text-[#0B0E26]/65"
                  >
                    <Icon className="h-[17px] w-[17px]" strokeWidth={1.65} />
                    <span className="font-display text-[13.5px] font-semibold tracking-[-0.01em] whitespace-nowrap">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>
          ) : (
            <motion.div
              className="flex w-max items-center gap-10 md:gap-14"
              animate={{ x: ["0%", "-50%"] }}
              transition={{
                duration: 24,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              {trackItems.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={`${item.label}-${idx}`}
                    className="flex shrink-0 items-center gap-2 text-[#0B0E26]/65 transition-colors hover:text-[#0B0E26]"
                  >
                    <Icon className="h-[17px] w-[17px]" strokeWidth={1.65} />
                    <span className="font-display text-[13.5px] font-semibold tracking-[-0.01em] whitespace-nowrap">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
