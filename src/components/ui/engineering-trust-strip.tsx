import React from "react";
import Link from "next/link";
import { ShieldCheck, RefreshCw, UserCheck, Clock, ArrowUpRight, Lock } from "lucide-react";

const standards = [
  {
    icon: RefreshCw,
    title: "Idempotent & Resilient APIs",
    detail:
      "Typed TypeScript/Python services with HMAC-SHA256 webhook verification, exponential backoff, and dead-letter retry queues.",
    bg: "#E8EAFB",
    accent: "#465CE8",
  },
  {
    icon: ShieldCheck,
    title: "SOC 2-Aligned Security & Audit",
    detail:
      "Least-privilege OAuth 2.0 scopes, TLS 1.3 encryption in transit, role-based access controls, and immutable execution logs.",
    bg: "#F0F2DC",
    accent: "#5B6E1C",
  },
  {
    icon: UserCheck,
    title: "Deterministic + AI Guardrails",
    detail:
      "Schema-validated LLM extraction paired with confidence-threshold routing so edge cases go straight to your team for review.",
    bg: "#E7EBF9",
    accent: "#465CE8",
  },
  {
    icon: Clock,
    title: "2–6 Week Delivery & Full IP",
    detail:
      "Architect-led delivery in your own cloud or repo with 100% client IP ownership, documented runbooks, and 30-day hypercare.",
    bg: "#F0F2DC",
    accent: "#5B6E1C",
  },
];

interface EngineeringTrustStripProps {
  compact?: boolean;
  showSectorProof?: boolean;
}

const sectorProof = [
  {
    sector: "Multi-Location Real Estate",
    outcome: "48% faster lead response & 16+ hrs/wk saved per team",
    href: "/work#real-estate-lead-qualification",
  },
  {
    sector: "Distribution & Retail",
    outcome: "34% lower invoice processing cost & 99.2% validation accuracy",
    href: "/work#retail-invoice-reconciliation",
  },
  {
    sector: "Coworking & Workspaces",
    outcome: "38% faster member onboarding & real-time multi-center telemetry",
    href: "/work#coworking-member-operations",
  },
];

export function EngineeringTrustStrip({
  compact = false,
  showSectorProof = false,
}: EngineeringTrustStripProps) {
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
              Production reliability, security governance, and full code ownership.
            </h2>
          </div>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-1.5 text-[13.5px] font-semibold text-[#465CE8] hover:underline"
          >
            <span>Discuss security &amp; architecture</span>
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

        {showSectorProof && (
          <div className="mt-6 grid grid-cols-1 gap-3.5 md:grid-cols-3">
            {sectorProof.map((proof) => (
              <Link
                key={proof.sector}
                href={proof.href}
                className="group flex flex-col justify-between rounded-[16px] border border-[#E5E5DE] bg-[#F6F5EF]/75 p-4.5 transition-colors hover:border-[#465CE8]/40 hover:bg-white"
              >
                <span className="font-mono-label text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#465CE8]">
                  {proof.sector}
                </span>
                <p className="mt-1.5 text-[13.5px] font-semibold leading-[1.45] text-[#0B0E26] group-hover:text-[#465CE8]">
                  {proof.outcome}
                </p>
              </Link>
            ))}
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-[#E5E5DE] bg-white/75 px-5 py-3.5 text-[12.5px] text-[#0B0E26]/80">
          <div className="flex items-center gap-2">
            <Lock className="h-3.5 w-3.5 text-[#465CE8]" />
            <span>
              <strong>Zero vendor lock-in:</strong> deployed directly into your
              AWS, GCP, Azure, or Vercel infrastructure with NDA protection from
              day one.
            </span>
          </div>
          <span className="font-mono-label text-[11px] text-[#777D88]">
            DIRECT ARCHITECT ACCESS · HELLO@SIMPLIXLABS.COM
          </span>
        </div>
      </div>
    </section>
  );
}
