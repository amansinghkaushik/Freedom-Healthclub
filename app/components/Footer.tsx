"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Footer — Figma node 21:1670 (1440px frame, 1282px tall).
 *
 * Navy `#003563`, 40px side padding, 80px top padding and 28px between rows.
 * Features dedicated GSAP ScrollTrigger appearance animations for brand info,
 * link columns, dividers, contact details, office card, disclosures, and legal links.
 */

// Inline colour so a global `a { color: ... }` rule can't override it.
const WHITE = { color: "#fff" } as const;

const UNDERLINE =
  "underline [text-underline-position:from-font] decoration-from-font decoration-solid";

type FooterLink = { label: string; href: string };
type FooterColumn = { title: string; links: FooterLink[] };

const COLUMNS: FooterColumn[] = [
  {
    title: "Care & UM",
    links: [
      { label: "Care services", href: "/care" },
      { label: "Utilization management", href: "/um" },
      { label: "For members", href: "/um/members" },
      { label: "For providers", href: "/um/providers" },
      { label: "Appeals & complaints", href: "/um/appeals" },
      { label: "Transparency reports", href: "/um/reports" },
    ],
  },
  {
    title: "Organizations",
    links: [
      { label: "Healthcare operations", href: "/solutions" },
      { label: "Pharmacy support", href: "/pharma" },
      { label: "Technology & analytics", href: "/technology" },
      { label: "Public-sector programs", href: "/government" },
      { label: "Research & workforce", href: "/impact" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Leadership", href: "/leadership" },
      { label: "Quality & safety", href: "/quality" },
      {
        label: "Accreditation & registrations",
        href: "/accreditation",
      },
      { label: "Contact", href: "/contact" },
    ],
  },
];

const LEGAL_LINKS: FooterLink[] = [
  { label: "Website privacy", href: "/privacy" },
  { label: "HIPAA notice", href: "/privacy#hipaa" },
  { label: "Accessibility", href: "/accessibility" },
  { label: "Report a concern", href: "/report-a-concern" },
  { label: "Terms", href: "/terms" },
];

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const stethoscopeRef = useRef<HTMLDivElement>(null);
  const row1BrandRef = useRef<HTMLDivElement>(null);
  const row1NavRef = useRef<HTMLElement>(null);
  const divider1Ref = useRef<HTMLDivElement>(null);
  const row2ContactRef = useRef<HTMLDivElement>(null);
  const row2OfficeCardRef = useRef<HTMLDivElement>(null);
  const divider2Ref = useRef<HTMLDivElement>(null);
  const row3DisclosuresRef = useRef<HTMLDivElement>(null);
  const row4LegalRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    if (prefersReducedMotion || isMobile) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // 1. Background stethoscope photo subtle rise
      if (stethoscopeRef.current) {
        gsap.fromTo(
          stethoscopeRef.current,
          { opacity: 0, y: 60 },
          {
            opacity: 1,
            y: 0,
            duration: 1.2,
            ease: "power2.out",
            scrollTrigger: {
              trigger: footerRef.current,
              start: "top 78%",
              once: true,
            },
          }
        );
      }

      // 2. Row 1 Brand block
      if (row1BrandRef.current) {
        gsap.fromTo(
          row1BrandRef.current.children,
          { opacity: 0, y: 38 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.12,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: row1BrandRef.current,
              start: "top 78%",
              once: true,
            },
          }
        );
      }

      // 3. Row 1 Nav link columns
      if (row1NavRef.current) {
        gsap.fromTo(
          row1NavRef.current.children,
          { opacity: 0, y: 34 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            stagger: 0.1,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: row1NavRef.current,
              start: "top 78%",
              once: true,
            },
          }
        );
      }

      // 4. Divider 1 expanding line
      if (divider1Ref.current) {
        gsap.fromTo(
          divider1Ref.current,
          { scaleX: 0, transformOrigin: "left center" },
          {
            scaleX: 1,
            duration: 1.0,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: divider1Ref.current,
              start: "top 80%",
              once: true,
            },
          }
        );
      }

      // 5. Row 2 Contact info
      if (row2ContactRef.current) {
        gsap.fromTo(
          row2ContactRef.current.children,
          { opacity: 0, y: 32 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            stagger: 0.1,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: row2ContactRef.current,
              start: "top 80%",
              once: true,
            },
          }
        );
      }

      // 6. Row 2 Louisville Office Card
      if (row2OfficeCardRef.current) {
        gsap.fromTo(
          row2OfficeCardRef.current,
          { opacity: 0, y: 40, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.95,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: row2OfficeCardRef.current,
              start: "top 80%",
              once: true,
            },
          }
        );
      }

      // 7. Divider 2 expanding line
      if (divider2Ref.current) {
        gsap.fromTo(
          divider2Ref.current,
          { scaleX: 0, transformOrigin: "left center" },
          {
            scaleX: 1,
            duration: 1.0,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: divider2Ref.current,
              start: "top 82%",
              once: true,
            },
          }
        );
      }

      // 8. Row 3 Disclosures
      if (row3DisclosuresRef.current) {
        gsap.fromTo(
          row3DisclosuresRef.current.children,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            stagger: 0.1,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: row3DisclosuresRef.current,
              start: "top 82%",
              once: true,
            },
          }
        );
      }

      // 9. Row 4 Legal links
      if (row4LegalRef.current) {
        gsap.fromTo(
          row4LegalRef.current.children,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.08,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: row4LegalRef.current,
              start: "top 82%",
              once: true,
            },
          }
        );
      }
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      data-no-gsap="true"
      style={{
        color: "#ffffff",
        fontFamily:
          "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'SF Pro', system-ui, sans-serif",
      }}
      className="no-gsap relative w-full overflow-hidden bg-[#003563] font-[-apple-system,BlinkMacSystemFont,'SF_Pro_Display','SF_Pro_Text','SF_Pro',system-ui,sans-serif] text-white min-[1280px]:min-h-[1282px]"
    >
      {/* Stethoscope photo: 1440 × 830 anchored at bottom -391px to match Figma reference */}
      <div
        ref={stethoscopeRef}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-391px] left-1/2 z-0 flex h-[830px] w-[1440px] -translate-x-1/2 items-center justify-center overflow-visible will-change-transform"
      >
        <img
          src="/Footer image.png"
          alt=""
          loading="lazy"
          decoding="async"
          width={1440}
          height={830}
          className="pointer-events-none h-[830px] w-[1440px] max-w-none select-none object-contain"
        />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-center gap-7 px-6 pb-[480px] pt-20 sm:px-10 min-[1280px]:pb-[480px]">
        {/* Row 1: brand block + link columns */}
        <div className="relative z-10 flex w-full flex-col items-start justify-between gap-12 lg:flex-row">
          <div
            ref={row1BrandRef}
            className="flex w-full max-w-[391px] flex-col items-start gap-[25px] lg:w-[391px] lg:shrink-0"
          >
            <Link
              href="/"
              aria-label="Freedom Health Club home"
              className="flex h-10 w-[163px] flex-col items-start will-change-transform"
            >
              <span className="relative block aspect-[39/10] w-full">
                <span className="pointer-events-none absolute inset-0 overflow-hidden">
                  <img
                    src="/logo-light.png"
                    alt="Freedom Health Club"
                    className="absolute left-[-0.12%] top-0 h-[99.7%] w-[101.33%] max-w-none"
                  />
                </span>
              </span>
            </Link>

            <p
              style={WHITE}
              className="m-0 w-full text-[24px] font-normal leading-[1.3] text-white will-change-transform"
            >
              Clear information for families and practical healthcare support
              for organizations and community partners.
            </p>

            <Link
              href="/contact"
              style={WHITE}
              className="group inline-flex h-12 items-center justify-center gap-[10px] overflow-clip bg-[#003563] border border-[#2b577d] px-4 py-3 font-[-apple-system,BlinkMacSystemFont,'SF_Pro_Display','SF_Pro_Text','SF_Pro',system-ui,sans-serif] text-[16px] font-normal leading-[1.4] whitespace-nowrap text-white no-underline transition-colors duration-200 hover:bg-[#0a4474] will-change-transform"
            >
              <span>Request Information</span>
              <ArrowRight
                size={18}
                strokeWidth={1.5}
                aria-hidden="true"
                className="shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Link>
          </div>

          <nav
            ref={row1NavRef}
            aria-label="Footer"
            className="flex flex-wrap items-start gap-x-[35px] gap-y-10 lg:flex-nowrap"
          >
            {COLUMNS.map((column) => (
              <div
                key={column.title}
                className="flex w-[166px] max-w-full flex-col items-start gap-6 will-change-transform"
              >
                <h3
                  style={WHITE}
                  className="m-0 w-full text-[16px] font-[510] leading-none tracking-[-0.04em] text-white"
                >
                  {column.title}
                </h3>
                <ul className="m-0 flex w-full list-none flex-col items-start gap-3 p-0">
                  {column.links.map((link) => (
                    <li key={link.label} className="w-full">
                      <Link
                        href={link.href}
                        style={WHITE}
                        className="block w-full text-[16px] font-normal leading-none text-white no-underline hover:underline"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* Divider 1 */}
        <div
          ref={divider1Ref}
          aria-hidden="true"
          className="relative z-10 h-0 w-full will-change-transform"
        >
          <div className="absolute inset-x-0 -top-px border-t border-[#2b577d]" />
        </div>

        {/* Row 2: company contact + office card */}
        <div className="relative z-10 flex w-full flex-col items-start justify-between gap-8 lg:flex-row">
          <div
            ref={row2ContactRef}
            className="flex w-full max-w-[391px] flex-col items-start gap-[25px] lg:w-[391px] lg:shrink-0"
          >
            <p
              style={WHITE}
              className="m-0 w-full text-[24px] font-normal leading-none tracking-[-0.04em] text-white will-change-transform"
            >
              Freedom Health Club Corp
            </p>
            <p
              style={WHITE}
              className="m-0 w-full text-[16px] font-normal leading-[1.3] text-white will-change-transform"
            >
              <a
                href="tel:+15023776786"
                style={WHITE}
                className={`${UNDERLINE} cursor-pointer text-white`}
              >
                (502) 377-6786
              </a>
              {" · Secure clinical fax (502) 406-6151 · TTY 711"}
            </p>
            <p
              style={WHITE}
              className="m-0 w-full text-[16px] font-normal leading-[1.3] text-white will-change-transform"
            >
              UM hours: Monday–Friday, 8:00 a.m.–6:00 p.m. Eastern. Urgent needs
              outside these hours: call the main number for current instructions
            </p>
          </div>

          <div
            ref={row2OfficeCardRef}
            className="flex w-full max-w-[391px] flex-col items-start gap-[25px] rounded-[24px] border-2 border-solid border-[#2b577d] p-4 lg:w-[391px] lg:shrink-0 text-white will-change-transform"
          >
            <p
              style={WHITE}
              className="m-0 w-full text-[24px] font-normal leading-none tracking-[-0.04em] text-white"
            >
              Louisville Office
            </p>
            <address
              style={WHITE}
              className="m-0 w-full text-[16px] font-normal not-italic leading-[1.3] text-white"
            >
              <span style={WHITE} className="block text-white">
                9850 Von Allmen Court, Brownsboro Crossing
              </span>
              <span style={WHITE} className="block text-white">
                Suite 201, Louisville, KY 40241
              </span>
            </address>
            <a
              href="https://www.google.com/maps/search/?api=1&query=9850+Von+Allmen+Court+Louisville+KY+40241"
              target="_blank"
              rel="noopener noreferrer"
              style={WHITE}
              className="group inline-flex h-12 items-center justify-center gap-[10px] overflow-clip bg-[#557897] px-4 py-3 font-[-apple-system,BlinkMacSystemFont,'SF_Pro_Display','SF_Pro_Text','SF_Pro',system-ui,sans-serif] text-[16px] font-normal leading-[1.4] whitespace-nowrap text-white no-underline transition-colors duration-200 hover:bg-[#668aa8]"
            >
              <span>Get Directions</span>
              <ArrowRight
                size={18}
                strokeWidth={1.5}
                aria-hidden="true"
                className="shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </div>

        {/* Divider 2 */}
        <div
          ref={divider2Ref}
          aria-hidden="true"
          className="relative z-10 h-0 w-full will-change-transform"
        >
          <div className="absolute inset-x-0 -top-px border-t border-[#2b577d]" />
        </div>

        {/* Row 3: UM disclosure + nondiscrimination notice */}
        <div
          ref={row3DisclosuresRef}
          className="relative z-10 flex w-full flex-col items-start justify-between gap-8 xl:flex-row"
        >
          <p
            style={WHITE}
            className="m-0 w-full max-w-[592px] text-[16px] font-normal leading-[1.3] text-white xl:w-[592px] will-change-transform"
          >
            <span style={WHITE} className="font-[590] text-white">
              How UM decisions are made:{" "}
            </span>
            Freedom Health Club Corp makes utilization management decisions based
            only on the appropriateness of care and service and the existence of
            coverage. We do not reward anyone for issuing denials and we do not
            offer financial incentives that encourage underutilization.
          </p>
          <p
            style={WHITE}
            className="m-0 w-full max-w-[506px] text-[16px] font-[590] leading-[1.3] text-white xl:w-[506px] will-change-transform"
          >
            We do not discriminate on the basis of race, color, national origin,
            sex, age, or disability.{" "}
            <Link
              href="/nondiscrimination"
              style={WHITE}
              className={`${UNDERLINE} text-white`}
            >
              Read the notice of nondiscrimination
            </Link>{" "}
            and{" "}
            <Link
              href="/language-assistance"
              style={WHITE}
              className={`${UNDERLINE} text-white`}
            >
              request free language help and aids
            </Link>
            .
          </p>
        </div>

        {/* Row 4: legal links, 666px wide and centred */}
        <ul
          ref={row4LegalRef}
          className="relative z-10 m-0 flex w-full list-none flex-wrap items-center justify-center gap-x-8 gap-y-3 p-0 md:w-[666px] md:flex-nowrap md:justify-between"
        >
          {LEGAL_LINKS.map((link) => (
            <li key={link.label} className="will-change-transform">
              <Link
                href={link.href}
                style={WHITE}
                className={`${UNDERLINE} text-[16px] font-[590] leading-[1.3] whitespace-nowrap text-white`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

export default Footer;
