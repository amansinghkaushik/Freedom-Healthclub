"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * About / intro section — Figma node 16:1438 ("Desktop - 6").
 *
 * White background, positioned over the sticky hero with shadow elevation.
 * Features dedicated GSAP scroll appearance animation for the continuous statement,
 * supporting copy, and expanding divider line as it slides over the hero.
 */
export function AboutIntroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const statementRef = useRef<HTMLParagraphElement>(null);
  const supportCopyRef = useRef<HTMLParagraphElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    if (prefersReducedMotion || isMobile) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Set initial hidden states for smooth entrance
      if (statementRef.current) {
        gsap.set(statementRef.current, {
          opacity: 0,
          y: 32,
        });
      }
      if (supportCopyRef.current) {
        gsap.set(supportCopyRef.current, {
          opacity: 0,
          y: 26,
        });
      }
      if (dividerRef.current) {
        gsap.set(dividerRef.current, {
          scaleX: 0,
          transformOrigin: "left center",
        });
      }

      // Master entrance timeline with graceful, readable pacing
      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: "power2.out" },
      });

      if (statementRef.current) {
        tl.to(statementRef.current, {
          opacity: 1,
          y: 0,
          duration: 0.9,
          clearProps: "transform",
        });
      }

      if (supportCopyRef.current) {
        tl.to(
          supportCopyRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            clearProps: "transform",
          },
          "-=0.45"
        );
      }

      if (dividerRef.current) {
        tl.to(
          dividerRef.current,
          {
            scaleX: 1,
            duration: 1.0,
            ease: "power2.out",
            clearProps: "transform",
          },
          "-=0.5"
        );
      }

      // Trigger animation as this section slides over the hero into the viewport
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 70%",
        once: true,
        onEnter: () => tl.play(),
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="About Freedom Health Club"
      data-no-gsap="true"
      className="no-gsap relative z-20 w-full bg-white font-[-apple-system,BlinkMacSystemFont,'SF_Pro_Display','SF_Pro_Text','SF_Pro',system-ui,sans-serif] shadow-[0_-24px_48px_rgba(13,23,30,0.08)]"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-[62px] px-10 py-[66px]">
        {/* Statement: 64px, -4% tracking, line-height 1. Black and grey text flow together in the SAME continuous line without breaking. */}
        <p
          ref={statementRef}
          className="m-0 w-full max-w-[1224px] text-[clamp(32px,4.45vw,64px)] font-normal leading-none tracking-[-0.04em] text-[#757575] will-change-transform"
        >
          <span className="text-[#1e1e1e]">
            Freedom Health Club helps simplify the path to healthcare support.
          </span>{" "}
          <span>
            By bringing clarity to care options, service coordination, and
            available resources, we empower individuals, families, and
            organizations to make informed decisions and take the next step
            with confidence.
          </span>
        </p>

        {/* Supporting copy: 24px, justified, 571px wide, pushed to the right edge */}
        <div className="flex w-full flex-col items-end justify-center">
          <p
            ref={supportCopyRef}
            className="m-0 w-[571px] max-w-full text-justify text-[24px] font-normal leading-none text-black will-change-transform"
          >
            Explore care services and support pathways through clear, accessible
            information designed to help you understand your options and
            navigate the inquiry process with confidence.
          </p>
        </div>

        {/* Divider: 1329px wide, 1px, drawn 1px above its zero-height slot as in Figma */}
        <div aria-hidden="true" className="relative h-0 w-[1329px] max-w-full">
          <div
            ref={dividerRef}
            className="absolute inset-x-0 -top-px border-t border-[#757575] will-change-transform"
          />
        </div>
      </div>
    </section>
  );
}

export default AboutIntroSection;
