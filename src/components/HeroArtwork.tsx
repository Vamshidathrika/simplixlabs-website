"use client";

import React, { useEffect, useRef, useState, useCallback, useId } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Plus, Settings, Zap, Sparkles, BarChart3 } from "lucide-react";
import { SimplixLogoMark } from "./SimplixLogo";
import { BorderBeam } from "@/components/ui/border-beam";

function ZohoLogo() {
  return (
    <svg viewBox="0 0 84 26" className="h-[18px] w-auto" aria-label="Zoho">
      <g transform="translate(2,3) rotate(-6 10 10)">
        <rect x="0" y="0" width="18" height="18" rx="3.5" fill="none" stroke="#E42527" strokeWidth="2.1" />
        <text x="9" y="13" textAnchor="middle" fill="#E42527" fontSize="10.5" fontWeight="800" fontFamily="sans-serif">Z</text>
      </g>
      <g transform="translate(22,4) rotate(5 10 10)">
        <rect x="0" y="0" width="18" height="18" rx="3.5" fill="none" stroke="#22A852" strokeWidth="2.1" />
        <text x="9" y="13" textAnchor="middle" fill="#22A852" fontSize="10.5" fontWeight="800" fontFamily="sans-serif">O</text>
      </g>
      <g transform="translate(42,3) rotate(-4 10 10)">
        <rect x="0" y="0" width="18" height="18" rx="3.5" fill="none" stroke="#226DB4" strokeWidth="2.1" />
        <text x="9" y="13" textAnchor="middle" fill="#226DB4" fontSize="10.5" fontWeight="800" fontFamily="sans-serif">H</text>
      </g>
      <g transform="translate(62,4) rotate(6 10 10)">
        <rect x="0" y="0" width="18" height="18" rx="3.5" fill="none" stroke="#E5A100" strokeWidth="2.1" />
        <text x="9" y="13" textAnchor="middle" fill="#E5A100" fontSize="10.5" fontWeight="800" fontFamily="sans-serif">O</text>
      </g>
    </svg>
  );
}

function SapLogo() {
  const gradId = useId();
  return (
    <svg viewBox="0 0 64 30" className="h-[20px] w-auto" aria-label="SAP">
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#00B9F2" />
          <stop offset="100%" stopColor="#007CC2" />
        </linearGradient>
      </defs>
      <polygon points="4,4 60,4 36,26 4,26" fill={`url(#${gradId})`} />
      <text
        x="24"
        y="20"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="13.5"
        fontWeight="900"
        fontStyle="italic"
        fontFamily="sans-serif"
        letterSpacing="-0.5"
      >
        SAP
      </text>
    </svg>
  );
}

function SalesforceLogo() {
  return (
    <svg viewBox="0 0 72 44" className="h-[26px] w-auto" aria-label="Salesforce">
      <path
        d="M29.6 10.2C31.9 7.8 35.1 6.3 38.7 6.3C44.4 6.3 49.2 10.1 50.7 15.3C52.1 14.7 53.7 14.3 55.4 14.3C61.6 14.3 66.6 19.3 66.6 25.5C66.6 31.7 61.6 36.7 55.4 36.7C54.6 36.7 53.9 36.6 53.2 36.5C51.5 39.2 48.5 41 45.1 41C43.2 41 41.4 40.4 40 39.4C38.3 41.3 35.8 42.5 33 42.5C28.8 42.5 25.2 39.8 23.9 36C22.9 36.2 21.8 36.4 20.7 36.4C13.9 36.4 8.4 30.9 8.4 24.1C8.4 19.4 11.1 15.3 15 13.3C14.7 12.4 14.6 11.4 14.6 10.4C14.6 5.5 18.6 1.5 23.5 1.5C26.4 1.5 29 2.9 30.6 5.1"
        fill="#00A1E0"
      />
      <text
        x="37.5"
        y="27"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="8.8"
        fontWeight="700"
        fontFamily="sans-serif"
        letterSpacing="-0.2"
      >
        salesforce
      </text>
    </svg>
  );
}

function StripeLogo() {
  return (
    <svg viewBox="0 0 70 28" className="h-[18px] w-auto" aria-label="Stripe">
      <text
        x="35"
        y="20.5"
        textAnchor="middle"
        fill="#635BFF"
        fontSize="19"
        fontWeight="800"
        fontFamily="sans-serif"
        letterSpacing="-0.8"
      >
        stripe
      </text>
    </svg>
  );
}

function MicrosoftLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-[20px] w-[20px]" aria-label="Microsoft">
      <rect x="1" y="1" width="10" height="10" fill="#F25022" />
      <rect x="13" y="1" width="10" height="10" fill="#7FBA00" />
      <rect x="1" y="13" width="10" height="10" fill="#00A4EF" />
      <rect x="13" y="13" width="10" height="10" fill="#FFB900" />
    </svg>
  );
}

function WhatsappLogo() {
  return (
    <svg viewBox="0 0 32 32" className="h-[22px] w-[22px]" aria-label="WhatsApp">
      <path
        d="M16 3C8.82 3 3 8.82 3 16c0 2.3.6 4.54 1.74 6.52L3 29l6.66-1.74A12.94 12.94 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3z"
        fill="#25D366"
      />
      <path
        d="M22.25 18.85c-.34-.17-2.01-.99-2.32-1.1-.31-.12-.54-.17-.77.17-.23.34-.88 1.1-1.08 1.33-.2.23-.4.25-.74.08-.34-.17-1.44-.53-2.74-1.69-1.01-.9-1.7-2.01-1.9-2.35-.2-.34-.02-.52.15-.69.15-.15.34-.4.51-.6.17-.2.23-.34.34-.57.11-.23.06-.43-.03-.6-.09-.17-.77-1.85-1.05-2.53-.28-.66-.56-.57-.77-.58h-.65c-.23 0-.6.08-.91.43-.31.34-1.2 1.17-1.2 2.85s1.22 3.31 1.4 3.54c.17.23 2.41 3.68 5.84 5.16.82.35 1.45.56 1.95.72.82.26 1.56.22 2.15.14.66-.1 2.01-.82 2.3-1.62.28-.8.28-1.48.2-1.62-.09-.14-.32-.23-.66-.4z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function SlackLogo() {
  return (
    <svg viewBox="0 0 32 32" className="h-[20px] w-[20px]" aria-label="Slack">
      <path d="M8.5 19.5a2.5 2.5 0 1 1-2.5-2.5h2.5v2.5zm1.25 0a2.5 2.5 0 1 1 5 0v6.25a2.5 2.5 0 1 1-5 0V19.5z" fill="#E01E5A" />
      <path d="M12.25 8.5a2.5 2.5 0 1 1 2.5-2.5v2.5h-2.5zm0 1.25a2.5 2.5 0 1 1 0 5H6a2.5 2.5 0 1 1 0-5h6.25z" fill="#36C5F0" />
      <path d="M23.5 12.25a2.5 2.5 0 1 1 2.5 2.5h-2.5v-2.5zm-1.25 0a2.5 2.5 0 1 1-5 0V6a2.5 2.5 0 1 1 5 0v6.25z" fill="#2EB67D" />
      <path d="M19.75 23.5a2.5 2.5 0 1 1-2.5 2.5v-2.5h2.5zm0-1.25a2.5 2.5 0 1 1 0-5H26a2.5 2.5 0 1 1 0 5h-6.25z" fill="#ECB22E" />
    </svg>
  );
}

function SimplixHubMark({ className = "h-12 w-12" }: { className?: string }) {
  return <SimplixLogoMark className={className} variant="gradient" />;
}

const integrationTiles = [
  { id: "sap", label: "SAP", render: () => <SapLogo /> },
  { id: "salesforce", label: "Salesforce", render: () => <SalesforceLogo /> },
  { id: "zoho", label: "Zoho", render: () => <ZohoLogo /> },
  { id: "stripe", label: "Stripe", render: () => <StripeLogo /> },
  { id: "microsoft", label: "Microsoft", render: () => <MicrosoftLogo /> },
  { id: "whatsapp", label: "WhatsApp", render: () => <WhatsappLogo /> },
  { id: "slack", label: "Slack", render: () => <SlackLogo /> },
  {
    id: "more",
    label: "+ More",
    render: () => (
      <div className="flex items-center gap-1 text-[11px] font-semibold text-[#0B0E26]">
        <Plus className="h-3.5 w-3.5" strokeWidth={2.2} />
        <span>More</span>
      </div>
    ),
  },
];

const outcomeTiles = [
  { id: "ops", line1: "Connected", line2: "Operations", icon: Settings },
  { id: "wf", line1: "Automated", line2: "Workflows", icon: Zap },
  { id: "ai", line1: "AI-Powered", line2: "Efficiency", icon: Sparkles },
  { id: "roi", line1: "Measurable", line2: "Business Impact", icon: BarChart3 },
];

interface ComputedPaths {
  width: number;
  height: number;
  left: string[];
  right: string[];
}

export function HeroArtwork() {
  const prefersReducedMotion = useReducedMotion();

  // Desktop refs & measured exact paths
  const desktopContainerRef = useRef<HTMLDivElement>(null);
  const desktopHubRef = useRef<HTMLDivElement>(null);
  const desktopLeftRefs = useRef<(HTMLDivElement | null)[]>([]);
  const desktopRightRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [desktopPaths, setDesktopPaths] = useState<ComputedPaths | null>(null);

  // Mobile refs & measured exact paths
  const mobileContainerRef = useRef<HTMLDivElement>(null);
  const mobileHubRef = useRef<HTMLDivElement>(null);
  const mobileTopRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mobileBottomRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [mobilePaths, setMobilePaths] = useState<ComputedPaths | null>(null);

  const measureDesktop = useCallback(() => {
    const container = desktopContainerRef.current;
    const hub = desktopHubRef.current;
    if (!container || !hub) return;

    const cRect = container.getBoundingClientRect();
    if (cRect.width === 0 || cRect.height === 0) return;

    const hRect = hub.getBoundingClientRect();
    const hubLeftX = hRect.left - cRect.left;
    const hubRightX = hRect.right - cRect.left;
    const hubCenterY = hRect.top - cRect.top + hRect.height / 2;

    const left: string[] = [];
    desktopLeftRefs.current.forEach((el, idx) => {
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x1 = r.right - cRect.left;
      const y1 = r.top - cRect.top + r.height / 2;
      // Symmetrical fan into the hub's left edge
      const offsetRatio = (idx - 3.5) / 3.5; // -1 to +1
      const y2 = hubCenterY + offsetRatio * 18;
      const dx = (hubLeftX - x1) * 0.52;
      left.push(`M ${x1} ${y1} C ${x1 + dx} ${y1}, ${hubLeftX - dx} ${y2}, ${hubLeftX} ${y2}`);
    });

    const right: string[] = [];
    desktopRightRefs.current.forEach((el, idx) => {
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x2 = r.left - cRect.left;
      const y2 = r.top - cRect.top + r.height / 2;
      // Symmetrical fan out from the hub's right edge
      const offsetRatio = (idx - 1.5) / 1.5; // -1 to +1
      const y1 = hubCenterY + offsetRatio * 14;
      const dx = (x2 - hubRightX) * 0.52;
      right.push(`M ${hubRightX} ${y1} C ${hubRightX + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`);
    });

    setDesktopPaths({
      width: cRect.width,
      height: cRect.height,
      left,
      right,
    });
  }, []);

  const measureMobile = useCallback(() => {
    const container = mobileContainerRef.current;
    const hub = mobileHubRef.current;
    if (!container || !hub) return;

    const cRect = container.getBoundingClientRect();
    if (cRect.width === 0 || cRect.height === 0) return;

    const hRect = hub.getBoundingClientRect();
    const hubCenterX = hRect.left - cRect.left + hRect.width / 2;
    const hubTopY = hRect.top - cRect.top;
    const hubBottomY = hRect.bottom - cRect.top;

    // 8 top integration tiles (4 cols x 2 rows) -> symmetric strings down to hub top
    const left: string[] = [];
    mobileTopRefs.current.forEach((el, idx) => {
      if (!el) return;
      const r = el.getBoundingClientRect();
      const col = idx % 4;
      const x1 = r.left - cRect.left + r.width / 2;
      const y1 = r.bottom - cRect.top;
      const offsetRatio = (col - 1.5) / 1.5; // -1 to +1 symmetric
      const x2 = hubCenterX + offsetRatio * 18;
      const dy = (hubTopY - y1) * 0.55;
      left.push(`M ${x1} ${y1} C ${x1} ${y1 + dy}, ${x2} ${hubTopY - dy}, ${x2} ${hubTopY}`);
    });

    // Hub bottom -> 4 outcome tiles (2 cols x 2 rows) symmetric strings
    const right: string[] = [];
    mobileBottomRefs.current.forEach((el, idx) => {
      if (!el) return;
      const r = el.getBoundingClientRect();
      const col = idx % 2;
      const isBottomRow = idx >= 2;
      // Attach top row to top-center, bottom row to outer side/top so lines never cross cards awkwardly
      const x2 = isBottomRow
        ? col === 0
          ? r.left - cRect.left + 14
          : r.right - cRect.left - 14
        : r.left - cRect.left + r.width / 2;
      const y2 = r.top - cRect.top;
      const offsetRatio = (idx - 1.5) / 1.5;
      const x1 = hubCenterX + offsetRatio * 18;
      const dy = (y2 - hubBottomY) * 0.52;
      right.push(`M ${x1} ${hubBottomY} C ${x1} ${hubBottomY + dy}, ${x2} ${y2 - dy}, ${x2} ${y2}`);
    });

    setMobilePaths({
      width: cRect.width,
      height: cRect.height,
      left,
      right,
    });
  }, []);

  useEffect(() => {
    measureDesktop();
    measureMobile();

    const ro = new ResizeObserver(() => {
      measureDesktop();
      measureMobile();
    });

    if (desktopContainerRef.current) ro.observe(desktopContainerRef.current);
    if (mobileContainerRef.current) ro.observe(mobileContainerRef.current);

    return () => ro.disconnect();
  }, [measureDesktop, measureMobile]);

  return (
    <div className="relative w-full select-none">
      {/* Desktop & Tablet Composition (md and up) */}
      <div
        ref={desktopContainerRef}
        className="relative hidden md:block h-[470px] lg:h-[500px] w-full"
      >
        {/* LAYER 04: Pixel-Exact Animated Flowing Connector Strings */}
        {desktopPaths && (
          <svg
            viewBox={`0 0 ${desktopPaths.width} ${desktopPaths.height}`}
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full z-10"
          >
            {desktopPaths.left.map((d, i) => (
              <React.Fragment key={`dl-${i}`}>
                <path
                  d={d}
                  stroke="rgba(255,255,255,0.82)"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                {!prefersReducedMotion && (
                  <motion.path
                    d={d}
                    stroke="#465CE8"
                    strokeOpacity="0.72"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeDasharray="16 140"
                    initial={{ strokeDashoffset: 156 }}
                    animate={{ strokeDashoffset: 0 }}
                    transition={{
                      duration: 2.3,
                      repeat: Infinity,
                      ease: "linear",
                      delay: i * 0.2,
                    }}
                  />
                )}
              </React.Fragment>
            ))}

            {desktopPaths.right.map((d, i) => (
              <React.Fragment key={`dr-${i}`}>
                <path
                  d={d}
                  stroke="rgba(255,255,255,0.85)"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                {!prefersReducedMotion && (
                  <motion.path
                    d={d}
                    stroke="#FFFFFF"
                    strokeOpacity="0.98"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeDasharray="18 140"
                    initial={{ strokeDashoffset: 158 }}
                    animate={{ strokeDashoffset: 0 }}
                    transition={{
                      duration: 2.1,
                      repeat: Infinity,
                      ease: "linear",
                      delay: 0.5 + i * 0.25,
                    }}
                  />
                )}
              </React.Fragment>
            ))}
          </svg>
        )}

        {/* LAYER 03: Left Vertical HD Brand Logo Tiles */}
        <div className="relative z-20 flex h-full w-full items-center justify-between pl-2 lg:pl-4 pr-0 lg:pr-1">
          <div className="flex flex-col gap-2">
            {integrationTiles.map((tile, idx) => (
              <div
                key={tile.id}
                ref={(el) => {
                  desktopLeftRefs.current[idx] = el;
                }}
                title={tile.label}
                className="flex h-[42px] w-[86px] items-center justify-center rounded-[12px] border border-white/85 bg-white/95 px-2.5 shadow-[0_8px_24px_rgba(11,14,38,0.06)] backdrop-blur-xs transition-transform duration-200 hover:-translate-y-0.5"
              >
                {tile.render()}
              </div>
            ))}
          </div>

          {/* LAYER 05: Central SimplixLabs Hub */}
          <div ref={desktopHubRef} className="shrink-0">
            <motion.div
              animate={prefersReducedMotion ? undefined : { scale: [1, 1.03, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <BorderBeam
                color="#465CE8"
                length={24}
                thickness={2}
                speed={4}
                className="flex h-[98px] w-[98px] lg:h-[106px] lg:w-[106px] items-center justify-center rounded-[24px] border border-white/95 bg-white shadow-[0_16px_42px_rgba(70,92,232,0.18)]"
              >
                <SimplixHubMark className="h-12 w-12" />
              </BorderBeam>
            </motion.div>
          </div>

          {/* LAYER 06: Right Floating Outcome Tiles */}
          <div className="flex flex-col gap-5">
            {outcomeTiles.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.id}
                  ref={(el) => {
                    desktopRightRefs.current[idx] = el;
                  }}
                  className="flex min-w-[154px] items-center gap-2.5 rounded-[14px] border border-white/85 bg-white/95 px-3.5 py-2.5 shadow-[0_8px_24px_rgba(11,14,38,0.06)] backdrop-blur-xs transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px] bg-[#E8EAFB] text-[#465CE8]">
                    <Icon className="h-3.5 w-3.5" strokeWidth={1.9} />
                  </div>
                  <div className="text-[11.5px] font-semibold leading-[1.2] text-[#0B0E26]">
                    <div>{item.line1}</div>
                    <div>{item.line2}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile Compact Symmetrical Composition (< md) */}
      <div
        ref={mobileContainerRef}
        className="relative md:hidden overflow-hidden rounded-[22px] border border-white/70 bg-white/35 p-4 backdrop-blur-xs shadow-[0_10px_30px_rgba(11,14,38,0.06)]"
      >
        {/* Pixel-Exact Animated Mobile Strings */}
        {mobilePaths && (
          <svg
            viewBox={`0 0 ${mobilePaths.width} ${mobilePaths.height}`}
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full z-10"
          >
            {mobilePaths.left.map((d, i) => (
              <React.Fragment key={`ml-${i}`}>
                <path
                  d={d}
                  stroke="rgba(255,255,255,0.85)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                {!prefersReducedMotion && (
                  <motion.path
                    d={d}
                    stroke="#465CE8"
                    strokeOpacity="0.78"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeDasharray="12 100"
                    initial={{ strokeDashoffset: 112 }}
                    animate={{ strokeDashoffset: 0 }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "linear",
                      delay: i * 0.16,
                    }}
                  />
                )}
              </React.Fragment>
            ))}

            {mobilePaths.right.map((d, i) => (
              <React.Fragment key={`mr-${i}`}>
                <path
                  d={d}
                  stroke="rgba(255,255,255,0.88)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                {!prefersReducedMotion && (
                  <motion.path
                    d={d}
                    stroke="#465CE8"
                    strokeOpacity="0.82"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeDasharray="12 100"
                    initial={{ strokeDashoffset: 112 }}
                    animate={{ strokeDashoffset: 0 }}
                    transition={{
                      duration: 1.9,
                      repeat: Infinity,
                      ease: "linear",
                      delay: 0.4 + i * 0.2,
                    }}
                  />
                )}
              </React.Fragment>
            ))}
          </svg>
        )}

        <div className="relative z-20 flex flex-col items-center gap-10">
          {/* Top 4x2 HD Brand Grid */}
          <div className="grid w-full grid-cols-4 gap-2">
            {integrationTiles.map((tile, idx) => (
              <div
                key={tile.id}
                ref={(el) => {
                  mobileTopRefs.current[idx] = el;
                }}
                title={tile.label}
                className="flex h-[40px] items-center justify-center rounded-[10px] border border-white/90 bg-white/95 px-1.5 shadow-xs"
              >
                {tile.render()}
              </div>
            ))}
          </div>

          {/* Center SimplixLabs Hub */}
          <div ref={mobileHubRef}>
            <motion.div
              animate={prefersReducedMotion ? undefined : { scale: [1, 1.04, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <BorderBeam
                color="#465CE8"
                length={24}
                thickness={2}
                speed={4}
                className="flex h-16 w-16 items-center justify-center rounded-[18px] border border-white/95 bg-white shadow-[0_12px_30px_rgba(70,92,232,0.18)]"
              >
                <SimplixHubMark className="h-9 w-9" />
              </BorderBeam>
            </motion.div>
          </div>

          {/* Bottom 2x2 Outcome Grid */}
          <div className="grid w-full grid-cols-2 gap-2.5">
            {outcomeTiles.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.id}
                  ref={(el) => {
                    mobileBottomRefs.current[idx] = el;
                  }}
                  className="flex items-center gap-2 rounded-[11px] border border-white/90 bg-white/95 px-2.5 py-2 shadow-xs"
                >
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-[6px] bg-[#E8EAFB] text-[#465CE8]">
                    <Icon className="h-3.5 w-3.5" strokeWidth={1.85} />
                  </div>
                  <span className="text-[11px] font-semibold leading-tight text-[#0B0E26]">
                    {item.line1} {item.line2}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
