"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

const metrics = [
  { value: "42%", label: "Productivity uplift" },
  { value: "31%", label: "Operational cost reduction" },
  { value: "18+ hrs", label: "Manual work saved weekly" },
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
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative overflow-hidden rounded-[22px] bg-[#0B0E26] px-6 py-10 md:px-10 md:py-12 lg:px-12 lg:py-12 shadow-editorial"
        >
          {/* Left Curved Brand Gradient Artwork (Cobalt -> Periwinkle -> Muted Lime) */}
          <svg
            viewBox="0 0 460 280"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-4 -left-4 h-[240px] w-[340px] md:h-[280px] md:w-[400px]"
          >
            <defs>
              <linearGradient id="darkRibbon1" x1="0%" y1="100%" x2="88%" y2="12%">
                <stop offset="0%" stopColor="#465CE8" stopOpacity="0.95" />
                <stop offset="52%" stopColor="#929AE8" stopOpacity="0.52" />
                <stop offset="100%" stopColor="#0B0E26" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="darkRibbon2" x1="8%" y1="95%" x2="92%" y2="20%">
                <stop offset="0%" stopColor="#465CE8" stopOpacity="0.85" />
                <stop offset="50%" stopColor="#929AE8" stopOpacity="0.65" />
                <stop offset="92%" stopColor="#C6EB4B" stopOpacity="0.72" />
              </linearGradient>
              <filter id="darkGrain" x="-5%" y="-5%" width="110%" height="110%">
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.85"
                  numOctaves="2"
                  stitchTiles="stitch"
                  result="noise"
                />
                <feColorMatrix type="saturate" values="0" in="noise" result="mono" />
                <feComponentTransfer in="mono" result="soft">
                  <feFuncA type="linear" slope="0.06" />
                </feComponentTransfer>
                <feComposite in="soft" in2="SourceAlpha" operator="in" result="clipped" />
                <feBlend in="SourceGraphic" in2="clipped" mode="soft-light" />
              </filter>
            </defs>

            <g filter="url(#darkGrain)">
              <path
                d="M -20 280 C 10 175, 90 65, 225 25 C 310 0, 365 45, 345 125 C 325 205, 230 275, 100 280 Z"
                fill="url(#darkRibbon1)"
              />
              <path
                d="M -10 280 C 30 212, 110 158, 200 164 C 275 170, 305 225, 280 280 Z"
                fill="url(#darkRibbon2)"
              />
            </g>

            {/* Fine white contour lines */}
            <path
              d="M 8 270 C 44 182, 122 92, 248 56"
              stroke="#FFFFFF"
              strokeOpacity="0.24"
              strokeWidth="1.2"
            />
            <path
              d="M 36 278 C 82 212, 158 175, 258 186"
              stroke="#FFFFFF"
              strokeOpacity="0.18"
              strokeWidth="1.1"
            />
          </svg>

          {/* Content Grid */}
          <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Left/Center Headline (2 crisp lines, no orphan ROI.) */}
            <div className="lg:col-span-6 lg:pl-24 xl:pl-32">
              <p className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.14em] text-[#929AE8]">
                THE OUTCOME
              </p>
              <h2 className="mt-2.5 font-display text-[clamp(26px,3vw,38px)] font-extrabold leading-[1.1] tracking-[-0.025em] text-white">
                Higher efficiency.
                <br />
                <span className="sm:whitespace-nowrap">Lower cost. More ROI.</span>
              </h2>
            </div>

            {/* Right Metrics */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-0">
              {metrics.map((metric, idx) => (
                <div
                  key={metric.label}
                  className={`flex flex-col justify-center ${
                    idx > 0
                      ? "sm:border-l sm:border-[#929AE8]/20 sm:pl-6 lg:pl-8"
                      : ""
                  } ${idx < metrics.length - 1 ? "sm:pr-6" : ""}`}
                >
                  <div className="font-display text-[clamp(30px,3vw,38px)] font-extrabold leading-none tracking-[-0.02em] text-white">
                    {metric.value}
                  </div>
                  <p className="mt-2 text-[12.5px] leading-[1.35] text-[#DFE3FC]/70">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
