"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { SimplixLogoMark } from "./SimplixLogo";

interface DropdownLink {
  label: string;
  description: string;
  href: string;
}

interface NavItem {
  label: string;
  href: string;
  dropdown?: DropdownLink[];
}

const navItems: NavItem[] = [
  {
    label: "What we do",
    href: "/what-we-do",
    dropdown: [
      {
        label: "Business Transformation",
        description: "Process redesign & operating model optimization",
        href: "/what-we-do#transformation",
      },
      {
        label: "AI Automation",
        description: "Agentic workflows & intelligent document AI",
        href: "/what-we-do#ai-automation",
      },
      {
        label: "Digital Engineering",
        description: "Custom platforms, APIs & system integrations",
        href: "/what-we-do#digital-engineering",
      },
    ],
  },
  {
    label: "Solutions",
    href: "/solutions",
    dropdown: [
      {
        label: "Intelligent Lead Management",
        description: "Multi-channel capture, qualification & routing",
        href: "/solutions#lead-management",
      },
      {
        label: "Document Intelligence",
        description: "AI extraction & automated verification",
        href: "/solutions#document-intelligence",
      },
      {
        label: "Workflow Automation",
        description: "Cross-system orchestration without manual handoffs",
        href: "/solutions#workflow-automation",
      },
      {
        label: "Operational Intelligence",
        description: "Unified real-time telemetry & executive visibility",
        href: "/solutions#operational-intelligence",
      },
      {
        label: "System Integration",
        description: "Connect ERP, CRM, finance & messaging stacks",
        href: "/solutions#system-integration",
      },
    ],
  },
  {
    label: "Industries",
    href: "/industries",
    dropdown: [
      {
        label: "Real Estate",
        description: "Lead-to-lease automation & portfolio ops",
        href: "/industries#real-estate",
      },
      {
        label: "Coworking",
        description: "Member onboarding, billing & space utilization",
        href: "/industries#coworking",
      },
      {
        label: "Retail",
        description: "Omnichannel inventory & order synchronization",
        href: "/industries#retail",
      },
      {
        label: "Finance & Admin",
        description: "Reconciliation, approvals & audit trails",
        href: "/industries#finance",
      },
      {
        label: "Professional Services",
        description: "Resource planning, billing & client delivery",
        href: "/industries#professional-services",
      },
    ],
  },
  { label: "Work", href: "/work" },
  {
    label: "Resources",
    href: "/resources",
    dropdown: [
      {
        label: "Insights & Articles",
        description: "Engineering perspectives on enterprise AI",
        href: "/resources#articles",
      },
      {
        label: "Implementation Guides",
        description: "Blueprints for connecting legacy stacks",
        href: "/resources#guides",
      },
      {
        label: "Architecture Templates",
        description: "Reference patterns for workflow orchestration",
        href: "/resources#templates",
      },
    ],
  },
  { label: "About", href: "/about" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const [dropdownState, setDropdownState] = useState<{
    label: string;
    path: string;
  } | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const mobileOpen = mobileOpenPath === pathname;
  const openDropdown =
    dropdownState?.path === pathname ? dropdownState.label : null;

  const setMobileOpen = useCallback(
    (open: boolean) => setMobileOpenPath(open ? pathname : null),
    [pathname]
  );

  const setOpenDropdown = useCallback(
    (label: string | null) =>
      setDropdownState(label ? { label, path: pathname } : null),
    [pathname]
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
      closeButtonRef.current?.focus();
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setOpenDropdown(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full bg-[#F6F5EF]/95 backdrop-blur-sm transition-colors duration-200 ${
          scrolled ? "border-b border-[#E5E5DE]" : "border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-[74px] max-w-[1320px] items-center justify-between px-5 md:px-8 lg:px-14">
          {/* Wordmark + Logo Mark */}
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 font-display text-[22px] font-extrabold tracking-[-0.03em] text-[#0B0E26] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#465CE8] rounded-md"
          >
            <SimplixLogoMark className="h-7 w-7 shrink-0" variant="ink" />
            <span>
              SimplixLabs<span className="text-[#465CE8]">.</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6"
          >
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() =>
                    item.dropdown ? setOpenDropdown(item.label) : setOpenDropdown(null)
                  }
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <Link
                    href={item.href}
                    className={`group inline-flex items-center gap-1 rounded-md px-1.5 py-2 text-[13.5px] font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#465CE8] ${
                      isActive
                        ? "text-[#465CE8]"
                        : "text-[#0B0E26]/85 hover:text-[#465CE8]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.dropdown && (
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-150 ${
                          openDropdown === item.label ? "rotate-180 text-[#465CE8]" : "text-[#777D88]"
                        }`}
                        strokeWidth={1.75}
                      />
                    )}
                  </Link>

                  {item.dropdown && openDropdown === item.label && (
                    <div className="absolute left-0 top-full pt-1.5 z-50 w-[290px]">
                      <div className="rounded-[16px] border border-[#E5E5DE] bg-white p-2 shadow-[0_14px_40px_rgba(11,14,38,0.08)]">
                        {item.dropdown.map((sub) => (
                          <Link
                            key={sub.label}
                            href={sub.href}
                            onClick={() => setOpenDropdown(null)}
                            className="block rounded-[10px] px-3 py-2.5 transition-colors hover:bg-[#E8EAFB]/60"
                          >
                            <div className="text-[13px] font-semibold text-[#0B0E26]">
                              {sub.label}
                            </div>
                            <div className="mt-0.5 text-[11.5px] leading-snug text-[#777D88]">
                              {sub.description}
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center">
            <Link
              href="/contact"
              className="group inline-flex h-[42px] items-center gap-2 rounded-[10px] bg-[#0B0E26] px-4.5 text-[13.5px] font-medium text-white transition-all duration-200 hover:bg-[#1B2145] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#465CE8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F5EF]"
            >
              <span>Talk to us</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={2}
              />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-[10px] text-[#0B0E26] hover:bg-[#E5E5DE]/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#465CE8]"
          >
            <Menu className="h-5 w-5" strokeWidth={1.75} />
          </button>
        </div>
      </header>

      {/* Mobile Full-screen Sheet */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 flex flex-col bg-[#F6F5EF] px-5 pb-8 pt-4 lg:hidden overflow-y-auto"
        >
          <div className="flex h-[58px] items-center justify-between border-b border-[#E5E5DE] shrink-0">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center gap-2 font-display text-[22px] font-extrabold tracking-[-0.03em] text-[#0B0E26]"
            >
              <SimplixLogoMark className="h-6.5 w-6.5 shrink-0" variant="ink" />
              <span>
                SimplixLabs<span className="text-[#465CE8]">.</span>
              </span>
            </Link>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] text-[#0B0E26] hover:bg-[#E5E5DE]/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#465CE8]"
            >
              <X className="h-5 w-5" strokeWidth={1.75} />
            </button>
          </div>

          <nav className="mt-6 flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex min-h-[48px] items-center justify-between rounded-[12px] px-3 text-[16px] font-medium ${
                  pathname === item.href
                    ? "bg-[#E8EAFB] text-[#465CE8]"
                    : "text-[#0B0E26] hover:bg-[#E8EAFB]/60"
                }`}
              >
                <span>{item.label}</span>
                {item.dropdown && (
                  <ChevronDown className="h-4 w-4 text-[#777D88]" strokeWidth={1.75} />
                )}
              </Link>
            ))}
          </nav>

          <div className="mt-auto pt-6 border-t border-[#E5E5DE]">
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-[10px] bg-[#0B0E26] text-[15px] font-medium text-white"
            >
              <span>Talk to us</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
