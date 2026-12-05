import React from "react";
import Link from "next/link";
import { Mail } from "lucide-react";
import { SimplixLogoMark } from "./SimplixLogo";

const footerColumns = [
  {
    title: "What We Do",
    links: [
      { label: "Business Transformation", href: "/what-we-do#transformation" },
      { label: "AI Automation", href: "/what-we-do#ai-automation" },
      { label: "Digital Engineering", href: "/what-we-do#digital-engineering" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Intelligent Lead Management", href: "/solutions#lead-management" },
      { label: "Document Intelligence", href: "/solutions#document-intelligence" },
      { label: "Workflow Automation", href: "/solutions#workflow-automation" },
      { label: "Operational Intelligence", href: "/solutions#operational-intelligence" },
      { label: "System Integration", href: "/solutions#system-integration" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Industries", href: "/industries" },
      { label: "Work & Case Studies", href: "/work" },
      { label: "Resources", href: "/resources" },
      { label: "About SimplixLabs", href: "/about" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Talk to Us", href: "/contact" },
      { label: "hello@simplixlabs.com", href: "mailto:hello@simplixlabs.com" },
      { label: "LinkedIn", href: "https://linkedin.com" },
    ],
  },
];

export function Footer() {
  return (
    <footer
      id="footer"
      className="border-t border-[#E5E5DE] bg-[#F6F5EF] pt-12 pb-10 md:pt-14 md:pb-12"
    >
      <div className="mx-auto max-w-[1320px] px-5 md:px-8 lg:px-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-display text-[22px] font-extrabold tracking-[-0.03em] text-[#0B0E26]"
            >
              <SimplixLogoMark className="h-6.5 w-6.5 shrink-0" variant="ink" />
              <span>
                SimplixLabs<span className="text-[#465CE8]">.</span>
              </span>
            </Link>
            <p className="mt-3 max-w-[280px] text-[13.5px] leading-[1.6] text-[#777D88]">
              Connecting existing business systems with AI automation and
              digital engineering for measurable operational impact.
            </p>

            {/* Minimal Social Icons */}
            <div className="mt-5 flex items-center gap-3 text-[#777D88]">
              <a
                href="mailto:hello@simplixlabs.com"
                aria-label="Email SimplixLabs"
                className="flex h-9 w-9 items-center justify-center rounded-[9px] border border-[#E5E5DE] bg-white/60 transition-colors hover:border-[#465CE8]/40 hover:text-[#0B0E26]"
              >
                <Mail className="h-4 w-4" strokeWidth={1.75} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="SimplixLabs on LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-[9px] border border-[#E5E5DE] bg-white/60 transition-colors hover:border-[#465CE8]/40 hover:text-[#0B0E26]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                aria-label="SimplixLabs on GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-[9px] border border-[#E5E5DE] bg-white/60 transition-colors hover:border-[#465CE8]/40 hover:text-[#0B0E26]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
              </a>
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="lg:col-span-8 grid grid-cols-2 gap-8 sm:grid-cols-4">
            {footerColumns.map((col) => (
              <div key={col.title}>
                <h3 className="font-display text-[13px] font-semibold tracking-[-0.01em] text-[#0B0E26]">
                  {col.title}
                </h3>
                <ul className="mt-3.5 flex flex-col gap-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      {link.href.startsWith("http") || link.href.startsWith("mailto:") ? (
                        <a
                          href={link.href}
                          target={link.href.startsWith("http") ? "_blank" : undefined}
                          rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                          className="text-[13px] text-[#777D88] transition-colors hover:text-[#0B0E26]"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="text-[13px] text-[#777D88] transition-colors hover:text-[#0B0E26]"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col gap-3 border-t border-[#E5E5DE] pt-6 text-[12px] text-[#777D88] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 SimplixLabs. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/about" className="transition-colors hover:text-[#0B0E26]">
              Privacy Policy
            </Link>
            <Link href="/about" className="transition-colors hover:text-[#0B0E26]">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
