"use client";

import React, { useId, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Plus, type LucideIcon } from "lucide-react";

export type CollapsingCardVariant = "transformation" | "ai-automation" | "digital-engineering";

export interface SimplixCapabilityCardItem {
  id: string;
  number: string;
  title: string;
  compactTitle?: string;
  description: string;
  capabilities: string[];
  href: string;
  ctaLabel?: string;
  icon: LucideIcon;
  variant: CollapsingCardVariant;
  bg: string;
  border: string;
  accent: string;
  accentText: string;
  gradientFrom: string;
  gradientTo: string;
}

export interface SimplixCollapsingCardsProps {
  items: SimplixCapabilityCardItem[];
  defaultActiveId?: string;
  className?: string;
  /** Desktop flex expansion transition duration in ms (default 750) */
  expansionDurationMs?: number;
}

function CardArtwork({
  variant,
  isActive,
  gradientFrom,
  gradientTo,
  accent,
}: {
  variant: CollapsingCardVariant;
  isActive: boolean;
  gradientFrom: string;
  gradientTo: string;
  accent: string;
}) {
  const uid = useId().replace(/:/g, "");

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
    >
      {/* Soft feathered gradient wash */}
      <div
        className="simplix-artwork-layer absolute -right-12 -top-12 h-[260px] w-[260px] rounded-full blur-2xl"
        style={{
          background: `radial-gradient(circle at center, ${gradientTo} 0%, ${gradientFrom} 48%, transparent 76%)`,
          opacity: isActive ? 0.52 : 0.34,
          transform: isActive ? "scale(1.06) translate3d(-4px, 4px, 0)" : "scale(0.95) translate3d(0, 0, 0)",
        }}
      />
      <div
        className="simplix-artwork-layer absolute -bottom-16 right-4 h-[210px] w-[210px] rounded-full blur-2xl"
        style={{
          background: `radial-gradient(circle at center, ${gradientFrom} 0%, transparent 72%)`,
          opacity: isActive ? 0.42 : 0.24,
          transform: isActive ? "scale(1.04) translate3d(0, -4px, 0)" : "scale(0.92) translate3d(0, 0, 0)",
        }}
      />

      {/* Variant-specific architectural SVG artwork */}
      {variant === "transformation" && (
        <svg
          viewBox="0 0 320 260"
          fill="none"
          className="simplix-artwork-layer absolute bottom-0 right-0 h-[230px] w-[280px] md:h-[250px] md:w-[300px]"
          style={{
            opacity: isActive ? 0.9 : 0.45,
            transform: isActive ? "scale(1.03)" : "scale(0.96)",
          }}
        >
          {/* Back architectural curve */}
          <path
            d="M78 260C78 164 156 86 252 86H320V260H78Z"
            fill={gradientFrom}
            fillOpacity="0.18"
            className="simplix-artwork-layer"
            style={{
              transform: isActive ? "translate3d(-4px, -4px, 0)" : "translate3d(0, 0, 0)",
            }}
          />
          {/* Middle architectural plane */}
          <path
            d="M126 260C126 184 188 122 264 122H320V260H126Z"
            fill={gradientTo}
            fillOpacity="0.13"
            stroke={accent}
            strokeOpacity="0.22"
            strokeWidth="1"
            className="simplix-artwork-layer"
            style={{
              transform: isActive ? "translate3d(0px, -2px, 0)" : "translate3d(4px, 2px, 0)",
            }}
          />
          {/* Front layered plane */}
          <path
            d="M174 260C174 205 219 160 274 160H320V260H174Z"
            fill="#FFFFFF"
            fillOpacity="0.34"
            stroke={accent}
            strokeOpacity="0.28"
            strokeWidth="1"
            className="simplix-artwork-layer"
            style={{
              transform: isActive ? "translate3d(4px, 3px, 0)" : "translate3d(0, 0, 0)",
            }}
          />
        </svg>
      )}

      {variant === "ai-automation" && (
        <svg
          viewBox="0 0 320 260"
          fill="none"
          className="simplix-artwork-layer absolute right-0 top-0 h-[240px] w-[280px] md:h-[260px] md:w-[300px]"
          style={{
            opacity: isActive ? 0.92 : 0.45,
            transform: isActive ? "scale(1.03)" : "scale(0.96)",
          }}
        >
          {/* Soft gradient curve */}
          <path
            d="M110 0C110 105 195 190 300 190H320V0H110Z"
            fill={gradientFrom}
            fillOpacity="0.22"
          />
          {/* Outer circular motion path */}
          <circle
            cx="248"
            cy="88"
            r="84"
            stroke={accent}
            strokeOpacity="0.28"
            strokeWidth="1"
            strokeDasharray="6 6"
            className="simplix-artwork-layer"
            style={{
              transformOrigin: "248px 88px",
              transform: isActive ? "rotate(18deg)" : "rotate(0deg)",
            }}
          />
          {/* Inner contour ring */}
          <circle
            cx="248"
            cy="88"
            r="52"
            stroke={accent}
            strokeOpacity="0.38"
            strokeWidth="1"
            className="simplix-artwork-layer"
            style={{
              transformOrigin: "248px 88px",
              transform: isActive ? "scale(1.04) rotate(-10deg)" : "scale(0.96) rotate(0deg)",
            }}
          />
          {/* Gentle central sparkle */}
          <path
            d="M248 66L252.5 83.5L270 88L252.5 92.5L248 110L243.5 92.5L226 88L243.5 83.5L248 66Z"
            fill={accent}
            className="simplix-artwork-layer"
            style={{
              fillOpacity: isActive ? 0.34 : 0.14,
              transformOrigin: "248px 88px",
              transform: isActive ? "scale(1)" : "scale(0.84)",
            }}
          />
        </svg>
      )}

      {variant === "digital-engineering" && (
        <svg
          viewBox="0 0 320 260"
          fill="none"
          className="simplix-artwork-layer absolute bottom-0 right-0 h-[235px] w-[285px] md:h-[255px] md:w-[300px]"
          style={{
            opacity: isActive ? 0.9 : 0.45,
            transform: isActive ? "scale(1.03)" : "scale(0.96)",
          }}
        >
          {/* Technical grid lines */}
          <path
            d="M120 210H310M160 155H310M215 95V250M268 70V250"
            stroke={accent}
            strokeOpacity="0.16"
            strokeWidth="1"
            strokeDasharray="3 4"
          />
          {/* Structured rounded geometric module 1 */}
          <rect
            x="166"
            y="112"
            width="92"
            height="64"
            rx="14"
            fill="#FFFFFF"
            fillOpacity="0.32"
            stroke={accent}
            strokeOpacity="0.24"
            strokeWidth="1"
            className="simplix-artwork-layer"
            style={{
              transform: isActive ? "translate3d(-3px, -3px, 0)" : "translate3d(2px, 2px, 0)",
            }}
          />
          {/* Structured rounded geometric module 2 */}
          <rect
            x="216"
            y="152"
            width="86"
            height="76"
            rx="16"
            fill={gradientFrom}
            fillOpacity="0.2"
            stroke={accent}
            strokeOpacity="0.28"
            strokeWidth="1"
            className="simplix-artwork-layer"
            style={{
              transform: isActive ? "translate3d(3px, 2px, 0)" : "translate3d(-2px, -2px, 0)",
            }}
          />
          {/* Alignment node */}
          <circle
            cx="215"
            cy="155"
            r="4"
            fill={accent}
            fillOpacity={isActive ? "0.45" : "0.2"}
          />
        </svg>
      )}

      {/* Subtle monochromatic noise (~5% opacity) */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.05] mix-blend-multiply"
        aria-hidden="true"
      >
        <filter id={`simplix-grain-${uid}`}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#simplix-grain-${uid})`} />
      </svg>
    </div>
  );
}

export function SimplixCollapsingCards({
  items,
  defaultActiveId,
  className = "",
  expansionDurationMs = 750,
}: SimplixCollapsingCardsProps) {
  const [activeId, setActiveId] = useState<string>(
    defaultActiveId ?? items[0]?.id ?? ""
  );

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (items.length === 0) return;

    let nextIndex: number | null = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      nextIndex = (index + 1) % items.length;
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      nextIndex = (index - 1 + items.length) % items.length;
    } else if (e.key === "Home") {
      e.preventDefault();
      nextIndex = 0;
    } else if (e.key === "End") {
      e.preventDefault();
      nextIndex = items.length - 1;
    }

    if (nextIndex !== null) {
      const nextItem = items[nextIndex];
      setActiveId(nextItem.id);
      const nextEl = document.getElementById(`simplix-card-trigger-${nextItem.id}`);
      nextEl?.focus();
    }
  };

  return (
    <div
      className={`simplix-collapsing-root flex flex-col gap-2.5 md:flex-row md:items-stretch md:gap-2.5 lg:gap-3 ${className}`}
      style={
        {
          "--simplix-flex-duration": `${expansionDurationMs}ms`,
        } as React.CSSProperties
      }
    >
      {items.map((item, idx) => {
        const isActive = item.id === activeId;
        const Icon = item.icon;
        const singleLineTitle = item.compactTitle ?? item.title.replace(/\n/g, " ");

        return (
          <article
            key={item.id}
            data-active={isActive ? "true" : "false"}
            onMouseEnter={() => setActiveId(item.id)}
            style={{
              backgroundColor: item.bg,
              borderColor: isActive ? `${item.accent}45` : item.border,
            }}
            className={`simplix-card-panel group relative flex flex-col overflow-hidden rounded-[20px] border shadow-editorial ${
              isActive
                ? "simplix-card-active md:min-h-[372px] lg:min-h-[388px]"
                : "simplix-card-inactive md:min-h-[372px] lg:min-h-[388px]"
            }`}
          >
            <CardArtwork
              variant={item.variant}
              isActive={isActive}
              gradientFrom={item.gradientFrom}
              gradientTo={item.gradientTo}
              accent={item.accent}
            />

            {/* Mobile + Desktop/Tablet Interactive Header / Trigger */}
            <button
              id={`simplix-card-trigger-${item.id}`}
              type="button"
              aria-expanded={isActive}
              aria-controls={`simplix-card-panel-${item.id}`}
              onClick={() => setActiveId(item.id)}
              onFocus={() => setActiveId(item.id)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className="relative z-10 flex w-full cursor-pointer items-center justify-between gap-3 p-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#465CE8] sm:p-5 md:hidden"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-white/80 text-[#465CE8] shadow-xs">
                  <Icon
                    className="h-[18px] w-[18px]"
                    style={{ color: item.accentText }}
                    strokeWidth={1.85}
                  />
                </span>
                <div className="min-w-0">
                  <span className="font-mono-label block text-[10px] font-medium uppercase tracking-[0.14em] text-[#777D88]">
                    {item.number}
                  </span>
                  <h3 className="truncate font-display text-[17px] font-semibold tracking-[-0.02em] text-[#181B22]">
                    {singleLineTitle}
                  </h3>
                </div>
              </div>

              <span
                aria-hidden="true"
                className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#181B22]/10 bg-white/70 text-[#181B22] transition-transform duration-300 ${
                  isActive ? "rotate-45" : "rotate-0"
                }`}
              >
                <Plus className="h-3.5 w-3.5" strokeWidth={1.9} />
              </span>
            </button>

            {/* Mobile Collapsible Content */}
            <div
              id={`simplix-card-panel-${item.id}`}
              className={`simplix-mobile-accordion relative z-10 grid md:hidden ${
                isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="px-4 pb-5 pt-0.5 sm:px-5">
                  <p className="text-[14.5px] leading-[1.58] text-[#181B22]/80">
                    {item.description}
                  </p>

                  <ul className="mt-3.5 flex flex-wrap gap-1.5">
                    {item.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="rounded-full border border-[#181B22]/10 bg-white/70 px-2.5 py-1 text-[11.5px] font-medium text-[#181B22]/85"
                      >
                        {cap}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4">
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3.5 py-2 text-[13px] font-semibold text-[#181B22] shadow-xs transition-colors duration-200 hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#465CE8]"
                    >
                      <span>{item.ctaLabel ?? "Explore capability"}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Desktop & Tablet Layout (>= 768px) */}
            <div className="relative z-10 hidden h-full w-full flex-col justify-between md:flex">
              {/* Full-card keyboard/click activation overlay when inactive */}
              {!isActive && (
                <button
                  type="button"
                  aria-label={`Expand ${singleLineTitle}`}
                  aria-expanded={false}
                  onClick={() => setActiveId(item.id)}
                  onFocus={() => setActiveId(item.id)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  className="absolute inset-0 z-20 cursor-pointer rounded-[inherit] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#465CE8]"
                />
              )}

              {/* Active Content View */}
              <div
                aria-hidden={!isActive}
                className={`simplix-active-content flex h-full flex-col justify-between p-6 lg:p-7 ${
                  isActive
                    ? "relative pointer-events-auto opacity-100 translate-y-0"
                    : "absolute inset-0 pointer-events-none opacity-0 translate-y-2.5"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-[12px] bg-white/80 shadow-xs">
                      <Icon
                        className="h-[19px] w-[19px]"
                        style={{ color: item.accentText }}
                        strokeWidth={1.8}
                      />
                    </span>
                    <span className="font-mono-label text-[11px] font-medium uppercase tracking-[0.14em] text-[#777D88]">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="mt-6 whitespace-pre-line font-display text-[22px] font-semibold leading-[1.18] tracking-[-0.02em] text-[#181B22] lg:text-[26px]">
                    {item.title}
                  </h3>

                  <p className="mt-3 max-w-[44ch] text-[14.5px] leading-[1.58] text-[#181B22]/78 lg:text-[15.5px]">
                    {item.description}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {item.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="rounded-full border border-[#181B22]/10 bg-white/70 px-3 py-1 text-[12px] font-medium text-[#181B22]/85"
                      >
                        {cap}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex items-center justify-between pt-2">
                  <Link
                    href={item.href}
                    tabIndex={isActive ? 0 : -1}
                    className="group/cta inline-flex items-center gap-2 rounded-full bg-white/85 px-4 py-2 text-[13.5px] font-semibold text-[#181B22] shadow-xs transition-all duration-200 hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#465CE8]"
                  >
                    <span>{item.ctaLabel ?? "Explore capability"}</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                      strokeWidth={1.9}
                    />
                  </Link>
                </div>
              </div>

              {/* Inactive Compact / Vertical Panel View */}
              <div
                aria-hidden={isActive}
                className={`simplix-inactive-content absolute inset-0 flex flex-col justify-between p-5 lg:p-6 ${
                  isActive
                    ? "pointer-events-none opacity-0"
                    : "pointer-events-auto opacity-100"
                }`}
              >
                <div className="flex flex-col items-start gap-3 lg:items-center">
                  <div className="flex w-full items-center justify-between lg:justify-center">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] bg-white/80 shadow-xs transition-transform duration-300 group-hover:scale-105">
                      <Icon
                        className="h-[18px] w-[18px]"
                        style={{ color: item.accentText }}
                        strokeWidth={1.8}
                      />
                    </span>
                    <span className="font-mono-label text-[10.5px] font-medium tracking-[0.14em] text-[#777D88] lg:hidden">
                      {item.number}
                    </span>
                  </div>
                </div>

                {/* Tablet: readable compact horizontal label; Desktop: refined vertical wordmark */}
                <div className="my-auto flex items-center justify-start lg:justify-center">
                  <span className="font-mono-label hidden text-[10.5px] font-medium tracking-[0.14em] text-[#777D88] lg:mr-2 lg:inline-block lg:[writing-mode:vertical-rl] lg:rotate-180">
                    {item.number}
                  </span>
                  <span className="font-display text-[17px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#181B22] lg:whitespace-nowrap lg:text-[18px] lg:[writing-mode:vertical-rl] lg:rotate-180">
                    {singleLineTitle}
                  </span>
                </div>

                <div className="flex items-center justify-between lg:justify-center">
                  <span className="text-[12px] font-medium text-[#181B22]/70 lg:hidden">
                    View details
                  </span>
                  <span
                    aria-hidden="true"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#181B22]/12 bg-white/75 text-[#181B22] transition-transform duration-200 group-hover:scale-105"
                  >
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.9} />
                  </span>
                </div>
              </div>
            </div>
          </article>
        );
      })}

      <style jsx>{`
        .simplix-card-panel {
          transition:
            flex var(--simplix-flex-duration, 750ms) cubic-bezier(0.2, 1, 0.3, 1),
            border-color 250ms ease,
            box-shadow 250ms ease;
        }

        .simplix-artwork-layer {
          transition:
            transform 850ms cubic-bezier(0.2, 1, 0.3, 1),
            opacity 500ms ease,
            fill-opacity 500ms ease;
        }

        .simplix-active-content {
          transition:
            opacity 360ms cubic-bezier(0.2, 1, 0.3, 1),
            transform 440ms cubic-bezier(0.2, 1, 0.3, 1);
        }

        .simplix-inactive-content {
          transition: opacity 280ms ease;
        }

        .simplix-mobile-accordion {
          transition:
            grid-template-rows 420ms cubic-bezier(0.2, 1, 0.3, 1),
            opacity 320ms ease;
        }

        /* Tablet (768px - 1023px): balanced horizontal accordion */
        @media (min-width: 768px) and (max-width: 1023px) {
          .simplix-card-active {
            flex: 2.1 1 0%;
          }
          .simplix-card-inactive {
            flex: 1 1 0%;
            min-width: 158px;
          }
        }

        /* Desktop (1024px+): 60% active, 20% / 20% inactive */
        @media (min-width: 1024px) {
          .simplix-card-active {
            flex: 3 1 0%;
          }
          .simplix-card-inactive {
            flex: 1 1 0%;
            min-width: 124px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .simplix-card-panel,
          .simplix-artwork-layer,
          .simplix-active-content,
          .simplix-inactive-content,
          .simplix-mobile-accordion {
            transition: none !important;
          }
        }
      `}</style>
    </div>
  );
}
