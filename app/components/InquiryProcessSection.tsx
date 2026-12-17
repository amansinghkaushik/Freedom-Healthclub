"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Inquiry process section — Figma node 20:1605 ("Desktop - 9").
 *
 * White background, stage capped at 1440px with SVG path drawing animation
 * (scrubbing from 0% to 100% as user scrolls) and synchronized step appearance.
 */

type Step = {
  number: string;
  title: string;
  description: string;
  /** Desktop position on the stage (Figma left / top). */
  placement: string;
};

const STEPS: Step[] = [
  {
    number: "01",
    title: "Describe what you need",
    description:
      "Share the kind of help you are seeking and where it is needed—without sending private medical records.",
    placement: "min-[1280px]:left-[151px] min-[1280px]:top-[462px]",
  },
  {
    number: "02",
    title: "Review the available route",
    description:
      "The team considers service type, location, eligibility questions, availability, and responsible provider.",
    placement: "min-[1280px]:left-[756px] min-[1280px]:top-[592px]",
  },
  {
    number: "03",
    title: "Confirm the next action",
    description:
      "You receive the most appropriate next step based on the information and available scope.",
    placement: "min-[1280px]:left-[756px] min-[1280px]:top-[1006px]",
  },
];

export function InquiryProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const stepsListRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    if (prefersReducedMotion || isMobile) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // 1. Heading appearance animation
      if (headingRef.current) {
        gsap.fromTo(
          headingRef.current,
          { opacity: 0, y: 42 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: headingRef.current,
              start: "top 72%",
              once: true,
            },
          }
        );
      }

      // 2. SVG path drawing animation from 0 to 100% tied directly to scroll
      if (pathRef.current && sectionRef.current) {
        const path = pathRef.current;
        const pathLength = path.getTotalLength();

        // Initialize path to be hidden (offset by full length)
        gsap.set(path, {
          strokeDasharray: pathLength,
          strokeDashoffset: pathLength,
        });

        // Scrub path drawing from 0 to 100% as the section is scrolled
        gsap.to(path, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            end: "bottom 85%",
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });
      }

      // 3. Process steps individual appearance as the curve reaches them
      if (stepsListRef.current) {
        const stepItems = Array.from(stepsListRef.current.children);
        stepItems.forEach((stepEl) => {
          gsap.fromTo(
            stepEl,
            {
              opacity: 0,
              y: 44,
              scale: 0.95,
            },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.9,
              ease: "power2.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: stepEl,
                start: "top 72%",
                once: true,
              },
            }
          );
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="inquiry-process-title"
      data-no-gsap="true"
      style={{
        fontFamily:
          "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'SF Pro', system-ui, sans-serif",
      }}
      className="no-gsap w-full bg-white font-[-apple-system,BlinkMacSystemFont,'SF_Pro_Display','SF_Pro_Text','SF_Pro',system-ui,sans-serif] text-black"
    >
      <div className="relative mx-auto flex w-full max-w-[1440px] flex-col gap-16 overflow-hidden px-6 py-20 sm:px-[45px] min-[1280px]:block min-[1280px]:h-[1285px] min-[1280px]:p-0">
        {/*
          Navy curve (Figma "Vector 1", node 21:1650): an 89px navy stroke.
          Rendered as inline SVG with dynamic stroke-dashoffset animation.
        */}
        <svg
          width="1296"
          height="1270"
          viewBox="0 0 1296 1270"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-[14.32px] hidden h-[1270px] w-[1296px] max-w-none select-none min-[1280px]:block will-change-transform"
        >
          <path
            ref={pathRef}
            d="M-8 76.6797C-8 76.6797 440.71 -7.33658 587.266 96.1399C733.821 199.616 622.731 364.563 587.266 479.017C551.8 593.471 575.958 691.854 652.981 764.416C730.004 836.978 775.545 845.39 961.217 868.383C1146.89 891.375 1250.68 997.842 1250.68 1170.79V1278.18"
            stroke="#003563"
            strokeWidth="89"
            strokeLinecap="round"
          />
        </svg>

        <h2
          ref={headingRef}
          id="inquiry-process-title"
          style={{
            fontWeight: 400,
            fontFamily:
              "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'SF Pro', system-ui, sans-serif",
          }}
          className="relative m-0 w-full max-w-[544px] text-[clamp(36px,7vw,64px)] font-normal !font-normal leading-none tracking-[-0.04em] min-[1280px]:absolute min-[1280px]:left-[45px] min-[1280px]:top-[169px] min-[1280px]:h-[187px] min-[1280px]:w-[544px] will-change-transform"
        >
          A simple, respectful inquiry process.
        </h2>

        <ol
          ref={stepsListRef}
          className="m-0 flex list-none flex-col gap-12 p-0 min-[1280px]:block"
        >
          {STEPS.map((step) => (
            <li
              key={step.number}
              className={`flex flex-col items-start gap-4 leading-none min-[1280px]:absolute will-change-transform ${step.placement}`}
            >
              <span
                style={{
                  fontWeight: 400,
                  fontFamily:
                    "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'SF Pro', system-ui, sans-serif",
                }}
                className="block whitespace-nowrap text-[64px] font-normal leading-none tracking-[-0.04em]"
              >
                {step.number}
              </span>
              <div className="flex flex-col items-start gap-4">
                <h3
                  style={{
                    fontWeight: 400,
                    fontFamily:
                      "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'SF Pro', system-ui, sans-serif",
                  }}
                  className="m-0 text-[36px] font-normal !font-normal leading-none tracking-[-0.04em] min-[1280px]:whitespace-nowrap"
                >
                  {step.title}
                </h3>
                <p
                  style={{
                    fontWeight: 400,
                    fontFamily:
                      "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'SF Pro', system-ui, sans-serif",
                  }}
                  className="m-0 w-[331px] max-w-full text-[16px] font-normal leading-none tracking-[-0.04em]"
                >
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default InquiryProcessSection;
