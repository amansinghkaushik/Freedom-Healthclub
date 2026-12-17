"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CardHeader } from "./CardHeader";

const SF_PRO =
  "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'SF Pro', system-ui, sans-serif";

export function AboutAudienceCards() {
  const containerRef = useRef<HTMLDivElement>(null);
  const card1Ref = useRef<HTMLElement>(null);
  const card2Ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    if (prefersReducedMotion || isMobile) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const cards = [card1Ref.current, card2Ref.current].filter(Boolean);

      gsap.fromTo(
        cards,
        { opacity: 0, y: 44, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.95,
          stagger: 0.18,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 72%",
            once: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="mt-14 sm:mt-16 w-full">
      {/* Cards: matching the landing page "We’re committed..." section */}
      <div className="flex w-full flex-col gap-6 xl:flex-row xl:items-center xl:justify-between xl:gap-8">
        {/* Card 1: Individuals & Families */}
        <article
          ref={card1Ref}
          className="relative flex min-h-[548px] w-full flex-col items-start justify-between overflow-clip bg-[#ccd7e0] p-6 sm:p-9 xl:h-[548px] xl:w-[480px] 2xl:w-[520px] xl:shrink-0 will-change-transform"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <img
              src="/about-individuals-families.jpg"
              alt="Caring family member and nurse supporting an elderly family member at home"
              loading="lazy"
              decoding="async"
              width={1024}
              height={1024}
              className="h-full w-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0)_36.981%,#ffffff_71.341%)]" />
          </div>

          <CardHeader
            label="INDIVIDUALS & FAMILIES"
            href="/care"
            ariaLabel="Explore care services"
          />

          <div className="relative z-10 flex w-full flex-col items-start gap-6 text-justify">
            <h3
              style={{ fontWeight: 400, fontFamily: SF_PRO }}
              className="m-0 w-full max-w-[445px] text-[clamp(32px,5.5vw,56px)] font-normal !font-normal leading-none tracking-[-0.04em] text-black"
            >
              <span className="block">Care information</span>
              <span className="block">and coordination.</span>
            </h3>
            <p
              style={{ fontWeight: 400, fontFamily: SF_PRO }}
              className="m-0 w-full max-w-[445px] text-[16px] font-normal leading-none tracking-[-0.04em] text-black"
            >
              A route into community, home-based, medication, rehabilitation,
              and wellness questions.
            </p>
          </div>
        </article>

        {/* Card 2: Organizations */}
        <article
          ref={card2Ref}
          className="relative flex min-h-[548px] w-full flex-col items-start justify-between overflow-clip bg-[linear-gradient(to_bottom,#ffffff,#ccd7e0)] p-6 sm:p-9 xl:h-[548px] xl:flex-1 will-change-transform"
        >
          <CardHeader
            label="ORGANIZATIONS"
            href="/solutions"
            ariaLabel="Explore healthcare support for organizations"
          />

          <div className="relative z-10 flex w-full flex-col items-start gap-6 min-[640px]:flex-row min-[640px]:items-end min-[640px]:justify-between">
            <div className="relative h-[360px] sm:h-[416px] w-[260px] sm:w-[288px] max-w-full shrink-0 overflow-clip">
              <img
                src="/about-organizations.jpg"
                alt="Healthcare leadership and clinical operations team collaborating on healthcare pathways"
                loading="lazy"
                decoding="async"
                width={896}
                height={1200}
                className="pointer-events-none h-full w-full object-cover object-center"
              />
            </div>

            <div className="flex w-[394px] min-w-0 max-w-full flex-col items-start gap-6 text-justify">
              <h3
                style={{ fontWeight: 400, fontFamily: SF_PRO }}
                className="m-0 w-full max-w-[393px] text-[clamp(32px,5.5vw,56px)] font-normal !font-normal leading-none tracking-[-0.04em] text-black"
              >
                <span className="block">Healthcare and</span>
                <span className="block">community support.</span>
              </h3>
              <p
                style={{ fontWeight: 400, fontFamily: SF_PRO }}
                className="m-0 w-full max-w-[350px] text-[16px] font-normal leading-none tracking-[-0.04em] text-black"
              >
                Planning across operations, pharmacy, technology, public
                programs, research, and workforce.
              </p>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}

export default AboutAudienceCards;
