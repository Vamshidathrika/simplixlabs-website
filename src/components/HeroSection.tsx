"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Layers, Workflow, TrendingUp } from "lucide-react";
import { HeroArtwork } from "./HeroArtwork";

const benefits = [
  { icon: Layers, text: "Works with your current systems" },
  { icon: Workflow, text: "Automates across workflows" },
  { icon: TrendingUp, text: "Delivers measurable ROI" },
];

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="hero-atmosphere relative overflow-hidden bg-[#F6F5EF] pt-8 pb-8 md:pt-12 md:pb-10 lg:pt-12 lg:pb-10">
      {/* Uploaded Hero Background Artwork (Desktop 2x AVIF + Mobile Vertical) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 select-none"
      >
        {/* Desktop & Tablet Background */}
        <div className="hidden md:block absolute inset-0">
          <Image
            src="/images/hero-bg-2x.avif"
            alt=""
            width={1920}
            height={1080}
            priority
            unoptimized
            fetchPriority="high"
            loading="eager"
            decoding="sync"
            sizes="100vw"
            className="absolute inset-0 h-full w-full object-cover object-[100%_60%] opacity-95"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, #F6F5EF 0%, rgba(246,245,239,0.92) 32%, rgba(246,245,239,0) 58%), linear-gradient(180deg, #F6F5EF 0%, rgba(246,245,239,0) 14%, rgba(246,245,239,0) 84%, #F6F5EF 100%)",
            }}
          />
        </div>

        {/* Mobile Vertical Background */}
        <div className="md:hidden absolute inset-0">
          <Image
            src="/images/hero-bg-mobile.jpg"
            alt=""
            width={900}
            height={1200}
            priority
            unoptimized
            fetchPriority="high"
            loading="eager"
            decoding="sync"
            sizes="100vw"
            className="absolute inset-0 h-full w-full object-cover object-bottom opacity-95"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, #F6F5EF 0%, rgba(246,245,239,0.95) 42%, rgba(246,245,239,0) 64%, rgba(246,245,239,0.88) 96%, #F6F5EF 100%)",
            }}
          />
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-[1320px] px-5 md:px-8 lg:px-14">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column (52% -> 6/12 or 7/12, using 6/12 + subtle balance) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 1, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="lg:col-span-6 lg:pr-4"
          >
            <p className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0B0E26]/75">
              BUSINESS TRANSFORMATION × AI AUTOMATION × DIGITAL ENGINEERING
            </p>

            <h1 className="mt-4 font-display text-[clamp(36px,4.2vw,60px)] font-extrabold leading-[1.04] tracking-[-0.035em] text-[#0B0E26]">
              <span className="md:whitespace-nowrap">Your existing systems.</span>
              <br />
              Working smarter.
              <br />
              <span className="relative inline-block">
                Together.
                {/* Vibrant lime brush underline */}
                <svg
                  viewBox="0 0 250 18"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-2.5 left-0 w-[96%] max-w-[245px]"
                >
                  <path
                    d="M3 11.5C68 5.2 152 3.8 244 8.2"
                    stroke="#C6EB4B"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                  <path
                    d="M14 14.2C82 9.4 166 7.8 232 10.6"
                    stroke="#B8C96A"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    opacity="0.7"
                  />
                </svg>
              </span>
            </h1>

            <p className="mt-6 max-w-[540px] text-[15.5px] md:text-[17px] leading-[1.6] text-[#0B0E26]/78">
              SimplixLabs is a business transformation, AI automation, and
              digital engineering studio for growing enterprises worldwide. We
              connect your existing CRM, ERP, finance, and messaging tools to
              automate workflows and deliver measurable ROI.
            </p>

            {/* CTAs */}
            <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <Link
                href="/contact"
                className="btn-glass-dark group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[11px] px-5.5 text-[14px] font-medium text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#465CE8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F5EF]"
              >
                <span>Discuss Your Business Challenge</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={2}
                />
              </Link>

              <Link
                href="/what-we-do"
                className="btn-glass-light inline-flex min-h-[46px] items-center justify-center rounded-[11px] px-5.5 text-[14px] font-medium text-[#0B0E26] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#465CE8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F5EF]"
              >
                Explore What We Do
              </Link>
            </div>

            {/* 3 Benefit Indicators */}
            <div className="mt-8 flex flex-wrap lg:flex-nowrap items-center gap-x-3.5 gap-y-2 text-[12px] font-medium text-[#0B0E26]/75">
              {benefits.map((benefit, idx) => {
                const Icon = benefit.icon;
                return (
                  <React.Fragment key={benefit.text}>
                    <div className="inline-flex items-center gap-1.5 whitespace-nowrap">
                      <Icon className="h-3.5 w-3.5 shrink-0 text-[#465CE8]" strokeWidth={1.75} />
                      <span>{benefit.text}</span>
                    </div>
                    {idx < benefits.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="hidden sm:inline-block h-3.5 w-[1px] shrink-0 bg-[#E5E5DE]"
                      />
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </motion.div>

          {/* Right Column (48% -> 6/12) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 1, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="lg:col-span-6"
          >
            <HeroArtwork />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
