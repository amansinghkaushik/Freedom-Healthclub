"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Care services section — Figma node 17:1459 ("Desktop - 7").
 *
 * White background, max 1440px wide, with dedicated GSAP ScrollTrigger
 * text and card appearance animations.
 */

import { CardHeader } from "./CardHeader";

export function CareServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRowRef = useRef<HTMLDivElement>(null);
  const card1Ref = useRef<HTMLElement>(null);
  const card1BadgeRef = useRef<HTMLParagraphElement>(null);
  const card1TitleRef = useRef<HTMLHeadingElement>(null);
  const card1DescRef = useRef<HTMLParagraphElement>(null);

  const card2Ref = useRef<HTMLElement>(null);
  const card2BadgeRef = useRef<HTMLParagraphElement>(null);
  const card2ImageRef = useRef<HTMLDivElement>(null);
  const card2TitleRef = useRef<HTMLHeadingElement>(null);
  const card2DescRef = useRef<HTMLParagraphElement>(null);

  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    if (prefersReducedMotion || isMobile) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // 1. Heading row appearance animation
      if (headingRowRef.current) {
        gsap.fromTo(
          headingRowRef.current.children,
          { opacity: 0, y: 42 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.12,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: headingRowRef.current,
              start: "top 72%",
              once: true,
            },
          }
        );
      }

      // 2. Card 1 text elements appearance
      if (card1Ref.current) {
        const card1Items = [
          card1BadgeRef.current,
          card1TitleRef.current,
          card1DescRef.current,
        ].filter(Boolean);

        gsap.fromTo(
          card1Items,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.12,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: card1Ref.current,
              start: "top 72%",
              once: true,
            },
          }
        );
      }

      // 3. Card 2 image & text appearance
      if (card2Ref.current) {
        if (card2ImageRef.current) {
          gsap.fromTo(
            card2ImageRef.current,
            { opacity: 0, scale: 0.94 },
            {
              opacity: 1,
              scale: 1,
              duration: 1.0,
              ease: "power2.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: card2Ref.current,
                start: "top 72%",
                once: true,
              },
            }
          );
        }

        const card2Items = [
          card2BadgeRef.current,
          card2TitleRef.current,
          card2DescRef.current,
        ].filter(Boolean);

        gsap.fromTo(
          card2Items,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.12,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: card2Ref.current,
              start: "top 72%",
              once: true,
            },
          }
        );
      }

      // 4. CTA button appearance
      if (ctaRef.current) {
        gsap.fromTo(
          ctaRef.current,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: ctaRef.current,
              start: "top 80%",
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Care services"
      data-no-gsap="true"
      style={{
        fontFamily:
          "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'SF Pro', system-ui, sans-serif",
      }}
      className="no-gsap w-full bg-white font-[-apple-system,BlinkMacSystemFont,'SF_Pro_Display','SF_Pro_Text','SF_Pro',system-ui,sans-serif] text-black"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-20 px-6 py-20 sm:px-[45px] lg:gap-[175px]">
        {/* Heading row: 64px statement + 16px note, bottom aligned */}
        <div
          ref={headingRowRef}
          className="flex w-full flex-col items-start gap-6 lg:w-auto lg:flex-row lg:items-end"
        >
          <h2
            style={{
              fontWeight: 400,
              fontFamily:
                "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'SF Pro', system-ui, sans-serif",
            }}
            className="m-0 w-full max-w-[544px] text-[clamp(36px,7vw,64px)] font-normal !font-normal leading-none tracking-[-0.04em] lg:w-[544px] lg:shrink-0 will-change-transform"
          >
            We’re committed to making healthcare support easier to understand.
          </h2>
          <p
            style={{
              fontWeight: 400,
              fontFamily:
                "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'SF Pro', system-ui, sans-serif",
            }}
            className="m-0 w-full max-w-[373px] text-justify text-[16px] font-normal leading-none tracking-[-0.04em] lg:w-[373px] lg:shrink-0 will-change-transform"
          >
            Helping individuals, families, and healthcare organizations navigate
            care options with greater clarity and confidence.
          </p>
        </div>

        <div className="w-full">
          {/* Cards: 548px tall, 544px + 770px wide, 36px apart */}
          <div className="flex w-full flex-col gap-6 min-[1400px]:flex-row min-[1400px]:items-center min-[1400px]:justify-between min-[1400px]:gap-9">
            {/* Card 1 */}
            <article
              ref={card1Ref}
              className="relative flex min-h-[548px] w-full flex-col items-start justify-between overflow-clip bg-[#ccd7e0] p-6 sm:p-9 min-[1400px]:h-[548px] min-[1400px]:w-[544px] min-[1400px]:min-w-0 min-[1400px]:shrink"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden"
              >
                <img
                  src="/Careservicesleft.png"
                  alt=""
                  loading="lazy"
                  decoding="async"
                  width={544}
                  height={548}
                  className="h-full w-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0)_36.981%,#ffffff_71.341%)]" />
              </div>

              <CardHeader
                label="CARE SERVICES"
                href="/care"
                ariaLabel="Explore care services"
                badgeRef={card1BadgeRef}
              />

              <div className="relative z-10 flex w-full flex-col items-start gap-6 text-justify">
                <h3
                  ref={card1TitleRef}
                  style={{
                    fontWeight: 400,
                    fontFamily:
                      "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'SF Pro', system-ui, sans-serif",
                  }}
                  className="m-0 w-full max-w-[445px] text-[clamp(32px,7vw,64px)] font-normal !font-normal leading-none tracking-[-0.04em] will-change-transform"
                >
                  <span className="block">Helping You Find</span>
                  <span className="block">the Right Support.</span>
                </h3>
                <p
                  ref={card1DescRef}
                  style={{
                    fontWeight: 400,
                    fontFamily:
                      "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'SF Pro', system-ui, sans-serif",
                  }}
                  className="m-0 w-full max-w-[445px] text-[16px] font-normal leading-none tracking-[-0.04em] will-change-transform"
                >
                  Explore community, homebased, medication, rehabilitation, and
                  wellness support options to better understand what may meet
                  your needs.
                </p>
              </div>
            </article>

            {/* Card 2 */}
            <article
              ref={card2Ref}
              className="relative flex min-h-[548px] w-full flex-col items-start justify-between overflow-clip bg-[linear-gradient(to_bottom,#ffffff,#ccd7e0)] p-6 sm:p-9 min-[1400px]:h-[548px] min-[1400px]:w-[770px] min-[1400px]:min-w-0 min-[1400px]:shrink"
            >
              <CardHeader
                label="CARE SERVICES"
                href="/solutions"
                ariaLabel="Explore healthcare pathways"
                badgeRef={card2BadgeRef}
              />

              <div className="relative z-10 flex w-full flex-col items-start gap-6 min-[640px]:flex-row min-[640px]:items-end min-[640px]:justify-between">
                <div
                  ref={card2ImageRef}
                  className="relative h-[416px] w-[288px] max-w-full shrink-0 overflow-clip will-change-transform"
                >
                  <img
                    src="/CareServicesRight.png"
                    alt="Healthcare specialist in scrubs and protective surgical mask"
                    loading="lazy"
                    decoding="async"
                    width={987}
                    height={1481}
                    className="pointer-events-none h-full w-full object-cover object-center"
                  />
                </div>

                <div className="flex w-[394px] min-w-0 max-w-full flex-col items-start gap-6 text-justify">
                  <h3
                    ref={card2TitleRef}
                    style={{
                      fontWeight: 400,
                      fontFamily:
                        "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'SF Pro', system-ui, sans-serif",
                    }}
                    className="m-0 w-full max-w-[393px] text-[clamp(32px,7vw,64px)] font-normal !font-normal leading-none tracking-[-0.04em] will-change-transform"
                  >
                    <span className="block">Building Better Healthcare</span>
                    <span className="block">Pathways.</span>
                  </h3>
                  <p
                    ref={card2DescRef}
                    style={{
                      fontWeight: 400,
                      fontFamily:
                        "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'SF Pro', system-ui, sans-serif",
                    }}
                    className="m-0 w-full max-w-[350px] text-[16px] font-normal leading-none tracking-[-0.04em] will-change-transform"
                  >
                    Supporting healthcare organizations through operational
                    guidance, quality and safety initiatives, and utilization
                    management resources.
                  </p>
                </div>
              </div>
            </article>
          </div>

          {/* CTA: right aligned, 49px below the cards */}
          <div
            ref={ctaRef}
            className="mt-6 flex w-full justify-end min-[1400px]:mt-[49px] will-change-transform"
          >
            <Link
              href="/solutions"
              style={{
                color: "#fff",
                fontFamily:
                  "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'SF Pro', system-ui, sans-serif",
              }}
              className="group inline-flex h-12 items-center justify-center gap-[10px] overflow-clip bg-[#003563] px-4 py-3 text-[16px] font-normal leading-[1.4] whitespace-nowrap no-underline transition-colors duration-200 hover:bg-[#00294d]"
            >
              <span>Explore Our Solutions</span>
              <ArrowRight
                size={18}
                strokeWidth={1.5}
                aria-hidden="true"
                className="shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CareServicesSection;
