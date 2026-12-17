"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef } from "react";
import Link from "next/link";
import { CtaButton } from "./CtaButton";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Hero section — Figma node 15:1388 with choreographed GSAP entrance timeline
 * and parallax depth scrub as the next section passes over it.
 *
 * Sequence:
 * 1. Hero doctor image reveals first from bottom to its actual size.
 * 2. Heading title appears through staggered line animation from below.
 * 3. Empowering text appears next from below.
 * 4. CTA body copy and button appear.
 * 5. Bottom-right expert card appears at the end.
 *
 * Scroll:
 * Sticky top-[96px] with parallax scaling, dimming and upward drift as
 * the next section passes over like a solid curtain.
 */
export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const innerContentRef = useRef<HTMLDivElement>(null);
  const heroImageRef = useRef<HTMLImageElement>(null);
  const titleLine1Ref = useRef<HTMLSpanElement>(null);
  const titleLine2Ref = useRef<HTMLSpanElement>(null);
  const empoweringRef = useRef<HTMLParagraphElement>(null);
  const ctaTextRef = useRef<HTMLParagraphElement>(null);
  const ctaBtnRef = useRef<HTMLAnchorElement>(null);
  const bottomRightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isMobile = window.matchMedia("(max-width: 767px)").matches;

    if (prefersReducedMotion || isMobile) {
      return;
    }

    const ctx = gsap.context(() => {
      // Create master entrance timeline with immediate start and snappy cadence
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        delay: 0.02,
      });

      // 1. Hero image reveals first: rises quickly from bottom and scales up to actual size
      if (heroImageRef.current) {
        tl.fromTo(
          heroImageRef.current,
          {
            opacity: 0,
            y: 90,
            scale: 0.88,
            transformOrigin: "bottom center",
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.72,
            ease: "power3.out",
            clearProps: "transform",
          }
        );
      }

      // 2. Heading title appears through staggered line animation from below
      const titleLines = [titleLine1Ref.current, titleLine2Ref.current].filter(
        Boolean
      );
      if (titleLines.length > 0) {
        tl.fromTo(
          titleLines,
          {
            opacity: 0,
            yPercent: 110,
          },
          {
            opacity: 1,
            yPercent: 0,
            duration: 0.55,
            stagger: 0.08,
            ease: "power4.out",
            clearProps: "transform",
          },
          "-=0.48" // Overlaps dynamically as the image rises
        );
      }

      // 3. Empowering text appears from below
      if (empoweringRef.current) {
        tl.fromTo(
          empoweringRef.current,
          {
            opacity: 0,
            y: 22,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: "power3.out",
            clearProps: "transform",
          },
          "-=0.36"
        );
      }

      // 4. CTA text and button appear sequentially
      if (ctaTextRef.current) {
        tl.fromTo(
          ctaTextRef.current,
          {
            opacity: 0,
            y: 18,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            ease: "power3.out",
            clearProps: "transform",
          },
          "-=0.32"
        );
      }

      if (ctaBtnRef.current) {
        tl.fromTo(
          ctaBtnRef.current,
          {
            opacity: 0,
            y: 16,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            ease: "power3.out",
            clearProps: "transform",
          },
          "-=0.35"
        );
      }

      // 5. At last, the bottom-right expert card appears
      if (bottomRightRef.current) {
        tl.fromTo(
          bottomRightRef.current,
          {
            opacity: 0,
            y: 28,
            scale: 0.94,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.55,
            ease: "power3.out",
            clearProps: "transform",
          },
          "-=0.28"
        );
      }

      // 6. Parallax depth effect as the next section scrolls over this sticky hero
      if (innerContentRef.current && sectionRef.current) {
        gsap.to(innerContentRef.current, {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 96px",
            end: "+=95%",
            scrub: true,
            invalidateOnRefresh: true,
          },
          yPercent: -14,
          scale: 0.94,
          opacity: 0.4,
          ease: "none",
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Hero Section"
      data-no-gsap="true"
      className="no-gsap relative md:sticky top-0 md:top-[96px] z-10 min-h-[auto] md:min-h-[calc(100dvh-96px)] md:h-[calc(100dvh-96px)] md:max-h-[calc(100dvh-96px)] w-full overflow-hidden bg-[#dce6ee] font-[-apple-system,BlinkMacSystemFont,'SF_Pro_Display','SF_Pro_Text','SF_Pro',system-ui,sans-serif] text-black"
    >
      <div
        ref={innerContentRef}
        className="relative mx-auto flex h-full w-full max-w-[1440px] px-6 sm:px-10 flex-col justify-between py-10 md:pb-8 md:pt-2 xl:block xl:h-full xl:px-10 xl:pt-2 xl:pb-0 origin-center"
      >
        {/* Top Header Row: 1360px wide, Headline + Right Intro Paragraph — z-0 (behind hero image) */}
        <div className="relative z-0 flex w-full flex-col gap-6 lg:flex-row items-end lg:items-end lg:justify-between xl:flex-row xl:items-end xl:justify-between">
          {/* Headline: 128px SF Pro Regular, -4% tracking, 0.8 line-height with overflow-hidden line masking */}
          <h1
            style={{
              fontWeight: 400,
              lineHeight: 0.8,
              fontFamily:
                "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'SF Pro', system-ui, sans-serif",
            }}
            className="m-0 text-[clamp(44px,8.89vw,128px)] font-normal !font-normal leading-[0.8] !leading-[0.8] tracking-[-0.04em] text-[#0d171e]"
          >
            <span className="block overflow-hidden py-1">
              <span
                ref={titleLine1Ref}
                className="block whitespace-nowrap will-change-transform"
                style={{ lineHeight: 0.8 }}
              >
                A Healthier Future
              </span>
            </span>
            <span className="block overflow-hidden py-1">
              <span
                ref={titleLine2Ref}
                className="block whitespace-nowrap will-change-transform"
                style={{ lineHeight: 0.8 }}
              >
                Starts Here.
              </span>
            </span>
          </h1>

          {/* Right intro paragraph: 24px, 388px wide, bottom-aligned with heading */}
          <p
            ref={empoweringRef}
            style={{
              fontWeight: 400,
              fontFamily:
                "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'SF Pro', system-ui, sans-serif",
            }}
            className="m-0 max-w-[388px] text-left text-[clamp(16px,1.4vw,24px)] leading-[1.25] text-[#0d171e] lg:w-[388px] xl:w-[388px] self-end will-change-transform"
          >
            Empowering healthcare organizations with the guidance, resources, and
            support they need to deliver safer, smarter, and more sustainable
            care.
          </p>
        </div>

        {/* Center Doctor Image: z-10 (in front of top heading on z axis) - hidden on mobile */}
        <div className="pointer-events-none top-48 absolute scale-150 bottom-0 left-1/2 -translate-x-1/2 z-10 hidden md:flex items-end justify-center h-[88%] xl:h-[94%] max-h-full select-none">
          <img
            ref={heroImageRef}
            src="/HeroImageFreedom.png"
            alt="Healthcare professional surrounded by natural blossoming flowers wearing a medical coat, cap, and stethoscope"
            className="h-full w-auto max-w-none select-none object-contain object-bottom block will-change-transform"
            width={892}
            height={1185}
            fetchPriority="high"
            decoding="async"
            style={{
              WebkitBackfaceVisibility: "hidden",
              backfaceVisibility: "hidden",
            }}
          />
        </div>

        {/* Bottom-Left: Body Copy & CTA Button grouped together */}
        <div className="relative z-20 flex flex-col gap-5 max-w-[393px] xl:absolute xl:left-10 xl:top-1/2 2xl:bottom-[54px]">
          <p
            ref={ctaTextRef}
            className="m-0 text-left text-[clamp(14px,1.1vw,17px)] leading-[1.4] tracking-[-0.02em] text-[#1e293b] will-change-transform"
          >
            Freedom gives individuals and families a plain-language starting point
            for questions about community support, home-based care, coordination,
            medication, rehabilitation, and wellness.
          </p>

          <CtaButton
            ref={ctaBtnRef}
            href="/solutions"
            className="will-change-transform"
          >
            Explore Our Solutions
          </CtaButton>
        </div>

        {/* Bottom-Right: Arched Expert Card aligned symmetrically across bottom baseline - hidden on mobile */}
        <div
          ref={bottomRightRef}
          className="relative z-20 mx-auto hidden md:flex w-[280px] xl:w-[305px] max-w-full flex-col items-center gap-4 rounded-[100px] border-2 border-solid border-[#809ab1] bg-[#dce6ee]/60 backdrop-blur-xs p-5 xl:absolute xl:bottom-[36px] 2xl:bottom-[54px] xl:right-10 xl:mx-0 shadow-sm transition-transform duration-200 hover:scale-[1.02] will-change-transform"
        >
          <div className="flex flex-col items-center justify-center pt-2 pb-1">
            <p className="m-0 w-[160px] text-center text-[15px] font-normal leading-[1.25] tracking-[-0.03em] text-[#0d171e]">
              Connect with the best Healthcare Expert
            </p>
          </div>
          <img
            src="/HeroImage2Freedom.png"
            alt="Expert network neural diagram with interconnected healthcare specializations"
            className="pointer-events-none block aspect-[736/520] w-full rounded-[90px] object-cover"
            width="1032"
            height="730"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
}

export default HeroSection;