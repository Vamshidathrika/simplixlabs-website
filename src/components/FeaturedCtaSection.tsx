"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export function FeaturedCtaSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="cta" className="py-10 md:py-16">
      <div className="mx-auto max-w-[1320px] px-5 md:px-8 lg:px-14">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative overflow-hidden rounded-[26px] border border-[#E5E5DE] bg-[#F6F5EF] shadow-editorial"
        >
          {/* Soft right-side gradient atmosphere */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 92% 78%, rgba(184, 201, 106, 0.28), transparent 46%), radial-gradient(ellipse at 38% 18%, rgba(146, 154, 232, 0.22), transparent 44%)",
            }}
          />
          <div className="film-grain-overlay absolute inset-0" aria-hidden="true" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* LEFT: Architectural Photograph (34% -> 4/12) */}
            <div className="relative min-h-[220px] sm:min-h-[260px] lg:col-span-4 lg:min-h-[300px] overflow-hidden">
              <Image
                src="/images/architecture-cta.jpg"
                alt="Modern commercial architectural tower with clean geometric lines"
                width={1200}
                height={900}
                sizes="(max-width: 1024px) 100vw, 35vw"
                className="absolute inset-0 h-full w-full object-cover object-center"
              />
              {/* Controlled overlay blending image edge toward periwinkle & ivory */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(70,92,232,0.12) 0%, rgba(146,154,232,0.22) 68%, rgba(246,245,239,0.92) 100%)",
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 lg:hidden"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(246,245,239,0) 55%, rgba(246,245,239,0.96) 100%)",
                }}
              />
            </div>

            {/* RIGHT: Editorial Copy & CTA (8/12) */}
            <div className="lg:col-span-8 flex flex-col justify-between gap-6 p-6 sm:p-8 md:p-10 lg:flex-row lg:items-center lg:gap-8 lg:py-12 lg:pr-12 lg:pl-6">
              <div className="max-w-[540px]">
                <p className="font-mono-label text-[11px] font-medium uppercase tracking-[0.14em] text-[#777D88]">
                  LET&apos;S BUILD BETTER SYSTEMS
                </p>

                <h2 className="mt-3 font-display text-[clamp(26px,3vw,36px)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0B0E26]">
                  Turn your operational challenges
                  <br className="hidden sm:inline" /> into a lasting advantage.
                </h2>

                <p className="mt-3.5 text-[15px] leading-[1.58] text-[#181B22]/75">
                  Connected systems, intelligent automation and business
                  workflows designed around how your organization actually
                  works.
                </p>
              </div>

              <div className="shrink-0">
                <Link
                  href="/contact"
                  className="btn-glass-dark group inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center gap-2 rounded-[11px] px-6 text-[14.5px] font-medium text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#465CE8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F5EF]"
                >
                  <span>Talk to Us</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={2}
                  />
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
