"use client";

import React, { useState } from "react";
import { ArrowUpRight, CheckCircle2, Mail, Clock, MessageSquare } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { EditorialReveal } from "@/components/ui/editorial-reveal";
import { BorderBeam } from "@/components/ui/border-beam";

const systemOptions = [
  "SAP",
  "Salesforce",
  "Zoho",
  "Stripe",
  "Microsoft 365",
  "WhatsApp",
  "Slack",
  "Custom / Other",
];

const challengeOptions = [
  "System Integration & Sync",
  "AI Workflow Automation",
  "Document Intelligence / OCR",
  "Lead & Revenue Operations",
  "Custom Platform Engineering",
];

export default function ContactPage() {
  const [selectedSystems, setSelectedSystems] = useState<string[]>(["Salesforce", "WhatsApp"]);
  const [challenge, setChallenge] = useState<string>(challengeOptions[0]);
  const [submitted, setSubmitted] = useState(false);

  const toggleSystem = (sys: string) => {
    setSelectedSystems((prev) =>
      prev.includes(sys) ? prev.filter((s) => s !== sys) : [...prev, sys]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F5EF] text-[#0B0E26]">
      <Navbar />

      <main className="hero-atmosphere flex-1 py-12 md:py-16">
        <div className="mx-auto max-w-[1320px] px-5 md:px-8 lg:px-14">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Dark Consultation Info Panel */}
            <EditorialReveal immediate className="lg:col-span-5">
            <BorderBeam
              color="#929AE8"
              length={18}
              thickness={1.5}
              speed={6}
              className="relative h-full overflow-hidden rounded-[24px] bg-[#0B0E26] p-7 md:p-10 text-white flex flex-col justify-between shadow-editorial"
            >
              <div className="film-grain-overlay absolute inset-0" aria-hidden="true" />
              <div className="relative z-10">
                <p className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.14em] text-[#929AE8]">
                  TALK TO US
                </p>
                <h1 className="mt-3 font-display text-[clamp(30px,3.6vw,44px)] font-extrabold leading-[1.08] tracking-[-0.03em]">
                  Let&apos;s map your systems and bottlenecks.
                </h1>
                <p className="mt-4 text-[15px] leading-[1.6] text-white/75">
                  Share the tools your team relies on and where manual friction
                  slows you down. We&apos;ll respond with a practical
                  architecture perspective—not a generic sales pitch.
                </p>

                <div className="mt-8 flex flex-col gap-4 border-t border-white/15 pt-6 text-[14px]">
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-[#B8C96A]" />
                    <a href="mailto:hello@simplixlabs.com" className="hover:underline">
                      hello@simplixlabs.com
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="h-4 w-4 text-[#929AE8]" />
                    <span className="text-white/80">Response within 1 business day</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MessageSquare className="h-4 w-4 text-[#B8C96A]" />
                    <span className="text-white/80">30-min technical discovery session</span>
                  </div>
                </div>
              </div>

              <div className="relative z-10 mt-10 rounded-[16px] bg-white/5 border border-white/10 p-4.5 text-[13px] text-white/75">
                <span className="font-semibold text-white">What to expect:</span>{" "}
                We review your current stack, identify high-leverage automation
                points, and outline a phased implementation plan.
              </div>
            </BorderBeam>
            </EditorialReveal>

            {/* Right Interactive Discovery Form */}
            <EditorialReveal immediate delay={0.08} className="lg:col-span-7 rounded-[24px] border border-[#E5E5DE] bg-white p-7 md:p-10 shadow-editorial">
              {submitted ? (
                <div className="flex h-full flex-col items-start justify-center py-10">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#F0F2DC] text-[#5C6E1B]">
                    <CheckCircle2 className="h-6 w-6" />
                  </span>
                  <h2 className="mt-5 font-display text-[28px] font-extrabold text-[#0B0E26]">
                    Discovery request received.
                  </h2>
                  <p className="mt-2.5 max-w-[460px] text-[15px] leading-[1.6] text-[#0B0E26]/75">
                    Thank you for sharing your stack ({selectedSystems.join(", ") || "Custom"}) and focus area ({challenge}). Our engineering team will reach out within one business day.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 rounded-[10px] border border-[#E5E5DE] px-4 py-2 text-[13.5px] font-medium text-[#0B0E26] hover:bg-[#F6F5EF]"
                  >
                    Submit another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="block text-[13px] font-semibold text-[#0B0E26]">
                        Full name
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        placeholder="Aarav Mehta"
                        className="mt-1.5 h-11 w-full rounded-[10px] border border-[#E5E5DE] bg-[#F6F5EF]/60 px-3.5 text-[14px] text-[#0B0E26] focus:border-[#465CE8] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-[13px] font-semibold text-[#0B0E26]">
                        Work email
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        placeholder="aarav@company.com"
                        className="mt-1.5 h-11 w-full rounded-[10px] border border-[#E5E5DE] bg-[#F6F5EF]/60 px-3.5 text-[14px] text-[#0B0E26] focus:border-[#465CE8] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="company" className="block text-[13px] font-semibold text-[#0B0E26]">
                      Company &amp; role
                    </label>
                    <input
                      id="company"
                      type="text"
                      placeholder="Operations Lead at Acme Corp"
                      className="mt-1.5 h-11 w-full rounded-[10px] border border-[#E5E5DE] bg-[#F6F5EF]/60 px-3.5 text-[14px] text-[#0B0E26] focus:border-[#465CE8] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <span className="block text-[13px] font-semibold text-[#0B0E26]">
                      Primary focus area
                    </span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {challengeOptions.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setChallenge(opt)}
                          className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-colors ${
                            challenge === opt
                              ? "bg-[#465CE8] text-white"
                              : "border border-[#E5E5DE] bg-[#F6F5EF] text-[#0B0E26] hover:border-[#465CE8]"
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="block text-[13px] font-semibold text-[#0B0E26]">
                      Existing systems you want connected
                    </span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {systemOptions.map((sys) => {
                        const active = selectedSystems.includes(sys);
                        return (
                          <button
                            key={sys}
                            type="button"
                            onClick={() => toggleSystem(sys)}
                            className={`rounded-[10px] px-3 py-1.5 text-[12.5px] font-medium transition-colors ${
                              active
                                ? "border border-[#465CE8] bg-[#E8EAFB] text-[#465CE8]"
                                : "border border-[#E5E5DE] bg-white text-[#0B0E26]/80 hover:border-[#465CE8]/50"
                            }`}
                          >
                            {sys}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="notes" className="block text-[13px] font-semibold text-[#0B0E26]">
                      Describe the workflow or bottleneck
                    </label>
                    <textarea
                      id="notes"
                      rows={4}
                      placeholder="Tell us what currently requires manual effort across your tools..."
                      className="mt-1.5 w-full rounded-[10px] border border-[#E5E5DE] bg-[#F6F5EF]/60 p-3.5 text-[14px] text-[#0B0E26] focus:border-[#465CE8] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="group inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-[10px] bg-[#0B0E26] px-6 text-[14.5px] font-medium text-white transition-colors hover:bg-[#1B2145]"
                  >
                    <span>Request Discovery Session</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </form>
              )}
            </EditorialReveal>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
