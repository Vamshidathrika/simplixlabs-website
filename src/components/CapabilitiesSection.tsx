"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Layers, Sparkles, Code2 } from "lucide-react";
import {
  SimplixCollapsingCards,
  type SimplixCapabilityCardItem,
} from "@/components/ui/simplix-collapsing-cards";

const capabilities: SimplixCapabilityCardItem[] = [
  {
    id: "transformation",
    number: "01",
    title: "Business\nTransformation",
    compactTitle: "Business Transformation",
    description:
      "Reimagine processes, reduce operational friction and create scalable ways of working.",
    capabilities: [
      "Process Redesign",
      "Operating Models",
      "Workflow Optimization",
    ],
    href: "/what-we-do#transformation",
    ctaLabel: "Explore capability",
    icon: Layers,
    variant: "transformation",
    bg: "#E8EAFB",
    border: "#D8DDF8",
    accent: "#465CE8",
    accentText: "#465CE8",
    gradientFrom: "#929AE8",
    gradientTo: "#465CE8",
  },
  {
    id: "ai-automation",
    number: "02",
    title: "AI Automation",
    compactTitle: "AI Automation",
    description:
      "Bring intelligence to everyday operations with AI agents, workflow automation and intelligent processing.",
    capabilities: [
      "AI Agents & Workflows",
      "Document AI",
      "Intelligent Processing",
    ],
    href: "/what-we-do#ai-automation",
    ctaLabel: "Explore capability",
    icon: Sparkles,
    variant: "ai-automation",
    bg: "#F0F2DC",
    border: "#E2E6C5",
    accent: "#B8C96A",
    accentText: "#5B6E1C",
    gradientFrom: "#D9E6AC",
    gradientTo: "#B8C96A",
  },
  {
    id: "digital-engineering",
    number: "03",
    title: "Digital\nEngineering",
    compactTitle: "Digital Engineering",
    description:
      "Build custom systems, integrations and platforms that fit your business and scale with you.",
    capabilities: [
      "System Integrations",
      "Custom APIs",
      "Business Portals",
    ],
    href: "/what-we-do#digital-engineering",
    ctaLabel: "Explore capability",
    icon: Code2,
    variant: "digital-engineering",
    bg: "#E7EBF9",
    border: "#D5DCF5",
    accent: "#465CE8",
    accentText: "#465CE8",
    gradientFrom: "#929AE8",
    gradientTo: "#B8C96A",
  },
];

export function CapabilitiesSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="capabilities" className="py-12 md:py-16 lg:py-20">
      <div className="mx-auto max-w-[1320px] px-5 md:px-8 lg:px-14">
        <p className="font-mono-label text-[11px] font-medium uppercase tracking-[0.14em] text-[#777D88]">
          WHAT WE DO
        </p>
        <h2 className="mt-3 font-display text-[clamp(29px,3.6vw,48px)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#0B0E26]">
          Three capabilities. One connected outcome.
        </h2>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="mt-9"
        >
          <SimplixCollapsingCards
            items={capabilities}
            defaultActiveId="transformation"
          />
        </motion.div>
      </div>
    </section>
  );
}
