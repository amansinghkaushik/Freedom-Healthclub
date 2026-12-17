"use client";

/* eslint-disable @next/next/no-img-element */
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";

/**
 * Navbar — Figma node 15:1390.
 *
 * 1440px wide, 96px tall (24px padding above and below the 48px button),
 * 40px side padding. It has no fill in Figma; it sits on the hero's #dce6ee,
 * so the same colour is used here to keep the two seamless.
 */

type DropdownItem = {
  label: string;
  href: string;
  description?: string;
};

const ORG_LINKS: DropdownItem[] = [
  { label: "Healthcare Operations", href: "/solutions", description: "Planning, workflows, and organizational support" },
  { label: "Pharmacy Support", href: "/pharma", description: "Medication workflows and pharmacy operations" },
  { label: "Technology & Analytics", href: "/technology", description: "Digital planning, health data, and analytics" },
  { label: "Public-Sector Programs", href: "/government", description: "Community initiatives and public health" },
  { label: "Research & Workforce", href: "/impact", description: "Workforce education and clinical research" },
];

const QUALITY_LINKS: DropdownItem[] = [
  { label: "Quality & Safety Principles", href: "/quality", description: "Clinical governance, standards, and safety" },
  { label: "Accreditation Details", href: "/accreditation", description: "Standards, compliance, and accreditation info" },
  { label: "Report a Concern", href: "/report-a-concern", description: "Confidential compliance and quality reporting" },
];

const UM_LINKS: DropdownItem[] = [
  { label: "UM Overview", href: "/um", description: "Review processes and clinical criteria" },
  { label: "For Members", href: "/um/members", description: "Member rights, decisions, and appeals" },
  { label: "For Providers", href: "/um/providers", description: "Submission guidelines and peer-to-peer" },
  { label: "For Health Plans", href: "/um/clients", description: "Oversight, SLAs, and program scope" },
];

export function Navbar() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
        setIsMobileMenuOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenDropdown(null);
        setIsMobileMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const toggleDropdown = (key: string) => {
    setOpenDropdown((prev) => (prev === key ? null : key));
  };

  return (
    <header
      className="sticky top-0 z-50 w-full h-[96px] bg-[#dce6ee] border-none shadow-none font-[-apple-system,BlinkMacSystemFont,'SF_Pro_Display','SF_Pro_Text','SF_Pro',system-ui,sans-serif]"
      style={{ boxShadow: "none", border: "none" }}
      ref={navRef}
    >
      <div className="mx-auto flex h-full w-full max-w-[1440px] items-center justify-between px-6 sm:px-10">
        {/* Logo: 163 × 40 */}
        <Link
          href="/"
          aria-label="Freedom Health Club home"
          className="flex h-10 w-[163px] shrink-0 flex-col items-start"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <span className="relative block aspect-[39/10] w-full">
            <span className="pointer-events-none absolute inset-0 overflow-hidden">
              <img
                src="/logo.png"
                alt="Freedom Health Club"
                width={163}
                height={40}
                decoding="async"
                className="absolute left-[-0.12%] top-0 h-[99.7%] w-[101.33%] max-w-none"
              />
            </span>
          </span>
        </Link>

        {/* Desktop Links + CTA, Mobile Hamburger Button */}
        <nav aria-label="Primary" className="flex items-center gap-6">
          <ul className="m-0 hidden list-none items-center gap-6 p-0 xl:flex">
            {/* HOME */}
            <li>
              <Link
                href="/"
                style={{ color: "#000" }}
                className="inline-flex items-center gap-1 text-[12px] font-normal leading-[normal] whitespace-nowrap no-underline hover:opacity-75 transition-opacity"
              >
                HOME
              </Link>
            </li>

            {/* FOR ORGANISATIONS (with interactive dropdown when clicked) */}
            <li className="relative">
              <button
                type="button"
                onClick={() => toggleDropdown("org")}
                style={{ color: "#000" }}
                className="inline-flex items-center gap-1 text-[12px] font-normal leading-[normal] whitespace-nowrap no-underline bg-transparent border-0 p-0 cursor-pointer hover:opacity-75 transition-opacity"
                aria-expanded={openDropdown === "org"}
                aria-haspopup="true"
              >
                FOR ORGANISATIONS
                <ChevronDown
                  size={14}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className={`shrink-0 transition-transform duration-200 ${openDropdown === "org" ? "rotate-180" : ""}`}
                />
              </button>

              {openDropdown === "org" && (
                <div className="absolute top-[calc(100%+14px)] left-0 min-w-[310px] bg-white border border-[#d1dbe3] rounded-xl p-2.5 shadow-2xl z-50">
                  <div className="flex flex-col gap-1">
                    {ORG_LINKS.map((subItem) => (
                      <Link
                        key={subItem.href}
                        href={subItem.href}
                        onClick={() => setOpenDropdown(null)}
                        className="group flex flex-col p-2.5 rounded-lg hover:bg-[#f1f6fa] transition-colors no-underline"
                      >
                        <span className="text-[#0d171e] text-[13px] font-semibold group-hover:text-[#003563]">
                          {subItem.label}
                        </span>
                        {subItem.description && (
                          <span className="text-[#64748b] text-[11.5px] mt-0.5 leading-snug">
                            {subItem.description}
                          </span>
                        )}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </li>

            {/* QUALITY AND SAFETY */}
            <li className="relative">
              <button
                type="button"
                onClick={() => toggleDropdown("quality")}
                style={{ color: "#000" }}
                className="inline-flex items-center gap-1 text-[12px] font-normal leading-[normal] whitespace-nowrap no-underline bg-transparent border-0 p-0 cursor-pointer hover:opacity-75 transition-opacity"
                aria-expanded={openDropdown === "quality"}
                aria-haspopup="true"
              >
                QUALITY AND SAFETY
                <ChevronDown
                  size={14}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className={`shrink-0 transition-transform duration-200 ${openDropdown === "quality" ? "rotate-180" : ""}`}
                />
              </button>

              {openDropdown === "quality" && (
                <div className="absolute top-[calc(100%+14px)] left-0 min-w-[300px] bg-white border border-[#d1dbe3] rounded-xl p-2.5 shadow-2xl z-50">
                  <div className="flex flex-col gap-1">
                    {QUALITY_LINKS.map((subItem) => (
                      <Link
                        key={subItem.href}
                        href={subItem.href}
                        onClick={() => setOpenDropdown(null)}
                        className="group flex flex-col p-2.5 rounded-lg hover:bg-[#f1f6fa] transition-colors no-underline"
                      >
                        <span className="text-[#0d171e] text-[13px] font-semibold group-hover:text-[#003563]">
                          {subItem.label}
                        </span>
                        {subItem.description && (
                          <span className="text-[#64748b] text-[11.5px] mt-0.5 leading-snug">
                            {subItem.description}
                          </span>
                        )}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </li>

            {/* UTILIZATION MANAGEMENT */}
            <li className="relative">
              <button
                type="button"
                onClick={() => toggleDropdown("um")}
                style={{ color: "#000" }}
                className="inline-flex items-center gap-1 text-[12px] font-normal leading-[normal] whitespace-nowrap no-underline bg-transparent border-0 p-0 cursor-pointer hover:opacity-75 transition-opacity"
                aria-expanded={openDropdown === "um"}
                aria-haspopup="true"
              >
                UTILIZATION MANAGEMENT
                <ChevronDown
                  size={14}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className={`shrink-0 transition-transform duration-200 ${openDropdown === "um" ? "rotate-180" : ""}`}
                />
              </button>

              {openDropdown === "um" && (
                <div className="absolute top-[calc(100%+14px)] left-0 min-w-[300px] bg-white border border-[#d1dbe3] rounded-xl p-2.5 shadow-2xl z-50">
                  <div className="flex flex-col gap-1">
                    {UM_LINKS.map((subItem) => (
                      <Link
                        key={subItem.href}
                        href={subItem.href}
                        onClick={() => setOpenDropdown(null)}
                        className="group flex flex-col p-2.5 rounded-lg hover:bg-[#f1f6fa] transition-colors no-underline"
                      >
                        <span className="text-[#0d171e] text-[13px] font-semibold group-hover:text-[#003563]">
                          {subItem.label}
                        </span>
                        {subItem.description && (
                          <span className="text-[#64748b] text-[11.5px] mt-0.5 leading-snug">
                            {subItem.description}
                          </span>
                        )}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </li>

            {/* ABOUT US */}
            <li>
              <Link
                href="/about"
                style={{ color: "#000" }}
                className="inline-flex items-center gap-1 text-[12px] font-normal leading-[normal] whitespace-nowrap no-underline hover:opacity-75 transition-opacity"
              >
                ABOUT US
              </Link>
            </li>
          </ul>

          {/* Desktop CTA Button — hidden on mobile */}
          <Link
            href="/contact"
            style={{ color: "#fff" }}
            className="group hidden xl:inline-flex h-12 w-[167px] shrink-0 items-center justify-center gap-[10px] overflow-clip bg-[#003563] px-4 py-3 text-[16px] font-normal leading-[1.4] whitespace-nowrap no-underline transition-colors duration-200 hover:bg-[#00294d]"
          >
            Request Info
            <ArrowRight
              size={18}
              strokeWidth={1.5}
              aria-hidden="true"
              className="shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </Link>

          {/* Mobile Hamburger Button — visible on mobile (< xl), replaces CTA button */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMobileMenuOpen}
            className="flex xl:hidden items-center justify-center w-11 h-11 bg-[#003563] text-white hover:bg-[#00294d] transition-colors focus:outline-none"
          >
            {isMobileMenuOpen ? (
              <X size={22} strokeWidth={2} />
            ) : (
              <Menu size={22} strokeWidth={2} />
            )}
          </button>
        </nav>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="xl:hidden fixed inset-x-0 top-[96px] bottom-0 bg-[#dce6ee] z-50 overflow-y-auto px-6 py-8 flex flex-col justify-between border-t border-[#c6d7e4] shadow-xl">
          <div className="flex flex-col gap-2">
            <Link
              href="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-[17px] font-normal text-[#0c1822] py-3 border-b border-[#cbdbe7] no-underline hover:text-[#003563]"
            >
              HOME
            </Link>

            {/* FOR ORGANISATIONS Mobile Accordion */}
            <div className="border-b border-[#cbdbe7]">
              <button
                type="button"
                onClick={() => toggleDropdown("mobile-org")}
                className="w-full flex items-center justify-between text-[17px] font-normal text-[#0c1822] py-3 bg-transparent border-0 cursor-pointer text-left"
              >
                <span>FOR ORGANISATIONS</span>
                <ChevronDown
                  size={18}
                  className={`transition-transform duration-200 ${openDropdown === "mobile-org" ? "rotate-180" : ""}`}
                />
              </button>
              {openDropdown === "mobile-org" && (
                <div className="flex flex-col pl-4 pb-3 pt-1 gap-2.5">
                  {ORG_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="py-1 text-[15px] text-[#334155] font-normal no-underline hover:text-[#003563]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* QUALITY AND SAFETY Mobile Accordion */}
            <div className="border-b border-[#cbdbe7]">
              <button
                type="button"
                onClick={() => toggleDropdown("mobile-quality")}
                className="w-full flex items-center justify-between text-[17px] font-normal text-[#0c1822] py-3 bg-transparent border-0 cursor-pointer text-left"
              >
                <span>QUALITY AND SAFETY</span>
                <ChevronDown
                  size={18}
                  className={`transition-transform duration-200 ${openDropdown === "mobile-quality" ? "rotate-180" : ""}`}
                />
              </button>
              {openDropdown === "mobile-quality" && (
                <div className="flex flex-col pl-4 pb-3 pt-1 gap-2.5">
                  {QUALITY_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="py-1 text-[15px] text-[#334155] font-normal no-underline hover:text-[#003563]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* UTILIZATION MANAGEMENT Mobile Accordion */}
            <div className="border-b border-[#cbdbe7]">
              <button
                type="button"
                onClick={() => toggleDropdown("mobile-um")}
                className="w-full flex items-center justify-between text-[17px] font-normal text-[#0c1822] py-3 bg-transparent border-0 cursor-pointer text-left"
              >
                <span>UTILIZATION MANAGEMENT</span>
                <ChevronDown
                  size={18}
                  className={`transition-transform duration-200 ${openDropdown === "mobile-um" ? "rotate-180" : ""}`}
                />
              </button>
              {openDropdown === "mobile-um" && (
                <div className="flex flex-col pl-4 pb-3 pt-1 gap-2.5">
                  {UM_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="py-1 text-[15px] text-[#334155] font-normal no-underline hover:text-[#003563]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/about"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-[17px] font-normal text-[#0c1822] py-3 border-b border-[#cbdbe7] no-underline hover:text-[#003563]"
            >
              ABOUT US
            </Link>
          </div>

          <div className="pt-8 pb-4">
            <Link
              href="/contact"
              onClick={() => setIsMobileMenuOpen(false)}
              style={{ color: "#fff" }}
              className="group flex h-12 w-full items-center justify-center gap-[10px] bg-[#003563] px-5 py-3 text-[16px] font-normal leading-[1.4] whitespace-nowrap no-underline transition-colors duration-200 hover:bg-[#00294d]"
            >
              <span>Request Info</span>
              <ArrowRight
                size={18}
                strokeWidth={1.5}
                aria-hidden="true"
                className="shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
