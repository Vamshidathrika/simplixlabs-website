import React from "react";
import Link from "next/link";
import { ShieldCheck, RefreshCw, UserCheck, Clock, ArrowUpRight } from "lucide-react";

const standards = [
  {
    icon: RefreshCw,
    title: "Idempotent & Resilient",
    detail:
      "Schema-validated APIs, webhook signature verification, and dead-letter retry queues prevent silent sync failures.",
    bg: "#E8EAFB",
    accent: "#465CE8",
  },
  {
    icon: ShieldCheck,
    title: "Security & Audit Trails",
    detail:
      "Least-privilege API credentials, TLS encryption in transit, role-based access, and immutable action logs.",
    bg: "#F0F2DC",
    accent: "#5B6E1C",
  },
  {
    icon: UserCheck,
    title: "Human-in-the-Loop AI",
    detail:
      "Confidence-threshold routing ensures low-certainty documents or edge cases go straight to your team for approval.",
    bg: "#E7EBF9",
    accent: "#465CE8",
  },
  {
    icon: Clock,
    title: "2–6 Week Phased Delivery",
    detail:
      "Direct architect-led implementation with zero rip-and-replace downtime, documented runbooks, and handover.",
    bg: "#F0F2DC",
    accent: "#5B6E1C",
  },
];

interface EngineeringTrustStripProps {
  compact?: boolean;
}

export function EngineeringTrustStrip({ compact = false }: EngineeringTrustStripProps) {
  return (
    <section
      aria-label="Engineering standards and governance"
      className={`border-t border-[#E5E5DE] ${compact ? "py-12 md:py-14" : "py-14 md:py-18"}`}
    >
      <div className="mx-auto max-w-[1320px] px-5 md:px-8 lg:px-14">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.14em] text-[#465CE8]">
              ENGINEERING &amp; GOVERNANCE STANDARDS
            </p>
            <h2 className="mt-2.5 font-display text-[clamp(24px,2.8vw,34px)] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#0B0E26]">
              Built for production reliability, auditability, and control.
            </h2>
          </div>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-1.5 text-[13.5px] font-semibold text-[#465CE8] hover:underline"
          >
            <span>Review our architecture standards</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {standards.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-[18px] border border-[#E5E5DE] bg-white p-5.5 shadow-editorial"
              >
                <span
                  style={{ backgroundColor: item.bg, color: item.accent }}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-[10px]"
                >
                  <Icon className="h-4.5 w-4.5" strokeWidth={1.9} />
                </span>
                <h3 className="mt-4 font-display text-[16px] font-bold text-[#0B0E26]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.58] text-[#0B0E26]/75">
                  {item.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
